import {
  AnswerMap,
  Competency,
  CompetencyBreakdown,
  IRTParams,
  IRTResult,
  QuestionItem
} from '../types/exam';

/**
 * 3-Parameter Logistic (3PL) Item Response Theory probability of a correct response.
 * P(theta) = c + (1 - c) / (1 + exp(-a * (theta - b)))
 */
export function irt3plProbability(theta: number, params: IRTParams): number {
  const { a, b, c } = params;
  const exponent = -a * (theta - b);
  const clamped = Math.max(-35, Math.min(35, exponent));
  const logistic = 1 / (1 + Math.exp(clamped));
  return c + (1 - c) * logistic;
}

/**
 * Log-posterior of theta under a standard normal prior N(0, 1)
 * given item responses (1 = correct, 0 = incorrect).
 * Unanswered items are treated as incorrect (0) in SNBT try out simulation.
 */
export function logPosterior(
  theta: number,
  responses: Array<{ params: IRTParams; correct: boolean }>
): number {
  // Standard normal log-prior (omitting additive constant)
  let lp = -0.5 * theta * theta;

  for (const r of responses) {
    const p = Math.min(1 - 1e-9, Math.max(1e-9, irt3plProbability(theta, r.params)));
    lp += r.correct ? Math.log(p) : Math.log(1 - p);
  }
  return lp;
}

/**
 * Compute Fisher test information at theta to approximate posterior standard error.
 */
export function testInformation(theta: number, items: IRTParams[]): number {
  let info = 1; // Prior precision from N(0, 1)
  for (const params of items) {
    const { a, c } = params;
    const p = Math.min(1 - 1e-9, Math.max(1e-9, irt3plProbability(theta, params)));
    const q = 1 - p;
    const num = a * a * q * Math.pow(p - c, 2);
    const den = p * Math.pow(1 - c, 2);
    if (den > 0) {
      info += num / den;
    }
  }
  return info;
}

/**
 * Estimates ability (theta) using Bayesian Maximum A Posteriori (MAP)
 * via high-resolution grid search followed by golden-section refinement.
 * Guaranteed deterministic, reproducible, and finite even on all-wrong / all-correct vectors.
 */
export function estimateThetaMAP(
  responses: Array<{ params: IRTParams; correct: boolean }>
): { theta: number; standardError: number } {
  const minTheta = -3.5;
  const maxTheta = 3.5;
  const steps = 280;
  let bestTheta = 0;
  let bestLp = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const candidate = minTheta + ((maxTheta - minTheta) * i) / steps;
    const lp = logPosterior(candidate, responses);
    if (lp > bestLp) {
      bestLp = lp;
      bestTheta = candidate;
    }
  }

  // Golden-section local refinement around grid optimum
  const span = (maxTheta - minTheta) / steps;
  let lo = Math.max(minTheta, bestTheta - span);
  let hi = Math.min(maxTheta, bestTheta + span);
  const phi = (Math.sqrt(5) - 1) / 2;

  for (let iter = 0; iter < 24; iter++) {
    const x1 = hi - phi * (hi - lo);
    const x2 = lo + phi * (hi - lo);
    if (logPosterior(x1, responses) < logPosterior(x2, responses)) {
      lo = x1;
    } else {
      hi = x2;
    }
  }

  const theta = (lo + hi) / 2;
  const info = testInformation(
    theta,
    responses.map((r) => r.params)
  );
  const standardError = 1 / Math.sqrt(Math.max(info, 1e-6));

  return {
    theta: Number(theta.toFixed(4)),
    standardError: Number(standardError.toFixed(4))
  };
}

/**
 * Transform latent ability theta into a 200–800 SNBT-style simulated scale.
 * Linear anchor: theta = -3.0 -> 200, theta = 0.0 -> 500, theta = +3.0 -> 800
 * Wait: on a 20-item test with N(0,1) prior, all-correct peaks around +2.1 to +2.4
 * and all-wrong sits around -2.1 to -2.4, so we scale smoothly by 125 points per logit
 * so full mastery reaches ~780–800 and blank/0 correct lands around 200–245 while keeping
 * meaningful discrimination across every difficulty pattern.
 */
