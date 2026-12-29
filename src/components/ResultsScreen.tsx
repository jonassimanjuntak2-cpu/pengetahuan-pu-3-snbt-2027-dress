import { ArrowLeft, BookOpenCheck, RotateCcw } from 'lucide-react';
import type { IrtResult } from '../types';
import { AppHeader } from './AppHeader';

interface ResultsScreenProps {
  result: IrtResult;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onGoHome: () => void;
  onReviewQuestions: () => void;
  onRequestReset: () => void;
}

export function ResultsScreen({
  result,
  isFullscreen,
  onToggleFullscreen,
  onGoHome,
  onReviewQuestions,
  onRequestReset,
}: ResultsScreenProps) {
  const normalizedProgress = Math.max(0, Math.min(1, (result.score - 200) / 600));
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - normalizedProgress);

  // Position marker on [-3, +3] ability axis
  const thetaPercent = Math.max(4, Math.min(96, ((result.theta + 3) / 6) * 100));

  return (
    <div className="flex min-h-screen flex-col bg-[#060a14] text-slate-100">
      <AppHeader
        currentLabel="Hasil Simulasi Try Out"
        answeredCount={result.correctCount + result.wrongCount}
        totalQuestions={result.totalQuestions}
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
        onGoHome={onGoHome}
        onRequestReset={onRequestReset}
        showReset
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-12">
        {/* Top Hero Score Section */}
        <section className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-800/90 bg-[#0b1222] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* SVG Radial Score Gauge */}
          <div className="flex flex-col items-center justify-center lg:col-span-4">
            <div className="relative h-52 w-52">
              <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" role="img" aria-label={`Skor simulasi IRT ${result.score} dari 800`}>
                <defs>
                  <linearGradient id="scoreRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="55%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#c084fc" />
                  </linearGradient>
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke="rgba(148,163,184,0.16)"
                  strokeWidth="12"
                />
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke="url(#scoreRingGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-medium text-slate-400">Skor Simulasi IRT</span>
                <span className="mt-1 font-mono text-5xl font-bold text-white tabular-nums tracking-tight">
                  {result.score}
                </span>
                <span className="mt-1 font-mono text-xs text-cyan-300 tabular-nums">
                  skala 200–800
                </span>
              </div>
            </div>
          </div>

          {/* Summary & Tier */}
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-300 uppercase">
              Evaluasi Performa · Model 2PL IRT (Simulasi Latihan)
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {result.performanceTier.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              {result.performanceTier.summary}
            </p>
            <p className="mt-3 text-sm italic text-cyan-200/95">
              “{result.performanceTier.motivation}”
            </p>

            {/* Ability theta indicator */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                <span>Estimasi Kemampuan (θ): <strong className="text-slate-100 font-mono">{result.theta >= 0 ? `+${result.theta.toFixed(2)}` : result.theta.toFixed(2)}</strong></span>
                <span>Galat Baku (SE): <strong className="text-slate-200 font-mono">{result.standardError.toFixed(2)}</strong></span>
              </div>
              <div className="relative mt-2 h-2.5 w-full rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-400 via-sky-400 to-violet-400 opacity-55"
                />
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                  style={{ left: `${thetaPercent}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500 tabular-nums">
                <span>-3.0 (200)</span>
                <span>0.0 (500)</span>
                <span>+3.0 (800)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReviewQuestions}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
              >
                <BookOpenCheck className="h-4 w-4" />
                <span>Tinjau Jawaban & Pembahasan</span>
              </button>
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-rose-400/50 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                <span>RESET PROGRES</span>
              </button>
            </div>
          </div>
        </section>

        {/* Transparency Disclaimer */}
        <p className="mt-4 text-xs text-slate-500 leading-relaxed">
          Catatan transparansi: Parameter kesulitan (b) dan daya pembeda (a) pada simulasi ini merupakan parameter latihan yang dirancang berbasis karakteristik HOTS (estimasi MAP model 2PL IRT), bukan hasil kalibrasi maupun skor resmi SNPMB.
        </p>

        {/* Key Numeric Stats Row */}
        <section className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <p className="text-xs text-slate-400">Benar</p>
            <p className="mt-1 font-mono text-3xl font-bold text-emerald-300 tabular-nums">
              {result.correctCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <p className="text-xs text-slate-400">Salah</p>
            <p className="mt-1 font-mono text-3xl font-bold text-rose-300 tabular-nums">
              {result.wrongCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <p className="text-xs text-slate-400">Tidak Dijawab</p>
            <p className="mt-1 font-mono text-3xl font-bold text-slate-300 tabular-nums">
              {result.unansweredCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <p className="text-xs text-slate-400">Akurasi</p>
            <p className="mt-1 font-mono text-3xl font-bold text-cyan-300 tabular-nums">
              {result.accuracyPercent}%
            </p>
          </div>
        </section>

        {/* Breakdown Charts */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Competency Accuracy Bars */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0b1222] p-6">
            <h2 className="text-base font-bold text-white">Akurasi per Kompetensi</h2>
            <p className="mt-1 text-xs text-slate-400">
              Pemetaan penguasaan keterampilan penalaran SNBT 2027.
            </p>
            <div className="mt-5 space-y-4">
              {result.competencies.map((comp) => (
                <div key={comp.key}>
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="font-medium text-slate-200">{comp.label}</span>
                    <span className="font-mono text-xs text-cyan-300 tabular-nums whitespace-nowrap">
                      {comp.correct}/{comp.total} ({comp.accuracy}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500"
                      style={{ width: `${comp.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stimulus Group Breakdown */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0b1222] p-6">
            <h2 className="text-base font-bold text-white">Performa per Kelompok Stimulus</h2>
            <p className="mt-1 text-xs text-slate-400">
              Capaian pada masing-masing kelompok bacaan dan kode.
            </p>
            <div className="mt-5 space-y-4">
              {result.groups.map((grp) => (
                <div key={grp.groupId}>
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="font-medium text-slate-200">{grp.label}</span>
                    <span className="font-mono text-xs text-violet-300 tabular-nums whitespace-nowrap">
                      {grp.correct}/{grp.total} ({grp.accuracy}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-400 transition-all duration-500"
                      style={{ width: `${grp.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Per-Question Outcome Matrix */}
        <section className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0b1222] p-6">
          <h2 className="text-base font-bold text-white">Ringkasan Jawaban Nomor 1–20</h2>
          <p className="mt-1 text-xs text-slate-400">
            Status kebenaran jawaban beserta tingkat kesulitan simulasi (b).
          </p>
          <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-10">
            {result.questionOutcomes.map((o) => {
              const colorClass = o.isCorrect
                ? 'border-emerald-500/50 bg-emerald-500/12 text-emerald-200'
                : o.isAnswered
                  ? 'border-rose-500/50 bg-rose-500/12 text-rose-200'
                  : 'border-slate-700/80 bg-slate-900/70 text-slate-400';
              return (
                <div
                  key={o.number}
                  className={`flex flex-col items-center justify-center rounded-lg border py-2.5 px-1 text-center ${colorClass}`}
                >
                  <span className="font-mono text-xs font-bold tabular-nums">{o.number}</span>
                  <span className="mt-0.5 text-[10px] font-medium">
                    {o.isCorrect ? 'Benar' : o.isAnswered ? 'Salah' : 'Kosong'}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recommendations */}
        <section className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0b1222] p-6">
          <h2 className="text-base font-bold text-white">Rekomendasi Belajar Terarah</h2>
          <ul className="mt-4 space-y-3">
            {result.recommendations.map((rec, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3 text-sm leading-relaxed text-slate-200"
              >
                {rec}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-start">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Halaman Pembuka</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
