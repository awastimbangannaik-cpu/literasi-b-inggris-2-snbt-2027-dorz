import { useCallback, useEffect, useMemo, useState } from 'react';
import { Clock, RotateCcw } from 'lucide-react';
import {
  QUESTIONS,
  STIMULUS_GROUPS,
  getGroupById,
  getQuestionByNumber
} from './data/questions';
import { ExamState, FontScale, OptionKey } from './types/exam';
import { evaluateExamIRT } from './utils/irt';
import { narrator } from './utils/narrator';
import {
  DEFAULT_EXAM_STATE,
  clearExamState,
  loadExamState,
  saveExamState
} from './utils/storage';
import { CoverScreen } from './components/CoverScreen';
import { HeaderBar, formatTimer } from './components/HeaderBar';
import { StimulusPanel } from './components/StimulusPanel';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ExplanationModal } from './components/ExplanationModal';
import { ResultsScreen } from './components/ResultsScreen';
import { ResetConfirmModal } from './components/ResetConfirmModal';
import { FooterBar } from './components/FooterBar';

const TOTAL_EXAM_SECONDS = 20 * 60; // Matches source PDF: Waktu 20 menit

function getInitialState(): ExamState {
  const saved = loadExamState();
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && !saved.started) {
      return { ...saved, started: true, submitted: false };
    }
  }
  return saved;
}

