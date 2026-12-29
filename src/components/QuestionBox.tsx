import { BookOpenCheck, CheckCircle2, XCircle } from 'lucide-react';
import type { Question } from '../types';
import { prepareSpeechText, type SpeakSegment } from '../utils/narrator';
import { isQuestionAnswered, isQuestionCorrect, normalizeAnswer } from '../utils/scoring';
import { NarratorBar } from './NarratorBar';

interface QuestionBoxProps {
  question: Question;
  answer: string;
  reviewMode: boolean;
  onSelectAnswer: (questionNumber: number, value: string) => void;
  onOpenExplanation: (question: Question) => void;
}

export function QuestionBox({
  question,
  answer,
  reviewMode,
  onSelectAnswer,
  onOpenExplanation,
}: QuestionBoxProps) {
  const answered = isQuestionAnswered(answer, question.format);
  const correct = reviewMode ? isQuestionCorrect(question, answer) : false;
  const normalizedUser = normalizeAnswer(answer, question.format);

  const speechSegments: SpeakSegment[] = [
    {
      text: `Soal nomor ${question.number}. ${prepareSpeechText(question.prompt)}`,
      lang: question.lang,
    },
  ];
  if (question.promptReference) {
    speechSegments.push({
      text: `Kalimat rujukan: ${prepareSpeechText(question.promptReference)}`,
      lang: question.lang,
    });
  }
  if (question.options && question.options.length > 0) {
    speechSegments.push({
      text: question.options
        .map((opt) => `Pilihan ${opt.key}: ${prepareSpeechText(opt.text)}`)
        .join('. '),
      lang: question.lang,
    });
  }

  return (
    <article
      id={`soal-${question.number}`}
      className={`question-wave-frame ${answered ? 'question-wave-frame--answered' : ''}`}
      data-testid={`question-card-${question.number}`}
      aria-label={`Soal nomor ${question.number}`}
    >
      <div className="question-wave-inner p-5 sm:p-6">
        {/* Top Metadata Row — clean unboxed typography */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono text-sm font-bold text-cyan-300 tabular-nums">
              Soal {question.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.competencyLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-300">{question.irt.difficultyLabel}</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium">
            {reviewMode ? (
              correct ? (
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Benar
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-rose-300">
                  <XCircle className="h-3.5 w-3.5" />
                  {answered ? `Kurang tepat (Kunci: ${question.correctAnswer})` : `Kosong (Kunci: ${question.correctAnswer})`}
                </span>
              )
            ) : answered ? (
              <span className="text-cyan-300">Terjawab</span>
            ) : (
              <span className="text-slate-500">Belum dijawab</span>
            )}
          </div>
        </div>

        {/* Question Prompt */}
        <p className="mt-4 text-[15.5px] sm:text-[16.5px] font-medium leading-[1.7] text-slate-100">
          {question.prompt}
        </p>

        {question.promptReference && (
          <blockquote className="mt-3 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-3 font-reading text-[15.5px] italic text-cyan-100 leading-relaxed">
            “{question.promptReference}”
          </blockquote>
        )}

        {question.promptNote && (
          <p className="mt-2.5 text-xs font-medium text-violet-300/90">
            {question.promptNote}
          </p>
        )}

        {/* Options or Numeric Input */}
        {question.format === 'multiple_choice' && question.options ? (
          <div className="mt-5 space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${question.number}`}>
            {question.options.map((opt) => {
              const isSelected = normalizedUser === opt.key;
              const isKey = opt.key === question.correctAnswer;

              let buttonStyle =
                'border-slate-700/75 bg-[#0f182e]/90 text-slate-200 hover:border-cyan-400/50 hover:bg-slate-800/80';
              let badgeStyle = 'border-slate-600/80 bg-slate-900 text-slate-300';

              if (reviewMode) {
                if (isKey) {
                  buttonStyle = 'border-emerald-400/70 bg-emerald-500/12 text-emerald-100';
                  badgeStyle = 'border-emerald-400 bg-emerald-500 text-slate-950';
                } else if (isSelected && !isKey) {
                  buttonStyle = 'border-rose-400/70 bg-rose-500/12 text-rose-100';
                  badgeStyle = 'border-rose-400 bg-rose-500 text-white';
                }
              } else if (isSelected) {
                buttonStyle =
                  'border-cyan-400/80 bg-cyan-500/15 text-white shadow-[0_0_16px_-8px_rgba(34,211,238,0.6)]';
                badgeStyle = 'border-cyan-300 bg-cyan-400 text-slate-950';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectAnswer(question.number, opt.key)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border px-4 py-3 text-left text-sm sm:text-[15px] leading-relaxed transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${buttonStyle}`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold transition-colors ${badgeStyle}`}
                  >
                    {opt.key}
                  </span>
                  <span className="flex-1">{opt.text}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-5">
            <label
              htmlFor={`input-soal-${question.number}`}
              className="block text-xs font-semibold text-slate-300 mb-2"
            >
              Jawaban Angka (Nomor Kalimat)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`input-soal-${question.number}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                value={answer}
                onChange={(e) => {
                  const clean = e.target.value.replace(/[^0-9]/g, '');
                  onSelectAnswer(question.number, clean);
                }}
                placeholder={question.numericPlaceholder ?? 'Contoh: 6'}
                className="w-56 rounded-xl border border-slate-700 bg-[#080f1f] px-4 py-3 font-mono text-lg font-bold tracking-wider text-cyan-200 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 tabular-nums"
              />
              {reviewMode && (
                <span className="text-xs font-medium text-emerald-300">
                  Kunci jawaban: Kalimat nomor {question.correctAnswer}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Footer Controls inside Question Box */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <NarratorBar
            id={`question-${question.number}`}
            label={`Bacakan Soal ${question.number}`}
            segments={speechSegments}
            compact
          />

          <button
            type="button"
            onClick={() => onOpenExplanation(question)}
            className="inline-flex items-center gap-2 rounded-lg border border-violet-400/50 bg-violet-500/15 px-4 py-2 text-xs sm:text-sm font-semibold text-violet-100 transition-colors hover:border-violet-300 hover:bg-violet-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 whitespace-nowrap shrink-0"
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>BUKA PEMBAHASAN</span>
          </button>
        </div>
      </div>
    </article>
  );
}
