import { ArrowLeft, ArrowRight, CheckSquare } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { ConfirmDialog } from './components/ConfirmDialog';
import { CoverScreen } from './components/CoverScreen';
import { ExplanationModal } from './components/ExplanationModal';
import { InstructionsScreen } from './components/InstructionsScreen';
import { MotivationFooter } from './components/MotivationFooter';
import { QuestionBox } from './components/QuestionBox';
import { ResultsScreen } from './components/ResultsScreen';
import { StimulusPanel } from './components/StimulusPanel';
import { QUESTION_GROUPS, QUESTIONS } from './data/questions';
import type { AppScreen, Question, UserProgress } from './types';
import { calculateIrtResult } from './utils/irt';
import { narrator } from './utils/narrator';
import { isQuestionAnswered } from './utils/scoring';
import { clearProgress, createInitialProgress, loadProgress, saveProgress } from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'exam';
      }
    }
    return 'cover';
  });
  const [reviewMode, setReviewMode] = useState(false);
  const [activeExplanation, setActiveExplanation] = useState<Question | null>(null);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Persist every progress update automatically
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Track Fullscreen API state accurately
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Stop speech when leaving a slide or switching screens
  useEffect(() => {
    narrator.stop();
  }, [screen, progress.currentGroupIndex]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe contexts
    }
  };

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => isQuestionAnswered(progress.answers[q.number], q.format)).length,
    [progress.answers]
  );

  const hasSavedProgress = answeredCount > 0 || progress.isSubmitted;
  const currentGroup = QUESTION_GROUPS[progress.currentGroupIndex] ?? QUESTION_GROUPS[0];
  const currentQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.groupId === currentGroup.id),
    [currentGroup.id]
  );

  const irtResult = useMemo(
    () => calculateIrtResult(QUESTIONS, QUESTION_GROUPS, progress.answers),
    [progress.answers]
  );

  const progressPercent = Math.round((answeredCount / QUESTIONS.length) * 100);

  const handleSelectAnswer = (questionNumber: number, value: string) => {
    setProgress((prev) => ({
      ...prev,
      startedAt: prev.startedAt ?? new Date().toISOString(),
      answers: {
        ...prev.answers,
        [questionNumber]: value,
      },
    }));
  };

  const handleGoToGroup = (index: number) => {
    const bounded = Math.max(0, Math.min(QUESTION_GROUPS.length - 1, index));
    setProgress((prev) => ({ ...prev, currentGroupIndex: bounded }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExam = () => {
    setReviewMode(false);
    setProgress((prev) => ({
      ...prev,
      startedAt: prev.startedAt ?? new Date().toISOString(),
    }));
    setScreen('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResume = () => {
    if (progress.isSubmitted) {
      setScreen('results');
    } else {
      setReviewMode(false);
      setScreen('exam');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmFinish = () => {
    setShowFinishConfirm(false);
    setProgress((prev) => ({
      ...prev,
      isSubmitted: true,
      submittedAt: new Date().toISOString(),
    }));
    setReviewMode(true);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    narrator.stop();
    clearProgress();
    setProgress(createInitialProgress());
    setReviewMode(false);
    setActiveExplanation(null);
    setShowResetConfirm(false);
    setShowFinishConfirm(false);
    setScreen('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewFromResults = () => {
    setReviewMode(true);
    setProgress((prev) => ({ ...prev, currentGroupIndex: 0 }));
    setScreen('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#060a14] text-slate-100">
      {screen === 'cover' && (
        <CoverScreen
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          totalQuestions={QUESTIONS.length}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStartNew={() => setScreen('instructions')}
          onResume={handleResume}
          onReset={() => setShowResetConfirm(true)}
        />
      )}

      {screen === 'instructions' && (
        <InstructionsScreen
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onBackToCover={() => setScreen('cover')}
          onStartExam={handleStartExam}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          result={irtResult}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onGoHome={() => setScreen('cover')}
          onReviewQuestions={handleReviewFromResults}
          onRequestReset={() => setShowResetConfirm(true)}
        />
      )}

      {screen === 'exam' && (
        <div className="flex min-h-screen flex-col">
          <AppHeader
            currentLabel={`${currentGroup.label} · ${currentGroup.rangeLabel}`}
            answeredCount={answeredCount}
            totalQuestions={QUESTIONS.length}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
            onGoHome={() => setScreen('cover')}
            onRequestReset={() => setShowResetConfirm(true)}
            showReset
          />

          {/* Compact Progress & Group Navigation Bar */}
          <div className="border-b border-slate-800/70 bg-[#080e1b]/95">
            <div className="mx-auto max-w-[1380px] px-4 py-3 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Group Switcher */}
                <nav className="flex flex-wrap items-center gap-1.5" aria-label="Navigasi kelompok stimulus">
                  {QUESTION_GROUPS.map((grp, idx) => {
                    const isActive = idx === progress.currentGroupIndex;
                    const groupAnswered = grp.questionNumbers.filter((n) =>
                      isQuestionAnswered(progress.answers[n], QUESTIONS[n - 1].format)
                    ).length;
                    const groupComplete = groupAnswered === grp.questionNumbers.length;

                    return (
                      <button
                        key={grp.id}
                        type="button"
                        onClick={() => handleGoToGroup(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isActive
                            ? 'border-cyan-400/70 bg-cyan-500/18 text-cyan-100'
                            : groupComplete
                              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400/60'
                              : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <span>{grp.label}</span>
                        <span className="font-mono text-[11px] opacity-80 tabular-nums">
                          {groupAnswered}/{grp.questionNumbers.length}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Question quick indicators for current group + Finish CTA */}
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-xs font-mono text-slate-400 tabular-nums">
                    Progres {progressPercent}%
                  </span>
                  {reviewMode ? (
                    <button
                      type="button"
                      onClick={() => setScreen('results')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/50 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25 whitespace-nowrap shrink-0"
                    >
                      <span>Lihat Hasil Skor</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowFinishConfirm(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                    >
                      <CheckSquare className="h-3.5 w-3.5" />
                      <span>Akhiri Try Out</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Thin Progress Track */}
              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-800/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Two-Zone Split Workspace: Persistent Stimulus Left + Question Boxes Right */}
          <main className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-7">
            <div className="lg:col-span-5">
              <StimulusPanel
                groupId={currentGroup.id}
                rangeLabel={currentGroup.rangeLabel}
                stimulus={currentGroup.stimulus}
              />
            </div>

            <section className="lg:col-span-7 space-y-6" aria-label={`Daftar soal ${currentGroup.rangeLabel}`}>
              {currentQuestions.map((question) => (
                <QuestionBox
                  key={question.id}
                  question={question}
                  answer={progress.answers[question.number] ?? ''}
                  reviewMode={reviewMode}
                  onSelectAnswer={handleSelectAnswer}
                  onOpenExplanation={(q) => setActiveExplanation(q)}
                />
              ))}

              {/* Bottom Slide Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={progress.currentGroupIndex === 0}
                  onClick={() => handleGoToGroup(progress.currentGroupIndex - 1)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kelompok Sebelumnya</span>
                </button>

                {progress.currentGroupIndex < QUESTION_GROUPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleGoToGroup(progress.currentGroupIndex + 1)}
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
                  >
                    <span>Kelompok Berikutnya</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => (reviewMode ? setScreen('results') : setShowFinishConfirm(true))}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-2.5 text-sm font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap"
                  >
                    <CheckSquare className="h-4 w-4" />
                    <span>{reviewMode ? 'Kembali ke Hasil' : 'Selesai & Lihat Hasil'}</span>
                  </button>
                )}
              </div>
            </section>
          </main>

          <MotivationFooter
            quote={currentGroup.motivation}
            slideLabel={`Slide ${progress.currentGroupIndex + 1} dari ${QUESTION_GROUPS.length} · ${currentGroup.rangeLabel}`}
          />
        </div>
      )}

      {/* Explanation Modal */}
      <ExplanationModal
        question={activeExplanation}
        onClose={() => setActiveExplanation(null)}
      />

      {/* Confirm Finish Dialog */}
      <ConfirmDialog
        open={showFinishConfirm}
        title="Akhiri Sesi Try Out?"
        message={
          answeredCount < QUESTIONS.length
            ? `Anda telah menjawab ${answeredCount} dari ${QUESTIONS.length} soal (${QUESTIONS.length - answeredCount} soal masih kosong). Soal kosong akan dihitung belum terjawab pada estimasi skor IRT 2PL. Lanjutkan melihat hasil?`
            : `Seluruh ${QUESTIONS.length} soal telah terjawab! Selesaikan sesi untuk melihat estimasi skor simulasi IRT (200–800) dan analisis lengkap.`
        }
        confirmLabel="Ya, Lihat Hasil"
        cancelLabel="Kembali Mengerjakan"
        onConfirm={handleConfirmFinish}
        onCancel={() => setShowFinishConfirm(false)}
      />

      {/* Confirm Reset Dialog */}
      <ConfirmDialog
        open={showResetConfirm}
        title="Reset Seluruh Progres?"
        message="Tindakan ini akan menghapus seluruh jawaban yang tersimpan, mengatur ulang hasil penilaian, dan mengembalikan aplikasi ke halaman pembuka. Yakin ingin melanjutkan?"
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetConfirm(false)}
      />
    </div>
  );
}
