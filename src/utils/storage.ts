import { ExamState } from '../types/exam';

export const STORAGE_KEY = 'gacor_mister_jonas_2_state_v1';

export const DEFAULT_EXAM_STATE: ExamState = {
  started: false,
  submitted: false,
  currentQuestionNumber: 1,
  answers: {},
  flagged: [],
  elapsedSeconds: 0,
  fontScale: 'normal'
};

export function loadExamState(): ExamState {
  if (typeof window === 'undefined') return DEFAULT_EXAM_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_EXAM_STATE;
    const parsed = JSON.parse(raw) as Partial<ExamState>;
    const currentQuestionNumber =
      typeof parsed.currentQuestionNumber === 'number' &&
      parsed.currentQuestionNumber >= 1 &&
      parsed.currentQuestionNumber <= 20
        ? Math.floor(parsed.currentQuestionNumber)
        : 1;

    return {
      started: Boolean(parsed.started),
      submitted: Boolean(parsed.submitted),
      currentQuestionNumber,
      answers:
        parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: Array.isArray(parsed.flagged)
        ? parsed.flagged.filter((n): n is number => typeof n === 'number')
        : [],
      elapsedSeconds:
        typeof parsed.elapsedSeconds === 'number' && parsed.elapsedSeconds >= 0
          ? Math.floor(parsed.elapsedSeconds)
          : 0,
      fontScale:
        parsed.fontScale === 'large' || parsed.fontScale === 'ifp'
          ? parsed.fontScale
          : 'normal'
    };
  } catch {
    return DEFAULT_EXAM_STATE;
  }
}

export function saveExamState(state: ExamState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function clearExamState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
