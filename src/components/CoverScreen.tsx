import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';

interface CoverScreenProps {
  hasSavedProgress: boolean;
  answeredCount: number;
  totalQuestions: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartNew: () => void;
  onResume: () => void;
  onReset: () => void;
}

export function CoverScreen({
  hasSavedProgress,
  answeredCount,
  totalQuestions,
  isFullscreen,
  onToggleFullscreen,
  onStartNew,
  onResume,
  onReset,
}: CoverScreenProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#050914] text-slate-100">
      {/* Subtle architectural academic grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.08) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-cyan-500/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-[440px] w-[440px] rounded-full bg-violet-600/14 blur-[120px]"
      />

      {/* Minimal top bar */}
      <header className="relative z-10 mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10">
        <span className="text-sm font-bold tracking-wide text-slate-200 whitespace-nowrap shrink-0">
          By Mister Jonas
        </span>
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0"
          aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk ke mode layar penuh'}
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          <span>{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
        </button>
      </header>

      {/* Main Split Hero */}
      <main className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-12 px-6 py-10 lg:grid-cols-12 lg:gap-14 lg:px-10 lg:py-12">
        {/* Left: Typography & Primary Action */}
        <section className="cover-fade-rise lg:col-span-7 flex flex-col items-start">
          <p className="text-xs font-semibold tracking-[0.16em] text-cyan-300/90 uppercase">
            Simulasi Try Out SNBT 2027
          </p>

          <h1
            className="mt-4 font-extrabold leading-[1.06] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.15rem, 4.3vw, 3.65rem)', textWrap: 'balance' }}
          >
            PENGETAHUAN DAN PEMAHAMAN UMUM
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
              GACOR MISTER JONAS 3
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base font-medium tracking-wide text-slate-300">
            LATIHAN INTENSIF DAN SIMULASI TRY OUT SNBT 2027
          </p>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-400">
            20 soal penalaran HOTS baru dalam 5 kelompok stimulus setia struktur sumber, dilengkapi pembahasan formal dan cara cepat, narator suara otomatis, serta estimasi skor simulasi IRT 2PL (200–800).
          </p>

          {/* Clean unboxed metadata strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300 font-medium tabular-nums">
            <span>20 Soal HOTS</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>5 Kelompok Stimulus</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Skala IRT 200–800</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Narator ID/EN</span>
          </div>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={hasSavedProgress ? onResume : onStartNew}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-[0_0_28px_-6px_rgba(34,211,238,0.55)] transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
            >
              <span>{hasSavedProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            {hasSavedProgress && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-rose-400/50 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                <span>RESET PROGRES</span>
              </button>
            )}
          </div>

          {hasSavedProgress && (
            <p className="mt-3 text-xs text-cyan-300/90 tabular-nums">
              Progres tersimpan ditemukan: {answeredCount} dari {totalQuestions} soal telah dijawab.
            </p>
          )}
        </section>

        {/* Right: Bespoke Academic Knowledge Network SVG Artwork */}
        <section className="cover-fade-rise lg:col-span-5 flex items-center justify-center" aria-hidden="true">
          <div className="cover-visual-float relative w-full max-w-[440px]">
            <svg
              viewBox="0 0 460 460"
              className="w-full h-auto drop-shadow-[0_18px_50px_rgba(15,23,42,0.85)]"
              role="presentation"
            >
              <defs>
                <linearGradient id="netGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(34,211,238,0.28)" />
                  <stop offset="60%" stopColor="rgba(139,92,246,0.12)" />
                  <stop offset="100%" stopColor="rgba(6,10,20,0)" />
                </radialGradient>
              </defs>

              <circle cx="230" cy="230" r="195" fill="url(#coreGlow)" />
              {/* Concentric orbital rings */}
              <circle cx="230" cy="230" r="176" fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="1" strokeDasharray="4 8" />
              <circle cx="230" cy="230" r="134" fill="none" stroke="url(#netGrad)" strokeOpacity="0.38" strokeWidth="1.25" />
              <circle cx="230" cy="230" r="88" fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth="1" />

              {/* Knowledge network connecting lines */}
              <g stroke="url(#netGrad)" strokeOpacity="0.52" strokeWidth="1.3">
                <line x1="230" y1="54" x2="115" y2="148" />
                <line x1="230" y1="54" x2="345" y2="148" />
                <line x1="115" y1="148" x2="96" y2="296" />
                <line x1="345" y1="148" x2="364" y2="296" />
                <line x1="96" y1="296" x2="230" y2="394" />
                <line x1="364" y1="296" x2="230" y2="394" />
                <line x1="115" y1="148" x2="345" y2="148" strokeDasharray="3 5" />
                <line x1="96" y1="296" x2="364" y2="296" strokeDasharray="3 5" />
              </g>

              {/* Stylized Open Book & Reasoning Prism in Center */}
              <g transform="translate(152, 168)">
                <rect
                  x="-8"
                  y="-12"
                  width="172"
                  height="136"
                  rx="20"
                  fill="rgba(11,18,34,0.88)"
                  stroke="url(#netGrad)"
                  strokeWidth="1.5"
                />
                {/* Left book page */}
                <path
                  d="M26 30 C46 22, 64 24, 78 34 L78 96 C64 88, 46 86, 26 92 Z"
                  fill="rgba(34,211,238,0.12)"
                  stroke="#38bdf8"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Right book page */}
                <path
                  d="M130 30 C110 22, 92 24, 78 34 L78 96 C92 88, 110 86, 130 92 Z"
                  fill="rgba(139,92,246,0.14)"
                  stroke="#a78bfa"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Text lines on pages */}
                <line x1="38" y1="47" x2="68" y2="47" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
                <line x1="38" y1="59" x2="68" y2="59" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
                <line x1="38" y1="71" x2="60" y2="71" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
                <line x1="88" y1="47" x2="118" y2="47" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
                <line x1="88" y1="59" x2="118" y2="59" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
                <line x1="88" y1="71" x2="110" y2="71" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
                {/* Spine */}
                <line x1="78" y1="24" x2="78" y2="100" stroke="#e2e8f0" strokeWidth="1.4" opacity="0.65" />
              </g>

              {/* Outer competency nodes with crisp typographic symbols */}
              <g fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" textAnchor="middle">
                <circle cx="230" cy="54" r="24" fill="#0b1325" stroke="#22d3ee" strokeWidth="1.5" />
                <text x="230" y="58" fill="#67e8f9">HOTS</text>

                <circle cx="115" cy="148" r="22" fill="#0b1325" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="115" y="152" fill="#bae6fd">S-P-O</text>

                <circle cx="345" cy="148" r="22" fill="#0b1325" stroke="#8b5cf6" strokeWidth="1.5" />
                <text x="345" y="152" fill="#ddd6fe">MAKNA</text>

                <circle cx="96" cy="296" r="22" fill="#0b1325" stroke="#60a5fa" strokeWidth="1.5" />
                <text x="96" y="300" fill="#bfdbfe">KODE</text>

                <circle cx="364" cy="296" r="22" fill="#0b1325" stroke="#e879f9" strokeWidth="1.5" />
                <text x="364" y="300" fill="#f5d0fe">DIKSI</text>

                <circle cx="230" cy="394" r="24" fill="#0b1325" stroke="url(#netGrad)" strokeWidth="1.6" />
                <text x="230" y="398" fill="#f1f5f9">2PL θ</text>
              </g>
            </svg>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/70">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-1 px-6 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <span>BY MISTER JONAS</span>
          <span>Estimasi skor simulasi latihan menggunakan model 2PL IRT (bukan skor resmi SNPMB).</span>
        </div>
      </footer>
    </div>
  );
}
