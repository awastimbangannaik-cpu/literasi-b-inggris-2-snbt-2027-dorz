import { ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { AnswerMap, StimulusGroup } from '../types/exam';

interface QuestionNavigatorProps {
  groups: StimulusGroup[];
  currentNumber: number;
  answers: AnswerMap;
  flagged: number[];
  onSelectQuestion: (num: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
}

export function QuestionNavigator({
  groups,
  currentNumber,
  answers,
  flagged,
  onSelectQuestion,
  onPrev,
  onNext,
  onFinish
}: QuestionNavigatorProps) {
  const isFirst = currentNumber <= 1;
  const isLast = currentNumber >= 20;

  return (
    <nav
      aria-label="Navigasi nomor soal"
      className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4"
    >
      {/* Prev / Next Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0b1831] px-4 sm:px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-400/60 hover:bg-[#102347] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Sebelumnya</span>
        </button>

        {/* Accessible legend */}
        <div className="hidden md:flex items-center gap-4 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-sky-400 inline-block" aria-hidden="true" />
            <span>Aktif</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-blue-500/35 border border-sky-400/60 inline-block" aria-hidden="true" />
            <span>Terjawab</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-amber-500/30 border border-amber-400 inline-block" aria-hidden="true" />
            <span>Ditandai</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-slate-900 border border-slate-700 inline-block" aria-hidden="true" />
            <span>Kosong</span>
          </span>
        </div>

        {isLast ? (
          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-sky-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:brightness-110 cursor-pointer"
          >
            <span>Lihat Skor Akhir</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 sm:px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-sky-400 cursor-pointer"
          >
            <span>Berikutnya</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Grouped Question Palette 1-20 */}
      <div className="rounded-xl border border-slate-800/90 bg-[#081226]/90 p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {groups.map((group) => {
          const spanClass =
            group.groupNumber === 1
              ? 'lg:col-span-5'
              : group.groupNumber === 2
                ? 'lg:col-span-4'
                : 'lg:col-span-3';
          return (
            <div key={group.id} className={`space-y-2 ${spanClass}`}>
              <p className="text-[11px] font-medium text-slate-400 flex items-center justify-between gap-2">
                <span className="truncate">{group.label}</span>
                <span className="text-slate-500 whitespace-nowrap">{group.type === 'forum_table' ? 'Tabel' : group.type === 'dual_passage' ? '2 Teks' : '1 Teks'}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.questionNumbers.map((num) => {
                  const isCurrent = num === currentNumber;
                  const isAns = answers[num] !== undefined;
                  const isFlg = flagged.includes(num);
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onSelectQuestion(num)}
                      className={`relative h-9 min-w-[36px] px-2 rounded-lg text-xs font-mono font-bold tabular-nums border transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isCurrent
                          ? 'bg-sky-400 text-slate-950 border-sky-200 shadow-md shadow-sky-400/30'
                          : isFlg
                            ? 'bg-amber-500/20 text-amber-100 border-amber-400/70 hover:bg-amber-500/30'
                            : isAns
                              ? 'bg-blue-500/20 text-sky-100 border-sky-500/55 hover:bg-blue-500/30'
                              : 'bg-slate-900 text-slate-400 border-slate-700/80 hover:border-slate-500 hover:text-white'
                      }`}
                      aria-label={`Soal ${num}: ${isAns ? `terjawab ${answers[num]}` : 'belum dijawab'}${isFlg ? ', ditandai' : ''}`}
                      aria-current={isCurrent ? 'step' : undefined}
                    >
                      {num}
                      {isFlg && (
                        <Flag
                          className={`h-2.5 w-2.5 absolute -top-1 -right-1 fill-amber-400 ${
                            isCurrent ? 'text-slate-950' : 'text-amber-300'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
