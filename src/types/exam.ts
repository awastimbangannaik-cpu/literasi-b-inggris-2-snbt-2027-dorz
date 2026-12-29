export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface IRTParams {
  /** Discrimination parameter (a) */
  a: number;
  /** Difficulty parameter (b) on logit scale */
  b: number;
  /** Pseudo-guessing parameter (c) for 5-option multiple choice */
  c: number;
}

export interface ForumEntry {
  author: string;
  role?: string;
  message: string;
  highlightedTerm?: string;
}

export interface PassageBlock {
  label: string;
  title: string;
  paragraphs: string[];
  /** Optional italic/highlighted quote used for restatement questions */
  highlightQuote?: string;
}

export type StimulusType = 'forum_table' | 'dual_passage' | 'single_passage';

export interface StimulusGroup {
  id: string;
  groupNumber: number;
  label: string;
  type: StimulusType;
  typeDisplay: string;
  questionNumbers: number[];
  contextTitle: string;
  forumEntries?: ForumEntry[];
  passages?: PassageBlock[];
}

export type Competency =
  | 'Specific Information'
  | 'Vocabulary in Context'
  | 'Inference & Relevance'
  | 'Author Purpose'
  | 'Tone & Attitude'
  | 'Restatement'
  | 'Main Idea'
  | 'Conclusion & Synthesis'
  | 'Causal Reasoning'
  | 'Target Audience';

export interface QuestionItem {
  id: number;
  number: number;
  groupId: string;
  competency: Competency;
  difficultyLabel: 'Dasar' | 'Menengah' | 'Tinggi';
  prompt: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  irt: IRTParams;
  explanation: {
    formal: string[];
    fastGacor: string[];
    snbtTip: string;
  };
}

export type AnswerMap = Record<number, OptionKey | undefined>;

export type FontScale = 'normal' | 'large' | 'ifp';

export interface ExamState {
  started: boolean;
  submitted: boolean;
  currentQuestionNumber: number;
  answers: AnswerMap;
  flagged: number[];
  elapsedSeconds: number;
  fontScale: FontScale;
}

export interface CompetencyBreakdown {
  competency: Competency;
  correct: number;
  total: number;
  accuracy: number;
}

export interface IRTResult {
  theta: number;
  standardError: number;
  irtScore: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  performanceTier: string;
  evaluationSummary: string;
  recommendations: string[];
  competencies: CompetencyBreakdown[];
}
