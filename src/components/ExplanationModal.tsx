import { CheckCircle2, X, Zap, BookOpen } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Question } from '../types';
import { narrator, prepareSpeechText, type SpeakSegment } from '../utils/narrator';
import { NarratorBar } from './NarratorBar';

interface ExplanationModalProps {
  question: Question | null;
  onClose: () => void;
}

export function ExplanationModal({ question, onClose }: ExplanationModalProps) {
  const [tab, setTab] = useState<'formal' | 'cepat'>('formal');

  useEffect(() => {
    setTab('formal');
  }, [question?.number]);

  useEffect(() => {
    if (!question) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        narrator.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [question, onClose]);

  if (!question) return null;

  const { explanation } = question;

  const formalSegments: SpeakSegment[] = [
    {
      text: prepareSpeechText(
        `Pembahasan formal soal nomor ${question.number}. Jawaban yang benar adalah ${explanation.correctLabel}. ${explanation.formal.alasanBenar} Analisis stimulus: ${explanation.formal.analisisStimulus} Langkah penalaran: ${explanation.formal.langkahPenalaran.join('. ')}. Evaluasi opsi lain: ${explanation.formal.evaluasiOpsiLain.join('. ')}. Konsep yang diuji: ${explanation.formal.konsepDiuji}. Kesimpulan akhir: ${explanation.formal.kesimpulanAkhir}`
      ),
      lang: question.lang,
    },
  ];

  const fastSegments: SpeakSegment[] = [
    {
      text: prepareSpeechText(
        `Pembahasan cara cepat soal nomor ${question.number}. Jawaban benar: ${explanation.correctLabel}. Kata kunci: ${explanation.caraCepat.kataKunci.join(', ')}. Strategi eliminasi: ${explanation.caraCepat.strategiEliminasi}. Pola penalaran: ${explanation.caraCepat.polaPenalaran}. Trik cepat: ${explanation.caraCepat.trikCepat}`
      ),
      lang: question.lang,
    },
  ];

  const handleClose = () => {
    narrator.stop();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      onClick={handleClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1324] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#080f1d] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-cyan-300 tabular-nums">
              Soal Nomor {question.number} · {question.competencyLabel}
            </p>
            <h2 id="explanation-modal-title" className="mt-0.5 text-lg sm:text-xl font-bold text-white">
              Pembahasan Lengkap
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-slate-700/70 bg-slate-900 p-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            aria-label="Tutup pembahasan"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sleek-scroll">
          {/* Answer Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
              <div>
                <p className="text-xs font-semibold text-emerald-300">Kunci Jawaban Benar</p>
                <p className="text-sm sm:text-base font-bold text-white leading-snug">
                  {explanation.correctLabel}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-300 tabular-nums">
              a={question.irt.a.toFixed(2)} · b={question.irt.b >= 0 ? `+${question.irt.b.toFixed(2)}` : question.irt.b.toFixed(2)}
            </span>
          </div>

          {/* Dual-mode Segmented Tab */}
          <div
            className="mt-5 flex items-center gap-1 rounded-xl border border-slate-800 bg-[#070d19] p-1"
            role="tablist"
            aria-label="Mode pembahasan"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'formal'}
              onClick={() => {
                narrator.stop();
                setTab('formal');
              }}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                tab === 'formal'
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>PEMBAHASAN FORMAL</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'cepat'}
              onClick={() => {
                narrator.stop();
                setTab('cepat');
              }}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                tab === 'cepat'
                  ? 'bg-violet-500/20 text-violet-200 border border-violet-400/40'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Zap className="h-4 w-4" />
              <span>PEMBAHASAN CARA CEPAT</span>
            </button>
          </div>

          {/* Narrator Control for active mode */}
          <div className="mt-4">
            <NarratorBar
              id={`explanation-${question.number}-${tab}`}
              label={tab === 'formal' ? 'Bacakan Pembahasan Formal' : 'Bacakan Cara Cepat'}
              segments={tab === 'formal' ? formalSegments : fastSegments}
            />
          </div>

          {tab === 'formal' ? (
            <div className="mt-5 space-y-5 text-sm sm:text-[15px] leading-relaxed text-slate-200">
              <section>
                <h3 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  Alasan Jawaban Benar
                </h3>
                <p className="mt-1.5 text-slate-200">{explanation.formal.alasanBenar}</p>
              </section>

              <section>
                <h3 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  Analisis Informasi Stimulus
                </h3>
                <p className="mt-1.5 whitespace-pre-line text-slate-300">
                  {explanation.formal.analisisStimulus}
                </p>
              </section>

              <section>
                <h3 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  Proses Penalaran Sistematis
                </h3>
                <ol className="mt-2 space-y-2 list-decimal list-inside text-slate-200">
                  {explanation.formal.langkahPenalaran.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h3 className="text-xs font-semibold tracking-wider text-rose-300 uppercase">
                  Evaluasi Pilihan Lainnya
                </h3>
                <ul className="mt-2 space-y-2 text-slate-300">
                  {explanation.formal.evaluasiOpsiLain.map((item, i) => (
                    <li key={i} className="rounded-lg border border-slate-800/80 bg-slate-900/50 px-3.5 py-2.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <section className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-4">
                  <h3 className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
                    Konsep yang Diuji
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-200">{explanation.formal.konsepDiuji}</p>
                </section>
                <section className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-4">
                  <h3 className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                    Kesimpulan Akhir
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-200">{explanation.formal.kesimpulanAkhir}</p>
                </section>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-5 text-sm sm:text-[15px] leading-relaxed text-slate-200">
              <section>
                <h3 className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
                  Kata Kunci Utama
                </h3>
                <p className="mt-1.5 font-medium text-cyan-200">
                  {explanation.caraCepat.kataKunci.join('  ·  ')}
                </p>
              </section>

              <section className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
                <h3 className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
                  Strategi Eliminasi Cepat
                </h3>
                <p className="mt-1.5 text-slate-200">{explanation.caraCepat.strategiEliminasi}</p>
              </section>

              <section className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
                <h3 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  Pola Penalaran Ringkas
                </h3>
                <p className="mt-1.5 font-medium text-white">{explanation.caraCepat.polaPenalaran}</p>
              </section>

              <section className="rounded-xl border border-violet-500/35 bg-violet-500/10 p-4">
                <h3 className="text-xs font-semibold tracking-wider text-violet-200 uppercase">
                  Trik Cepat Mister Jonas
                </h3>
                <p className="mt-1.5 text-slate-100">{explanation.caraCepat.trikCepat}</p>
              </section>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-800 bg-[#080f1d] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg bg-slate-800 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
}
