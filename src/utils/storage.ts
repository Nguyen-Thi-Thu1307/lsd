import { ExamAttempt, Question, UserProgress } from '../types';

const KEYS = {
  CUSTOM_QUESTIONS: 'neu_lsd_custom_questions_v1',
  EXAM_HISTORY: 'neu_lsd_exam_history_v1',
  PROGRESS: 'neu_lsd_user_progress_v1',
  THEME: 'neu_lsd_theme_v1',
};

const DEFAULT_PROGRESS: UserProgress = {
  answeredIds: [],
  correctIds: [],
  mistakeIds: [],
  bookmarkedIds: [],
  masteredFlashcardIds: [],
  activeDates: [],
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadCustomQuestions(): Question[] {
  return safeParse<Question[]>(localStorage.getItem(KEYS.CUSTOM_QUESTIONS), []);
}

export function saveCustomQuestions(questions: Question[]): void {
  localStorage.setItem(KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions));
}

export function loadExamHistory(): ExamAttempt[] {
  return safeParse<ExamAttempt[]>(localStorage.getItem(KEYS.EXAM_HISTORY), []);
}

export function saveExamHistory(history: ExamAttempt[]): void {
  localStorage.setItem(KEYS.EXAM_HISTORY, JSON.stringify(history));
}

export function loadProgress(): UserProgress {
  const parsed = safeParse<Partial<UserProgress>>(
    localStorage.getItem(KEYS.PROGRESS),
    DEFAULT_PROGRESS
  );
  return {
    answeredIds: parsed.answeredIds ?? [],
    correctIds: parsed.correctIds ?? [],
    mistakeIds: parsed.mistakeIds ?? [],
    bookmarkedIds: parsed.bookmarkedIds ?? [],
    masteredFlashcardIds: parsed.masteredFlashcardIds ?? [],
    activeDates: parsed.activeDates ?? [],
  };
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
}

export function loadTheme(): 'light' | 'dark' {
  const saved = localStorage.getItem(KEYS.THEME);
  if (saved === 'dark' || saved === 'light') return saved;
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  localStorage.setItem(KEYS.THEME, theme);
}
