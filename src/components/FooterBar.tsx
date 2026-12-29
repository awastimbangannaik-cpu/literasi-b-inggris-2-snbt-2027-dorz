import { getSlideQuote } from '../data/quotes';

interface FooterBarProps {
  screen: 'cover' | 'results' | 'practice';
  questionNumber: number;
}

export function FooterBar({ screen, questionNumber }: FooterBarProps) {
  const quote = getSlideQuote(screen, questionNumber);

  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#050c1b]/95 mt-auto">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
        <p className="text-amber-200/95 italic text-center sm:text-left leading-snug">
          “{quote}”
        </p>
        <span className="text-slate-500 whitespace-nowrap shrink-0 font-medium">
          UTBK-SNBT 2027 · Literasi dalam Bahasa Inggris
        </span>
      </div>
    </footer>
  );
}