export function scaleThetaToScore(theta: number): number {
  const scaled = Math.round(500 + theta * 140);
  return Math.max(200, Math.min(800, scaled));
}

function getPerformanceTier(score: number): {
  tier: string;
  summary: string;
} {
  if (score >= 700) {
    return {
      tier: 'Sangat Tinggi · Siap PTN Favorit',
      summary:
        'Penguasaan literasi bahasa Inggris sangat solid, termasuk pada soal penalaran tingkat tinggi seperti sintesis dua teks, nada penulis, dan kesimpulan ilmiah.'
    };
  }
  if (score >= 600) {
    return {
      tier: 'Tinggi · Kompetitif',
      summary:
        'Fondasi pemahaman bacaan sudah sangat kuat. Sedikit ketelitian tambahan pada soal inference dan tone akan mendorong skor menembus zona 700+.'
    };
  }
  if (score >= 500) {
    return {
      tier: 'Menengah · Berkembang Pesat',
      summary:
        'Kamu sudah nyaman menjawab informasi eksplisit dan kosakata kontekstual. Fokus latihan berikutnya adalah membedakan opsi distraktor halus dan sintesis lintas paragraf.'
    };
  }
  if (score >= 380) {
    return {
      tier: 'Perlu Penguatan Strategi',
      summary:
        'Masih ada beberapa poin mudah dari scanning tabel dan paragraf spesifik yang terlewat. Manfaatkan Pembahasan Cepat / Cara Gacor untuk mempercepat eliminasi opsi.'
    };
  }
  return {
    tier: 'Tahap Fondasi Awal',
    summary:
      'Gunakan sesi ini sebagai pemetaan awal tanpa panik. Pelajari setiap teks menggunakan narator bilingual dan pahami pola soal SNBT nomor demi nomor.'
  };
}

export function evaluateExamIRT(questions: QuestionItem[], answers: AnswerMap): IRTResult {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const compMap = new Map<Competency, { correct: number; total: number }>();

  const responseVector = questions.map((q) => {
    const chosen = answers[q.number];
    const isCorrect = chosen !== undefined && chosen === q.correctAnswer;

    if (chosen === undefined) {
      unansweredCount++;
    } else if (isCorrect) {
      correctCount++;
    } else {
      wrongCount++;
    }

    const prev = compMap.get(q.competency) ?? { correct: 0, total: 0 };
    compMap.set(q.competency, {
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    });

    return { params: q.irt, correct: isCorrect };
  });

  const { theta, standardError } = estimateThetaMAP(responseVector);
  const irtScore = scaleThetaToScore(theta);
  const totalQuestions = questions.length;
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const competencies: CompetencyBreakdown[] = Array.from(compMap.entries())
    .map(([competency, stats]) => ({
      competency,
      correct: stats.correct,
      total: stats.total,
      accuracy: Math.round((stats.correct / stats.total) * 100)
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);

  const { tier, summary } = getPerformanceTier(irtScore);

  const weakComps = competencies.filter((c) => c.accuracy < 60).slice(0, 3);
  const recommendations: string[] = [];

  if (unansweredCount > 0) {
    recommendations.push(
      `Terdapat ${unansweredCount} soal kosong. Pada simulasi SNBT tanpa sistem minus, selalu pastikan seluruh nomor terisi sebelum waktu berakhir.`
    );
  }
  for (const w of weakComps) {
    recommendations.push(
      `Prioritaskan latihan "${w.competency}" (${w.correct}/${w.total} benar). Pelajari ulang Cara Gacor pada soal terkait agar pola eliminasi distraktor lebih otomatis.`
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Pertahankan konsistensi! Coba ulangi try out dengan mode fokus 20 menit penuh sambil mendalami nuansa parafrasa akademik.'
    );
  }

  return {
    theta,
    standardError,
    irtScore,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    performanceTier: tier,
    evaluationSummary: summary,
    recommendations,
    competencies
  };
}