export default function App() {
  const [examState, setExamState] = useState<ExamState>(getInitialState);
  const [timerPaused, setTimerPaused] = useState(false);
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-save progress to localStorage whenever state updates
  useEffect(() => {
    saveExamState(examState);
  }, [examState]);

  // Listen to browser fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Countdown timer during active practice
  useEffect(() => {
    if (!examState.started || examState.submitted || timerPaused || resetModalOpen) {
      return;
    }
    const id = window.setInterval(() => {
      setExamState((prev) => {
        if (prev.elapsedSeconds >= TOTAL_EXAM_SECONDS) return prev;
        return { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [examState.started, examState.submitted, timerPaused, resetModalOpen]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted iframe contexts
    }
  }, []);

  const currentQuestion = useMemo(
    () => getQuestionByNumber(examState.currentQuestionNumber),
    [examState.currentQuestionNumber]
  );

  const currentGroup = useMemo(
    () => getGroupById(currentQuestion.groupId),
    [currentQuestion.groupId]
  );

  const answeredCount = useMemo(
    () => Object.values(examState.answers).filter((v) => v !== undefined).length,
    [examState.answers]
  );

  const hasSavedProgress = answeredCount > 0 || examState.flagged.length > 0 || examState.elapsedSeconds > 0;
  const remainingSeconds = Math.max(0, TOTAL_EXAM_SECONDS - examState.elapsedSeconds);

  const irtResult = useMemo(
    () => evaluateExamIRT(QUESTIONS, examState.answers),
    [examState.answers]
  );

  const handleStart = useCallback(() => {
    narrator.stop();
    setExamState((prev) => ({ ...prev, started: true, submitted: false }));
  }, []);

  const handleGoHome = useCallback(() => {
    narrator.stop();
    setExplanationOpen(false);
    setExamState((prev) => ({ ...prev, started: false, submitted: false }));
  }, []);

  const handleSelectOption = useCallback(
    (option: OptionKey) => {
      setExamState((prev) => ({
        ...prev,
        answers: {
          ...prev.answers,
          [prev.currentQuestionNumber]: option
        }
      }));
    },
    []
  );

  const handleToggleFlag = useCallback(() => {
    setExamState((prev) => {
      const num = prev.currentQuestionNumber;
      const exists = prev.flagged.includes(num);
      return {
        ...prev,
        flagged: exists ? prev.flagged.filter((n) => n !== num) : [...prev.flagged, num]
      };
    });
  }, []);

  const handleJumpToQuestion = useCallback((num: number) => {
    if (num < 1 || num > QUESTIONS.length) return;
    narrator.stop();
    setExplanationOpen(false);
    setExamState((prev) => ({
      ...prev,
      currentQuestionNumber: num,
      started: true,
      submitted: false
    }));
    if (window.scrollY > 24) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handlePrev = useCallback(() => {
    handleJumpToQuestion(examState.currentQuestionNumber - 1);
  }, [examState.currentQuestionNumber, handleJumpToQuestion]);

  const handleNext = useCallback(() => {
    handleJumpToQuestion(examState.currentQuestionNumber + 1);
  }, [examState.currentQuestionNumber, handleJumpToQuestion]);

  const handleChangeFontScale = useCallback((scale: FontScale) => {
    setExamState((prev) => ({ ...prev, fontScale: scale }));
  }, []);

  const handleFinish = useCallback(() => {
    narrator.stop();
    setExplanationOpen(false);
    setExamState((prev) => ({ ...prev, started: true, submitted: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    clearExamState();
    setExplanationOpen(false);
    setResetModalOpen(false);
    setTimerPaused(false);
    setExamState({ ...DEFAULT_EXAM_STATE, started: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReviewFromResults = useCallback((num: number, openExplanation: boolean) => {
    narrator.stop();
    setExamState((prev) => ({
      ...prev,
      started: true,
      submitted: false,
      currentQuestionNumber: num
    }));
    setExplanationOpen(openExplanation);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard shortcuts during active practice (A-E choose option, arrows navigate)
  useEffect(() => {
    if (!examState.started || examState.submitted || explanationOpen || resetModalOpen) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const upper = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(upper)) {
        handleSelectOption(upper as OptionKey);
      } else if (e.key === 'ArrowRight' && examState.currentQuestionNumber < QUESTIONS.length) {
        handleNext();
      } else if (e.key === 'ArrowLeft' && examState.currentQuestionNumber > 1) {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    examState.started,
    examState.submitted,
    examState.currentQuestionNumber,
    explanationOpen,
    resetModalOpen,
    handleSelectOption,
    handleNext,
    handlePrev
  ]);

  if (!examState.started) {
    return (
      <>
        <CoverScreen
          onStart={handleStart}
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          onReset={() => setResetModalOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
        {resetModalOpen && (
          <ResetConfirmModal
            onConfirm={handleConfirmReset}
            onCancel={() => setResetModalOpen(false)}
          />
        )}
      </>
    );
  }

  if (examState.submitted) {
    return (
      <>
        <ResultsScreen
          result={irtResult}
          questions={QUESTIONS}
          answers={examState.answers}
          onBackToPractice={() =>
            setExamState((prev) => ({ ...prev, started: true, submitted: false }))
          }
          onReviewQuestion={handleReviewFromResults}
          onReset={() => setResetModalOpen(true)}
        />
        {resetModalOpen && (
          <ResetConfirmModal
            onConfirm={handleConfirmReset}
            onCancel={() => setResetModalOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col academic-grid-bg text-[#edf3fc]">
      <HeaderBar
        answeredCount={answeredCount}
        totalQuestions={QUESTIONS.length}
        remainingSeconds={remainingSeconds}
        timerPaused={timerPaused}
        onToggleTimer={() => setTimerPaused((p) => !p)}
        fontScale={examState.fontScale}
        onChangeFontScale={handleChangeFontScale}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onReset={() => setResetModalOpen(true)}
        onFinish={handleFinish}
        onGoHome={handleGoHome}
      />

      {/* Compact Mobile Status Row */}
      <div className="md:hidden border-b border-slate-800/80 bg-[#081226]/90 px-4 py-2 flex items-center justify-between text-xs">
        <span className="font-mono text-sky-300 tabular-nums font-semibold">
          {answeredCount}/{QUESTIONS.length} Terjawab
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-mono text-amber-200 tabular-nums">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {formatTimer(remainingSeconds)}
          </span>
          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="inline-flex items-center gap-1 text-rose-300 font-semibold"
            aria-label="Reset progres"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split Practice Stage (Desktop & 75" IFP optimized) */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* Left Zone: Always-visible Stimulus for active group */}
          <div className="lg:col-span-6 lg:sticky lg:top-20">
            <StimulusPanel group={currentGroup} fontScale={examState.fontScale} />
          </div>

          {/* Right Zone: Question Card with Animated Mechanical Light-Wave Outline */}
          <div className="lg:col-span-6">
            <QuestionCard
              group={currentGroup}
              question={currentQuestion}
              selectedOption={examState.answers[currentQuestion.number]}
              isFlagged={examState.flagged.includes(currentQuestion.number)}
              answers={examState.answers}
              flaggedList={examState.flagged}
              fontScale={examState.fontScale}
              onSelectOption={handleSelectOption}
              onToggleFlag={handleToggleFlag}
              onOpenExplanation={() => setExplanationOpen(true)}
              onJumpToQuestion={handleJumpToQuestion}
            />
          </div>
        </div>
      </main>

      <QuestionNavigator
        groups={STIMULUS_GROUPS}
        currentNumber={examState.currentQuestionNumber}
        answers={examState.answers}
        flagged={examState.flagged}
        onSelectQuestion={handleJumpToQuestion}
        onPrev={handlePrev}
        onNext={handleNext}
        onFinish={handleFinish}
      />

      <FooterBar screen="practice" questionNumber={currentQuestion.number} />

      {explanationOpen && (
        <ExplanationModal
          question={currentQuestion}
          selectedOption={examState.answers[currentQuestion.number]}
          onClose={() => setExplanationOpen(false)}
        />
      )}

      {resetModalOpen && (
        <ResetConfirmModal
          onConfirm={handleConfirmReset}
          onCancel={() => setResetModalOpen(false)}
        />
      )}
    </div>
  );
}
