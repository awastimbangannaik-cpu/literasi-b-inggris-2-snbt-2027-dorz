import {
  CheckCircle2,
  Clock,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw
} from 'lucide-react';
import { FontScale } from '../types/exam';

interface HeaderBarProps {
  answeredCount: number;
  totalQuestions: number;
  remainingSeconds: number;
  timerPaused: boolean;
  onToggleTimer: () => void;
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onReset: () => void;
  onFinish: () => void;
  onGoHome: () => void;
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function HeaderBar({
  answeredCount,
  totalQuestions,
  remainingSeconds,
  timerPaused,
  onToggleTimer,
  fontScale,
  onChangeFontScale,
  isFullscreen,
  onToggleFullscreen,
  onReset,
  onFinish,
  onGoHome
}: HeaderBarProps) {
  const isLowTime = remainingSeconds <= 180;
  const pct = Math.round((answeredCount / Math.max(1, totalQuestions)) * 100);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060e1f]/92 backdrop-blur-md">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-sm sm:text-base font-bold tracking-tight text-white hover:text-sky-300 transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          aria-label="Kembali ke halaman cover"
        >
          GACOR MISTER JONAS 2
        </button>

        {/* Zone 2: Progress + Timer */}
        <div className="hidden md:flex items-center gap-5 min-w-0">
          <div className="flex items-center gap-2.5 text-xs font-medium text-slate-300">
            <span className="font-mono tabular-nums text-sky-300">
              {answeredCount}/{totalQuestions}
            </span>
            <div className="w-24 h-1.5 rounded-full bg-slate-800 overflow-hidden" aria-hidden="true">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-300 transition-all duration-200"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-slate-400 whitespace-nowrap">Terjawab</span>
          </div>

          <span aria-hidden="true" className="text-slate-700">|</span>

          <div className="flex items-center gap-2">
            <Clock
              className={`h-4 w-4 ${isLowTime ? 'text-rose-400' : 'text-amber-300'}`}
              aria-hidden="true"
            />
            <span
              className={`font-mono text-sm font-semibold tabular-nums ${
                isLowTime ? 'text-rose-300' : 'text-slate-100'
              }`}
              aria-label={`Sisa waktu ${formatTimer(remainingSeconds)}`}
            >
              {formatTimer(remainingSeconds)}
            </span>
            <button
              type="button"
              onClick={onToggleTimer}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              aria-label={timerPaused ? 'Lanjutkan waktu' : 'Jeda waktu'}
            >
              {timerPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Zone 3: Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Font Scale Switcher for Laptop & 75" IFP */}
          <div
            className="hidden sm:flex items-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-0.5"
            role="group"
            aria-label="Ukuran teks bacaan"
          >
            {(
              [
                { id: 'normal', label: 'A' },
                { id: 'large', label: 'A+' },
                { id: 'ifp', label: 'IFP' }
              ] as Array<{ id: FontScale; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeFontScale(opt.id)}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition whitespace-nowrap cursor-pointer ${
                  fontScale === opt.id
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
                aria-label={`Ukuran teks ${opt.label}`}
                aria-pressed={fontScale === opt.id}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-200 hover:border-sky-400/60 hover:text-white transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
            title={isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-2 text-xs font-semibold text-slate-300 hover:border-rose-400/60 hover:text-rose-200 transition whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            aria-label="Reset progres"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">RESET PROGRES</span>
          </button>

          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-3 sm:px-4 py-2 text-xs font-bold text-white shadow-md shadow-sky-500/20 hover:from-sky-400 hover:to-blue-500 transition whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Selesai &amp; Skor</span>
          </button>
        </div>
      </div>
    </header>
  );
}
