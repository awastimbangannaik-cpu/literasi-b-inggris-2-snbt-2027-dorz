import { BookOpenCheck, Check, Flag } from 'lucide-react';
import { FontScale, OptionKey, QuestionItem, StimulusGroup } from '../types/exam';
import { NarratorControls } from './NarratorControls';
import { NarratorSegment } from '../utils/narrator';

interface QuestionCardProps {
  group: StimulusGroup;
  question: QuestionItem;
  selectedOption?: OptionKey;
  isFlagged: boolean;
  answers: Record<number, OptionKey | undefined>;
  flaggedList: number[];
  fontScale: FontScale;
  onSelectOption: (option: OptionKey) => void;
  onToggleFlag: () => void;
  onOpenExplanation: () => void;
  onJumpToQuestion: (num: number) => void;
}

export function QuestionCard({
  group,
  question,
  selectedOption,
  isFlagged,
  answers,
  flaggedList,
  fontScale,
  onSelectOption,
  onToggleFlag,
  onOpenExplanation,
  onJumpToQuestion
}: QuestionCardProps) {
  const promptSize =
    fontScale === 'ifp'
      ? 'text-xl sm:text-2xl leading-[1.5]'
      : fontScale === 'large'
        ? 'text-lg sm:text-xl leading-[1.55]'
        : 'text-base sm:text-lg leading-[1.6]';

  const optionTextSize =
    fontScale === 'ifp'
      ? 'text-lg leading-[1.5]'
      : fontScale === 'large'
        ? 'text-base leading-[1.5]'
        : 'text-sm sm:text-[15px] leading-[1.5]';

  const questionSegments: NarratorSegment[] = [
    { lang: 'en', text: `Question ${question.number}. ${question.prompt}` },
    ...question.options.map((o) => ({
      lang: 'en' as const,
      text: `Option ${o.key}. ${o.text}`
    }))
  ];

  return (
    <div className="neon-wave-card">
      <div className="neon-wave-card-inner p-5 sm:p-7 flex flex-col gap-5">
        {/* Top Row: Group mini navigation & meta */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/90">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="font-mono font-bold text-sky-300">
                SOAL {question.number} / 20
              </span>
              <span aria-hidden="true">·</span>
              <span>{question.competency}</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-300">{question.difficultyLabel}</span>
            </div>

            {/* Intra-group quick switcher keeps stimulus context intact */}
            <div className="flex flex-wrap items-center gap-1.5 mt-1" aria-label={`Navigasi soal dalam ${group.label}`}>
              {group.questionNumbers.map((num) => {
                const isCurrent = num === question.number;
                const isAns = answers[num] !== undefined;
                const isFlg = flaggedList.includes(num);
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onJumpToQuestion(num)}
                    className={`h-8 min-w-[32px] px-2 rounded-md text-xs font-mono font-semibold tabular-nums transition border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isCurrent
                        ? 'bg-sky-400 text-slate-950 border-sky-300 shadow-sm shadow-sky-400/35'
                        : isFlg
                          ? 'bg-amber-500/20 text-amber-200 border-amber-400/60 hover:bg-amber-500/30'
                          : isAns
                            ? 'bg-blue-500/20 text-sky-100 border-sky-500/50 hover:bg-blue-500/30'
                            : 'bg-slate-900/80 text-slate-400 border-slate-700/80 hover:border-slate-500 hover:text-white'
                    }`}
                    aria-label={`Pindah ke soal ${num}${isAns ? ' (sudah dijawab)' : ''}${isFlg ? ' (ditandai)' : ''}`}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleFlag}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
              isFlagged
                ? 'border-amber-400/70 bg-amber-500/18 text-amber-200'
                : 'border-slate-700 bg-slate-900/75 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
            }`}
            aria-pressed={isFlagged}
          >
            <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-300 text-amber-300' : ''}`} aria-hidden="true" />
            <span>{isFlagged ? 'Ditandai' : 'Tandai Soal'}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <div className="space-y-3">
          <p className={`font-semibold text-white text-pretty ${promptSize}`}>
            <span className="font-mono text-amber-300 mr-2 tabular-nums">{question.number}.</span>
            {question.prompt}
          </p>

          <NarratorControls
            controlId={`question-${question.number}`}
            label="Putar Narator Soal & Opsi"
            langBadge="Suara: English (en-US)"
            segments={questionSegments}
            compact
          />
        </div>

        {/* A-E Answer Options */}
        <fieldset className="space-y-2.5">
          <legend className="sr-only">Pilihan jawaban untuk soal nomor {question.number}</legend>
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onSelectOption(opt.key)}
                aria-pressed={isSelected}
                className={`w-full text-left rounded-xl border px-4 py-3.5 min-h-[52px] flex items-start gap-3.5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/16 text-white shadow-[0_0_18px_-6px_rgba(56,189,248,0.55)]'
                    : 'border-slate-700/80 bg-[#0d1b36]/80 text-slate-200 hover:border-sky-400/45 hover:bg-[#112447]'
                }`}
              >
                <span
                  className={`mt-0.5 h-7 w-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 transition ${
                    isSelected
                      ? 'bg-sky-400 text-slate-950'
                      : 'bg-slate-800/90 text-slate-300 border border-slate-700'
                  }`}
                >
                  {isSelected ? <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" /> : opt.key}
                </span>
                <span className={`flex-1 ${optionTextSize}`}>
                  <span className="font-mono text-xs text-slate-400 mr-1.5 sm:hidden">
                    {opt.key}.
                  </span>
                  {opt.text}
                </span>
              </button>
            );
          })}
        </fieldset>

        {/* Footer Action: BUKA PEMBAHASAN (no answer leak before click!) */}
        <div className="pt-3 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            {selectedOption
              ? `Jawaban tersimpan: Opsi ${selectedOption} (bisa diubah kapan saja)`
              : 'Belum dijawab · Pintasan keyboard: A–E'}
          </p>

          <button
            type="button"
            onClick={onOpenExplanation}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-400/55 bg-gradient-to-r from-amber-500/20 to-sky-500/15 px-5 py-3 text-sm font-display font-bold text-amber-200 hover:from-amber-500/30 hover:to-sky-500/25 hover:border-amber-300 transition whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <BookOpenCheck className="h-4.5 w-4.5" aria-hidden="true" />
            <span>BUKA PEMBAHASAN</span>
          </button>
        </div>
      </div>
    </div>
  );
}
