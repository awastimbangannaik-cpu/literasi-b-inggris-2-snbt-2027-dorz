import { useEffect } from 'react';
import { Award, CheckCircle2, Lightbulb, X, XCircle, Zap } from 'lucide-react';
import { OptionKey, QuestionItem } from '../types/exam';
import { NarratorControls } from './NarratorControls';
import { narrator, NarratorSegment } from '../utils/narrator';

interface ExplanationModalProps {
  question: QuestionItem;
  selectedOption?: OptionKey;
  onClose: () => void;
}

export function ExplanationModal({
  question,
  selectedOption,
  onClose
}: ExplanationModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        narrator.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      narrator.stop();
    };
  }, [onClose]);

  const correctObj = question.options.find((o) => o.key === question.correctAnswer);
  const isCorrect = selectedOption === question.correctAnswer;

  const formalSegments: NarratorSegment[] = [
    { lang: 'id', text: `Pembahasan formal untuk soal nomor ${question.number}.` },
    ...question.explanation.formal.map((t) => ({ lang: 'id' as const, text: t }))
  ];

  const fastSegments: NarratorSegment[] = [
    { lang: 'id', text: `Pembahasan cepat cara gacor soal nomor ${question.number}.` },
    ...question.explanation.fastGacor.map((t) => ({ lang: 'id' as const, text: t })),
    { lang: 'id', text: `Tips SNBT: ${question.explanation.snbtTip}` }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          narrator.stop();
          onClose();
        }
      }}
    >
      <div className="neon-wave-card w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="neon-wave-card-inner flex flex-col max-h-[calc(90vh-4px)] overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-800/90 flex items-center justify-between gap-4 shrink-0 bg-[#0b1834]">
            <div>
              <p className="font-mono text-xs font-semibold text-amber-300">
                PEMBAHASAN · SOAL {question.number}
              </p>
              <h2
                id="explanation-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-white"
              >
                {question.competency}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                narrator.stop();
                onClose();
              }}
              className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white hover:border-sky-400 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              aria-label="Tutup pembahasan"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto custom-scroll space-y-6">
            {/* Answer Key Summary */}
            <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-emerald-300 tracking-wide">
                    KUNCI JAWABAN: OPSI {question.correctAnswer}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                    {correctObj?.text}
                  </p>
                </div>
              </div>

              {selectedOption && (
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                    isCorrect ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Jawabanmu Benar ({selectedOption})</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Jawabanmu: {selectedOption}</span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Section 1: Pembahasan Formal */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-base font-bold text-sky-300">
                  1. Pembahasan Formal
                </h3>
                <NarratorControls
                  controlId={`explain-formal-${question.number}`}
                  label="Bacakan Formal"
                  langBadge="id-ID"
                  segments={formalSegments}
                  compact
                />
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#081226] p-4 sm:p-5 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-200">
                {question.explanation.formal.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Section 2: Pembahasan Cepat / Cara Gacor */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  <span>2. Pembahasan Cepat / Cara Gacor</span>
                </h3>
                <NarratorControls
                  controlId={`explain-fast-${question.number}`}
                  label="Bacakan Cara Gacor"
                  langBadge="id-ID"
                  segments={fastSegments}
                  compact
                />
              </div>
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/8 p-4 sm:p-5">
                <ol className="space-y-2 list-decimal list-inside text-sm sm:text-[15px] leading-relaxed text-amber-50">
                  {question.explanation.fastGacor.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Tips SNBT */}
            <section className="rounded-xl border border-sky-400/25 bg-sky-500/8 p-4 flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-display text-xs font-bold text-sky-300 tracking-wide">
                  TIPS SNBT
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {question.explanation.snbtTip}
                </p>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="px-6 py-3.5 border-t border-slate-800/90 flex justify-end bg-[#0a152e] shrink-0">
            <button
              type="button"
              onClick={() => {
                narrator.stop();
                onClose();
              }}
              className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-sky-400 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Tutup &amp; Kembali ke Soal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
