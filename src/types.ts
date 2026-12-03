export type ChapterId = 'chuong-0' | 'chuong-1' | 'chuong-2' | 'chuong-3';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface ChapterMeta {
  id: ChapterId;
  shortTitle: string;
  title: string;
  period: string;
  description: string;
  examWeight: string;
  keyTopics: string[];
  accentColor: string;
}

export interface Question {
  id: string;
  chapter: ChapterId;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: Difficulty;
  tags?: string[];
  source?: string; // 'core' | custom deck name
  isCustom?: boolean;
}

export type FlashcardCategory =
  | 'dai-hoi'
  | 'hoi-nghi'
  | 'van-kien'
  | 'moc-lich-su';

export interface Flashcard {
  id: string;
  category: FlashcardCategory;
  frontTitle: string;
  frontSubtitle?: string;
  backMain: string;
  backDetails: string[];
  chapter: ChapterId;
}

export interface CongressSummary {
  order: string;
  time: string;
  location: string;
  leader: string;
  highlights: string[];
  keyword: string;
}

export interface ExamConfig {
  title: string;
  questionCount: number;
  durationMinutes: number;
  chapters: ChapterId[];
  sourceFilter: 'all' | 'core' | string;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface ExamAttemptQuestion {
  questionId: string;
  question: string;
  options: string[];
  correctIndex: number;
  selectedIndex: number | null;
  explanation: string;
  chapter: ChapterId;
}

export interface ExamAttempt {
  id: string;
  title: string;
  createdAt: string;
  durationSeconds: number;
  timeSpentSeconds: number;
  totalQuestions: number;
  correctCount: number;
  score10: number;
  questions: ExamAttemptQuestion[];
}

export interface UserProgress {
  answeredIds: string[];
  correctIds: string[];
  mistakeIds: string[];
  bookmarkedIds: string[];
  masteredFlashcardIds: string[];
  activeDates: string[]; // YYYY-MM-DD
}

export type TabId =
  | 'dashboard'
  | 'exam'
  | 'practice'
  | 'flashcards'
  | 'bank'
  | 'community'
  | 'history'
  | 'rewards'
  | 'admin';

// ==================== COMMUNITY, CHAT, FEEDBACK & RATINGS ====================

export interface StudentProfile {
  id: string;
  name: string;
  cohort: string; // e.g., "K65 • Kinh tế Quốc tế"
  avatarColor: string;
}

export type ChatChannelId =
  | 'chung-on-thi'
  | 'chuong-1'
  | 'chuong-2'
  | 'chuong-3'
  | 'chia-se-tai-lieu';

export interface ChatMessage {
  id: string;
  channel: ChatChannelId;
  authorId: string;
  authorName: string;
  authorCohort: string;
  authorColor: string;
  content: string;
  createdAt: string;
  attachedQuestionId?: string;
  replyTo?: {
    id: string;
    authorName: string;
    preview: string;
  };
  reactions: Record<string, string[]>; // emoji -> list of authorIds
}

export type FeedbackReason =
  | 'wrong-answer'
  | 'unclear-question'
  | 'typo'
  | 'need-explanation'
  | 'other';

export interface QuestionFeedbackReport {
  id: string;
  questionId: string;
  questionText: string;
  chapter: ChapterId;
  authorId: string;
  authorName: string;
  reason: FeedbackReason;
  suggestedOption?: 0 | 1 | 2 | 3;
  details: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
}

export interface QuestionComment {
  id: string;
  questionId: string;
  authorId: string;
  authorName: string;
  authorCohort: string;
  authorColor: string;
  content: string;
  createdAt: string;
  upvotes: string[]; // authorIds
}

export interface DeckReview {
  id: string;
  target: string; // e.g. 'Nền tảng chung' | 'Đề thi thử 60 câu' | 'Bộ đề Chương 1–3' | 'Đề Leak kỳ trước'
  authorId: string;
  authorName: string;
  authorCohort: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  comment: string;
  tags: string[];
  helpfulIds: string[];
  createdAt: string;
}

export interface CommunityState {
  messages: ChatMessage[];
  reports: QuestionFeedbackReport[];
  comments: QuestionComment[];
  reviews: DeckReview[];
  helpfulQuestionIds: string[];
}

// ==================== ADMIN & ANALYTICS ====================

export type AnalyticsEventType =
  | 'visit'
  | 'tab_view'
  | 'exam_start'
  | 'exam_complete'
  | 'practice_answer'
  | 'flashcard_flip'
  | 'import_questions'
  | 'chat_message'
  | 'review_submit'
  | 'report_submit';

export interface AnalyticsEvent {
  id: string;
  type: AnalyticsEventType;
  timestamp: string;
  sessionId: string;
  actorName: string;
  device: 'desktop' | 'mobile';
  referrer: string;
  label: string;
  meta?: {
    tab?: TabId;
    chapter?: ChapterId;
    isCorrect?: boolean;
    score10?: number;
    questionCount?: number;
    rating?: number;
    count?: number;
  };
}

export interface AnalyticsState {
  events: AnalyticsEvent[];
  uniqueSessionIds: string[];
  adminPin: string | null;
}
