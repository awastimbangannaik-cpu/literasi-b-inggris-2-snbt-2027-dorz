import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS } from '../data/questions';
import { QUESTION_QUOTES, COVER_QUOTE, RESULTS_QUOTE } from '../data/quotes';
import {
  evaluateExamIRT,
  irt3plProbability,
  scaleThetaToScore
} from './irt';
import { sanitizeForSpeech } from './narrator';
import { AnswerMap } from '../types/exam';

test('question bank strictly preserves PDF structure: 20 sequential questions across 3 groups', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(STIMULUS_GROUPS.length, 3);

  // Verify sequential numbering 1..20 with zero gaps or duplicates
  const nums = QUESTIONS.map((q) => q.number);
  assert.deepEqual(
    nums,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  // Verify exact PDF grouping: Q1-8 table, Q9-14 dual passage, Q15-20 single passage
  assert.equal(STIMULUS_GROUPS[0].type, 'forum_table');
  assert.deepEqual(STIMULUS_GROUPS[0].questionNumbers, [1, 2, 3, 4, 5, 6, 7, 8]);

  assert.equal(STIMULUS_GROUPS[1].type, 'dual_passage');
  assert.deepEqual(STIMULUS_GROUPS[1].questionNumbers, [9, 10, 11, 12, 13, 14]);
  assert.equal(STIMULUS_GROUPS[1].passages?.length, 2);

  assert.equal(STIMULUS_GROUPS[2].type, 'single_passage');
  assert.deepEqual(STIMULUS_GROUPS[2].questionNumbers, [15, 16, 17, 18, 19, 20]);
  assert.equal(STIMULUS_GROUPS[2].passages?.length, 1);

  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 5, `Q${q.number} must have 5 options A-E`);
    const keys = q.options.map((o) => o.key);
    assert.deepEqual(keys, ['A', 'B', 'C', 'D', 'E']);
    assert.ok(keys.includes(q.correctAnswer), `Q${q.number} answer key must exist in options`);
    assert.ok(q.explanation.formal.length >= 2, `Q${q.number} formal explanation must be detailed`);
    assert.ok(q.explanation.fastGacor.length >= 2, `Q${q.number} fastGacor explanation must be detailed`);
    assert.ok(q.explanation.snbtTip.length > 10, `Q${q.number} must include SNBT tip`);
  }
});

test('all motivational quotes are unique with zero repetition', () => {
  const allQuotes = [
    COVER_QUOTE,
    RESULTS_QUOTE,
    ...Array.from({ length: 20 }, (_, i) => QUESTION_QUOTES[i + 1])
  ];
  assert.equal(allQuotes.length, 22);
  const uniqueSet = new Set(allQuotes);
  assert.equal(uniqueSet.size, 22);
});

test('IRT 3PL probability behaves monotonically and stays within [c, 1]', () => {
  const params = { a: 1.3, b: 0.2, c: 0.2 };
  const pLow = irt3plProbability(-3, params);
  const pMid = irt3plProbability(0.2, params);
  const pHigh = irt3plProbability(3, params);

  assert.ok(pLow >= params.c && pLow < pMid);
  assert.ok(Math.abs(pMid - 0.6) < 1e-6);
  assert.ok(pHigh > pMid && pHigh <= 1);
});

test('IRT 3PL scoring produces reproducible 200-800 estimates reflecting item difficulty', () => {
  const allWrong: AnswerMap = {};
  const allCorrect: AnswerMap = {};
  for (const q of QUESTIONS) {
    allCorrect[q.number] = q.correctAnswer;
    const wrongOpt = q.options.find((o) => o.key !== q.correctAnswer)!;
    allWrong[q.number] = wrongOpt.key;
  }

  const resZero = evaluateExamIRT(QUESTIONS, allWrong);
  const resFull = evaluateExamIRT(QUESTIONS, allCorrect);
  const resBlank = evaluateExamIRT(QUESTIONS, {});

  assert.ok(resZero.irtScore >= 200 && resZero.irtScore <= 320);
  assert.ok(resFull.irtScore >= 720 && resFull.irtScore <= 800);
  assert.equal(resZero.correctCount, 0);
  assert.equal(resZero.wrongCount, 20);
  assert.equal(resBlank.unansweredCount, 20);
  assert.equal(resFull.correctCount, 20);
  assert.equal(resFull.accuracyPercent, 100);

  // Reproducibility check
  assert.equal(evaluateExamIRT(QUESTIONS, allCorrect).irtScore, resFull.irtScore);

  // Response-pattern sensitivity check: two different 10/20 patterns produce DISTINCT IRT scores
  // (proving scoring is genuine 3PL response modeling, NOT naive percentage * 600).
  // Under 3PL with guessing c≈0.20, answering foundational items reliably and missing the hardest
  // items yields a higher MAP estimate than missing easy items while guessing hard items.
  const sortedByDiff = [...QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easyOnly: AnswerMap = {};
  const hardOnly: AnswerMap = {};
  sortedByDiff.slice(0, 10).forEach((q) => {
    easyOnly[q.number] = q.correctAnswer;
  });
  sortedByDiff.slice(10).forEach((q) => {
    hardOnly[q.number] = q.correctAnswer;
  });

  const resEasy = evaluateExamIRT(QUESTIONS, easyOnly);
  const resHard = evaluateExamIRT(QUESTIONS, hardOnly);
  assert.notEqual(
    resHard.irtScore,
    resEasy.irtScore,
    'Two different 10/20 response patterns must yield distinct 3PL IRT scores'
  );
  assert.ok(
    resEasy.theta > resHard.theta,
    'Under 3PL with guessing c≈0.20, consistent mastery of easy items yields higher theta than erratic guessing pattern on hard items'
  );

  // Monotonic progression across ability levels
  const fiveCorrect: AnswerMap = {};
  const fifteenCorrect: AnswerMap = {};
  sortedByDiff.slice(0, 5).forEach((q) => {
    fiveCorrect[q.number] = q.correctAnswer;
  });
  sortedByDiff.slice(0, 15).forEach((q) => {
    fifteenCorrect[q.number] = q.correctAnswer;
  });
  assert.ok(evaluateExamIRT(QUESTIONS, fiveCorrect).irtScore < resEasy.irtScore);
  assert.ok(resEasy.irtScore < evaluateExamIRT(QUESTIONS, fifteenCorrect).irtScore);
  assert.ok(evaluateExamIRT(QUESTIONS, fifteenCorrect).irtScore < resFull.irtScore);

  assert.equal(scaleThetaToScore(-10), 200);
  assert.equal(scaleThetaToScore(10), 800);
});

test('narrator sanitizer strips decorative symbols without removing text', () => {
  const cleaned = sanitizeForSpeech('Key • Point → “brush off” — read_fast!');
  assert.equal(cleaned, 'Key Point "brush off" — read fast!');
});
