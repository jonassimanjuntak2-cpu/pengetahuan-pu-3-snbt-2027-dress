import { Maximize2, Minimize2, RotateCcw } from 'lucide-react';

interface AppHeaderProps {
  currentLabel: string;
  answeredCount?: number;
  totalQuestions?: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onGoHome: () => void;
  onRequestReset?: () => void;
  showReset?: boolean;
}

export function AppHeader({
  currentLabel,
  answeredCount,
  totalQuestions,
  isFullscreen,
  onToggleFullscreen,
  onGoHome,
  onRequestReset,
  showReset = false,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060a14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        <button
          type="button"
          onClick={onGoHome}
          className="text-left text-sm font-bold tracking-tight text-slate-100 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0 truncate max-w-[200px] sm:max-w-none"
          title="Kembali ke halaman pembuka"
        >
          PPU Gacor Mister Jonas 3
        </button>

        <div className="hidden md:flex items-center gap-3 text-xs text-slate-400 whitespace-nowrap shrink-0">
          <span className="font-medium text-slate-200">{currentLabel}</span>
          {typeof answeredCount === 'number' && typeof totalQuestions === 'number' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-cyan-300">
                {answeredCount}/{totalQuestions} terjawab
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {showReset && onRequestReset && (
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/50 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 whitespace-nowrap shrink-0"
              aria-label="Reset progres latihan"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Progres</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0"
            aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk ke mode layar penuh'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
