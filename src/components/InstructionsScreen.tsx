import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AppHeader } from './AppHeader';

interface InstructionsScreenProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onBackToCover: () => void;
  onStartExam: () => void;
}

export function InstructionsScreen({
  isFullscreen,
  onToggleFullscreen,
  onBackToCover,
  onStartExam,
}: InstructionsScreenProps) {
  const groupsOverview = [
    { label: 'Kelompok 1 · Teks 1', detail: 'Wacana padang lamun (1 paragraf, 8 kalimat)', range: 'Soal 1–5' },
    { label: 'Kelompok 2 · Teks 2', detail: 'Wacana kuliner warisan (2 paragraf, 8 kalimat)', range: 'Soal 6–10' },
    { label: 'Kelompok 3 · Teks 3', detail: 'Wacana navigasi bahari (2 paragraf, 15 kalimat · termasuk isian singkat)', range: 'Soal 11–15' },
    { label: 'Kelompok 4 · Teks 4', detail: 'Wacana anyaman Nusantara (2 paragraf, 9 kalimat rumpang)', range: 'Soal 16–19' },
    { label: 'Kelompok 5 · Bahasa Kode', detail: 'Tabel sistem kode bahasa buatan terstruktur', range: 'Soal 20' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#060a14] text-slate-100">
      <AppHeader
        currentLabel="Petunjuk Pengerjaan"
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
        onGoHome={onBackToCover}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <p className="text-xs font-semibold tracking-[0.14em] text-cyan-300 uppercase">
          Persiapan Simulasi Try Out
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Petunjuk Pengerjaan Soal
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
          Simulasi ini mempertahankan jumlah soal tepat <strong className="text-slate-100">20 soal</strong>, urutan nomor 1 s.d. 20, pengelompokan stimulus, dan ragam bentuk soal sesuai referensi sumber, dengan substansi HOTS baru yang lebih menantang.
        </p>

        {/* Structure Table */}
        <section className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0b1222] overflow-hidden">
          <div className="border-b border-slate-800/80 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-white">Struktur Kelompok Stimulus</h2>
          </div>
          <div className="divide-y divide-slate-800/70">
            {groupsOverview.map((g) => (
              <div
                key={g.label}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-100">{g.label}</p>
                  <p className="text-xs text-slate-400">{g.detail}</p>
                </div>
                <span className="font-mono text-xs tabular-nums text-cyan-300 whitespace-nowrap shrink-0">
                  {g.range}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Key Rules */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <h3 className="text-sm font-semibold text-white">Bentuk Soal & Penyimpanan</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
              Terdiri atas 19 soal pilihan ganda (A–E) dan 1 soal isian singkat angka pada nomor 11. Seluruh jawaban tersimpan otomatis di perangkat Anda.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <h3 className="text-sm font-semibold text-white">Pembahasan & Narator Suara</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
              Setiap soal dilengkapi tombol <span className="text-cyan-300 font-medium">Buka Pembahasan</span> berisi Pembahasan Formal, Cara Cepat, serta pemutar narator suara otomatis.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <h3 className="text-sm font-semibold text-white">Estimasi Skor IRT 2PL (200–800)</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
              Skor akhir dihitung menggunakan model 2-Parameter Logistic (kesulitan dan daya pembeda tiap soal) via estimasi MAP — bersifat simulasi latihan, bukan skor resmi SNPMB.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0b1222] p-5">
            <h3 className="text-sm font-semibold text-white">Navigasi Nyaman</h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
              Stimulus tetap tampil berdampingan saat mengerjakan seluruh soal dalam satu kelompok. Gunakan mode Fullscreen agar fokus maksimal.
            </p>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToCover}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Cover</span>
          </button>

          <button
            type="button"
            onClick={onStartExam}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_-8px_rgba(34,211,238,0.55)] transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
          >
            <span>MULAI KERJAKAN</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
