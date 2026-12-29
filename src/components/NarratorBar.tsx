import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { narrator, type NarratorStatus, type SpeakSegment } from '../utils/narrator';

interface NarratorBarProps {
  id: string;
  label: string;
  segments: SpeakSegment[];
  compact?: boolean;
}

export function NarratorBar({ id, label, segments, compact = false }: NarratorBarProps) {
  const [status, setStatus] = useState<NarratorStatus>(narrator.getStatus());
  const [activeId, setActiveId] = useState<string | null>(narrator.getCurrentId());
  const [rate, setRate] = useState<number>(narrator.getRate());

  useEffect(() => {
    const unsubscribe = narrator.subscribe(() => {
      setStatus(narrator.getStatus());
      setActiveId(narrator.getCurrentId());
      setRate(narrator.getRate());
    });
    return unsubscribe;
  }, []);

  if (status === 'unsupported') {
    return (
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Volume2 className="h-3.5 w-3.5 shrink-0" />
        <span>Narator suara tidak didukung pada browser ini.</span>
      </div>
    );
  }

  const isThisActive = activeId === id;
  const isPlaying = isThisActive && status === 'playing';
  const isPaused = isThisActive && status === 'paused';

  const handlePlay = () => {
    if (isPaused) {
      narrator.resume();
    } else {
      narrator.speak(id, segments);
    }
  };

  const handleRateToggle = () => {
    const nextRate = rate < 0.9 ? 0.94 : rate < 1.05 ? 1.12 : 0.82;
    narrator.setRate(nextRate);
  };

  const rateLabel = rate < 0.9 ? '0.8x' : rate > 1.05 ? '1.1x' : '0.95x';

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? 'text-xs' : 'rounded-xl border border-slate-700/60 bg-slate-900/70 px-3 py-2 text-xs'
      }`}
      role="group"
      aria-label={`Kontrol narator untuk ${label}`}
    >
      <div className="flex items-center gap-1.5 text-slate-300 mr-1">
        <Volume2 className={`h-3.5 w-3.5 shrink-0 ${isPlaying ? 'text-cyan-300' : 'text-slate-400'}`} />
        <span className="font-medium whitespace-nowrap">
          {isPlaying ? 'Membaca' : isPaused ? 'Dijeda' : label}
        </span>
      </div>

      <div className="flex items-center gap-1">
        {!isPlaying ? (
          <button
            type="button"
            onClick={handlePlay}
            className="inline-flex items-center gap-1 rounded-md border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1 font-medium text-cyan-200 transition-colors hover:bg-cyan-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0"
            aria-label={isPaused ? `Lanjutkan ${label}` : `Putar ${label}`}
          >
            <Play className="h-3 w-3 fill-current" />
            <span>{isPaused ? 'Lanjutkan' : 'Putar'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => narrator.pause()}
            className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 font-medium text-amber-200 transition-colors hover:bg-amber-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 whitespace-nowrap shrink-0"
            aria-label={`Jeda ${label}`}
          >
            <Pause className="h-3 w-3 fill-current" />
            <span>Jeda</span>
          </button>
        )}

        {(isPlaying || isPaused) && (
          <button
            type="button"
            onClick={() => narrator.stop()}
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 font-medium text-slate-200 transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 whitespace-nowrap shrink-0"
            aria-label={`Hentikan ${label}`}
          >
            <Square className="h-3 w-3 fill-current" />
            <span>Berhenti</span>
          </button>
        )}

        {isThisActive && (
          <button
            type="button"
            onClick={() => narrator.replay()}
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 font-medium text-slate-200 transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 whitespace-nowrap shrink-0"
            aria-label={`Ulangi ${label}`}
          >
            <RotateCcw className="h-3 w-3" />
            <span>Ulangi</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleRateToggle}
          className="rounded-md border border-slate-700/80 bg-slate-900/60 px-2 py-1 font-mono tabular-nums text-slate-300 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0"
          title="Ubah kecepatan suara narator"
          aria-label={`Kecepatan narator saat ini ${rateLabel}`}
        >
          {rateLabel}
        </button>
      </div>
    </div>
  );
}
