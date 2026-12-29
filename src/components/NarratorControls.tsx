import { useEffect, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { narrator, NarratorSegment, NarratorStatus } from '../utils/narrator';

interface NarratorControlsProps {
  controlId: string;
  label: string;
  langBadge: string;
  segments: NarratorSegment[];
  compact?: boolean;
}

export function NarratorControls({
  controlId,
  label,
  langBadge,
  segments,
  compact = false
}: NarratorControlsProps) {
  const [state, setState] = useState<{
    status: NarratorStatus;
    activeId: string | null;
    error: string | null;
  }>({ status: 'idle', activeId: null, error: null });

  useEffect(() => {
    return narrator.subscribe(setState);
  }, []);

  const isThisActive = state.activeId === controlId;
  const isPlaying = isThisActive && state.status === 'playing';
  const isPaused = isThisActive && state.status === 'paused';

  const handlePlay = () => {
    narrator.speakSegments(controlId, segments);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center gap-2">
        {!isPlaying && !isPaused ? (
          <button
            type="button"
            onClick={handlePlay}
            className={`inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-500/12 font-semibold text-sky-200 transition hover:bg-sky-500/22 hover:border-sky-300/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0 cursor-pointer ${
              compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
            }`}
            aria-label={`${label} (${langBadge})`}
          >
            <Volume2 className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ) : (
          <>
            {isPlaying ? (
              <button
                type="button"
                onClick={() => narrator.pause()}
                className={`inline-flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-amber-500/15 font-semibold text-amber-200 transition hover:bg-amber-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap shrink-0 cursor-pointer ${
                  compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
                }`}
                aria-label="Pause narator"
              >
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PAUSE</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => narrator.resume()}
                className={`inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/45 bg-emerald-500/15 font-semibold text-emerald-200 transition hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 whitespace-nowrap shrink-0 cursor-pointer ${
                  compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
                }`}
                aria-label="Lanjutkan narator"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LANJUTKAN</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => narrator.stop()}
              className={`inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/12 font-semibold text-rose-200 transition hover:bg-rose-500/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 whitespace-nowrap shrink-0 cursor-pointer ${
                compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
              }`}
              aria-label="Stop narator"
            >
              <Square className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>STOP</span>
            </button>
          </>
        )}
        <span className="text-xs text-slate-400 whitespace-nowrap">{langBadge}</span>
      </div>
      {state.error && isThisActive && (
        <p className="text-xs text-amber-300" role="alert">
          {state.error}
        </p>
      )}
    </div>
  );
}
