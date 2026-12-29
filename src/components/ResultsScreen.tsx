import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Info,
  RotateCcw,
  Target,
  TrendingUp,
  XCircle
} from 'lucide-react';
import { AnswerMap, IRTResult, QuestionItem } from '../types/exam';
import { FooterBar } from './FooterBar';

interface ResultsScreenProps {
  result: IRTResult;
  questions: QuestionItem[];
  answers: AnswerMap;
  onBackToPractice: () => void;
  onReviewQuestion: (num: number, openExplanation: boolean) => void;
  onReset: () => void;
}

export function ResultsScreen({
  result,
  questions,
  answers,
  onBackToPractice,
  onReviewQuestion,
  onReset
}: ResultsScreenProps) {
  const scorePercent = ((result.irtScore - 200) / 600) * 100;

  return (
    <div className="min-h-screen flex flex-col academic-grid-bg text-[#edf3fc]">
      <header className="border-b border-slate-800/80 bg-[#060e1f]/95">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToPractice}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-sky-300 transition whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Soal</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-400/50 bg-rose-500/12 px-4 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/22 transition whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RESET PROGRES</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-8">
        {/* Hero Score Card */}
        <section className="neon-wave-card">
          <div className="neon-wave-card-inner p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 text-center lg:text-left space-y-2">
              <p className="font-mono text-xs font-semibold text-amber-300 tracking-wide">
                HASIL TRY OUT · ESTIMASI IRT 3PL
              </p>
              <div className="flex items-baseline justify-center lg:justify-start gap-2">
                <span
                  className="font-mono text-6xl sm:text-7xl font-bold text-white tabular-nums tracking-tight"
                  data-testid="irt-score-value"
                >
                  {result.irtScore}
                </span>
                <span className="font-mono text-lg text-slate-400">/ 800</span>
              </div>
              <p className="font-display text-base sm:text-lg font-bold text-sky-300">
                {result.performanceTier}
              </p>
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                Kemampuan θ = {result.theta >= 0 ? `+${result.theta.toFixed(2)}` : result.theta.toFixed(2)} · SE = ±{result.standardError.toFixed(2)}
              </p>

              {/* Scale Meter 200-800 */}
              <div className="pt-4 max-w-sm mx-auto lg:mx-0">
                <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-300 to-amber-300 transition-all duration-300"
                    style={{ width: `${Math.max(4, Math.min(100, scorePercent))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
                  <span>200</span>
                  <span>500</span>
                  <span>800</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/8 p-4">
                  <p className="text-xs text-emerald-300 font-medium">Benar</p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mt-1">
                    {result.correctCount}
                  </p>
                </div>
                <div className="rounded-xl border border-rose-400/30 bg-rose-500/8 p-4">
                  <p className="text-xs text-rose-300 font-medium">Salah</p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mt-1">
                    {result.wrongCount}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/40 p-4">
                  <p className="text-xs text-slate-300 font-medium">Kosong</p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mt-1">
                    {result.unansweredCount}
                  </p>
                </div>
                <div className="rounded-xl border border-sky-400/30 bg-sky-500/8 p-4">
                  <p className="text-xs text-sky-300 font-medium">Ketepatan</p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mt-1">
                    {result.accuracyPercent}%
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {result.evaluationSummary}
              </p>

              <div className="rounded-lg border border-slate-700/80 bg-slate-900/70 p-3 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                <Info className="h-4 w-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Catatan: Skor dihitung menggunakan model estimasi <strong>IRT 3PL (Bayesian MAP)</strong> dengan
                  parameter simulasi tingkat kesulitan (b), daya pembeda (a), dan tebakan (c) pada skala 200–800.
                  Ini merupakan estimasi latihan, bukan skor resmi UTBK-SNBT/SNPMB.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Two-column Analytics: Competency & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#091428] p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Target className="h-5 w-5 text-sky-300" aria-hidden="true" />
              <span>Analisis Per Kompetensi</span>
            </h2>
            <div className="space-y-3.5">
              {result.competencies.map((comp) => (
                <div key={comp.competency} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-slate-200 font-medium">{comp.competency}</span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      {comp.correct}/{comp.total} · {comp.accuracy}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        comp.accuracy >= 75
                          ? 'bg-emerald-400'
                          : comp.accuracy >= 45
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                      }`}
                      style={{ width: `${comp.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#091428] p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <span>Rekomendasi Peningkatan</span>
            </h2>
            <ul className="space-y-3 text-sm text-slate-200 leading-relaxed">
              {result.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-slate-800/90 bg-[#0d1c38] p-3.5"
                >
                  {rec}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Complete 1-20 Review Table */}
        <section className="rounded-2xl border border-slate-800 bg-[#091428] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white">
              Tinjauan Lengkap Soal 1–20
            </h2>
            <span className="text-xs text-slate-400">
              Klik tombol pembahasan untuk membaca analisis formal &amp; cara gacor
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-[#0d1b36] text-xs font-semibold text-slate-400">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Kompetensi</th>
                  <th className="py-3 px-4">Jawabanmu</th>
                  <th className="py-3 px-4">Kunci</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {questions.map((q) => {
                  const chosen = answers[q.number];
                  const isBlank = chosen === undefined;
                  const isCorrect = chosen === q.correctAnswer;
                  return (
                    <tr key={q.number} className="hover:bg-[#0d1d3b] transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-sky-300 tabular-nums">
                        {q.number}
                      </td>
                      <td className="py-3 px-4 text-slate-200">{q.competency}</td>
                      <td className="py-3 px-4 font-mono font-semibold text-slate-100">
                        {chosen ?? '—'}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-emerald-300">
                        {q.correctAnswer}
                      </td>
                      <td className="py-3 px-4">
                        {isBlank ? (
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                            <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Kosong</span>
                          </span>
                        ) : isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-semibold">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Benar</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs text-rose-300 font-semibold">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salah</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewQuestion(q.number, true)}
                          className="text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2 whitespace-nowrap cursor-pointer"
                        >
                          Pembahasan
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <FooterBar screen="results" questionNumber={20} />
    </div>
  );
}
