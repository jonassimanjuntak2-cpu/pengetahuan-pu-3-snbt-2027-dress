export type AppScreen = 'cover' | 'instructions' | 'exam' | 'results';

export type QuestionFormat = 'multiple_choice' | 'numeric_short';

export type SpeechLang = 'id-ID' | 'en-US';

export type CompetencyKey =
  | 'koherensi_kalimat'
  | 'sintaksis_frasa'
  | 'morfologi_diksi'
  | 'semantik_makna'
  | 'analogi_logika';

export interface OptionItem {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface ExplanationContent {
  correctLabel: string;
  formal: {
    alasanBenar: string;
    analisisStimulus: string;
    langkahPenalaran: string[];
    evaluasiOpsiLain: string[];
    konsepDiuji: string;
    kesimpulanAkhir: string;
  };
  caraCepat: {
    kataKunci: string[];
    strategiEliminasi: string;
    polaPenalaran: string;
    trikCepat: string;
  };
}

export interface IrtParameters {
  /** Discrimination parameter (a) in 2PL IRT model */
  a: number;
  /** Difficulty parameter (b) in 2PL IRT model (-2.5 easy to +2.5 very hard) */
  b: number;
  /** Human-readable difficulty label */
  difficultyLabel: 'Menengah' | 'Sulit' | 'Sangat Sulit';
}

export interface Question {
  id: number;
  number: number;
  groupId: string;
  format: QuestionFormat;
  lang: SpeechLang;
  competency: CompetencyKey;
  competencyLabel: string;
  prompt: string;
  /** Optional italic/highlighted reference sentence embedded in the prompt (e.g. Soal 7) */
  promptReference?: string;
  /** Optional instruction note below prompt (e.g. numeric format hint) */
  promptNote?: string;
  options?: OptionItem[];
  /** For MC: 'A'-'E'. For numeric_short: numeric string e.g. '6' */
  correctAnswer: string;
  numericPlaceholder?: string;
  irt: IrtParameters;
  explanation: ExplanationContent;
}

export interface PassageParagraph {
  sentences: Array<{
    num: number;
    text: string;
  }>;
}

export interface CodeEntry {
  code: string;
  meaning: string;
}

export interface TextStimulus {
  kind: 'passage';
  title: string;
  instruction: string;
  paragraphs: PassageParagraph[];
  sourceNote: string;
}

export interface CodeStimulus {
  kind: 'code_table';
  title: string;
  instruction: string;
  entries: CodeEntry[];
  sourceNote: string;
}

export type GroupStimulus = TextStimulus | CodeStimulus;

export interface QuestionGroup {
  id: string;
  label: string;
  shortLabel: string;
  rangeLabel: string;
  stimulus: GroupStimulus;
  motivation: string;
  questionNumbers: number[];
}

export interface UserProgress {
  version: number;
  answers: Record<number, string>;
  currentGroupIndex: number;
  isSubmitted: boolean;
  submittedAt: string | null;
  startedAt: string | null;
}

export interface CompetencyBreakdown {
  key: CompetencyKey;
  label: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface GroupBreakdown {
  groupId: string;
  label: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface IrtResult {
  /** Scaled simulation score in [200, 800] */
  score: number;
  /** Estimated latent ability (theta) using 2PL MAP */
  theta: number;
  /** Posterior standard error of theta estimate */
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  performanceTier: {
    title: string;
    summary: string;
    motivation: string;
  };
  competencies: CompetencyBreakdown[];
  groups: GroupBreakdown[];
  recommendations: string[];
  questionOutcomes: Array<{
    number: number;
    isCorrect: boolean;
    isAnswered: boolean;
    userAnswer: string;
    correctAnswer: string;
    difficulty: number;
    discrimination: number;
  }>;
}
