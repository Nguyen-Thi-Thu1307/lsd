import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Info,
  Play,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '../data/chapters';
import {
  ChapterId,
  CommunityState,
  ExamAttempt,
  ExamAttemptQuestion,
  ExamConfig,
  FeedbackReason,
  Question,
  StudentProfile,
} from '../types';
import { QuestionFeedbackPanel } from './QuestionFeedbackPanel';
import { StarRating } from './StarRating';

interface ExamViewProps {
  questions: Question[];
  autoStartSignal: number;
  challengeStartSignal: number;
  profile: StudentProfile;
  community: CommunityState;
  onExamComplete: (attempt: ExamAttempt) => void;
  onExamStateChange: (inProgress: boolean) => void;
  onToggleQuestionHelpful: (questionId: string) => void;
  onAddQuestionComment: (questionId: string, content: string) => void;
  onToggleCommentUpvote: (commentId: string) => void;
  onSubmitReport: (report: {
    questionId: string;
    questionText: string;
    chapter: ChapterId;
    reason: FeedbackReason;
    suggestedOption?: 0 | 1 | 2 | 3;
    details: string;
  }) => void;
  onAddReview: (payload: {
    target: string;
    rating: 1 | 2 | 3 | 4 | 5;
    title: string;
    comment: string;
    tags: string[];
  }) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface PreparedQuestion {
  questionId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  chapter: ChapterId;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareExamQuestions(
  pool: Question[],
  config: ExamConfig
): PreparedQuestion[] {
  const ordered = config.shuffleQuestions ? shuffleArray(pool) : [...pool];
  const selected = ordered.slice(0, config.questionCount);

  return selected.map((q) => {
    if (!config.shuffleOptions) {
      return {
        questionId: q.id,
        question: q.question,
        options: [...q.options] as [string, string, string, string],
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        chapter: q.chapter,
      };
    }

    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffled = shuffleArray(indexed);
    const newCorrect = shuffled.findIndex((item) => item.isCorrect);

    return {
      questionId: q.id,
      question: q.question,
      options: shuffled.map((item) => item.text) as [
        string,
        string,
        string,
        string,
      ],
      correctIndex: newCorrect >= 0 ? newCorrect : 0,
      explanation: q.explanation,
      chapter: q.chapter,
    };
  });
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamView: React.FC<ExamViewProps> = ({
  questions,
  autoStartSignal,
  challengeStartSignal,
  profile,
  community,
  onExamComplete,
  onExamStateChange,
  onToggleQuestionHelpful,
  onAddQuestionComment,
  onToggleCommentUpvote,
  onSubmitReport,
  onAddReview,
}) => {
  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [config, setConfig] = useState<ExamConfig>({
    title: 'Đề thi thử chuẩn NEU (60 câu • 50 phút)',
    questionCount: 60,
    durationMinutes: 50,
    chapters: ['chuong-0', 'chuong-1', 'chuong-2', 'chuong-3'],
    sourceFilter: 'all',
    shuffleQuestions: true,
    shuffleOptions: true,
  });

  const [examQuestions, setExamQuestions] = useState<PreparedQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [flagged, setFlagged] = useState<boolean[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [latestAttempt, setLatestAttempt] = useState<ExamAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<
    'all' | 'wrong' | 'correct' | 'unanswered'
  >('all');
  const [quickRating, setQuickRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [quickReviewNote, setQuickReviewNote] = useState('');
  const [quickReviewSent, setQuickReviewSent] = useState(false);

  const sources = useMemo(() => {
    const s = new Set<string>();
    questions.forEach((q) => s.add(q.source || 'core'));
    return Array.from(s);
  }, [questions]);

  const matchingPool = useMemo(() => {
    return questions.filter((q) => {
      if (!config.chapters.includes(q.chapter)) return false;
      if (
        config.sourceFilter !== 'all' &&
        (q.source || 'core') !== config.sourceFilter
      ) {
        return false;
      }
      return true;
    });
  }, [questions, config.chapters, config.sourceFilter]);

  const startExamWithConfig = useCallback(
    (cfg: ExamConfig) => {
      const pool = questions.filter((q) => {
        if (!cfg.chapters.includes(q.chapter)) return false;
        if (
          cfg.sourceFilter !== 'all' &&
          (q.source || 'core') !== cfg.sourceFilter
        ) {
          return false;
        }
        return true;
      });
      if (pool.length === 0) return;

      const actualCount = Math.min(cfg.questionCount, pool.length);
      const prepared = prepareExamQuestions(pool, {
        ...cfg,
        questionCount: actualCount,
      });
      const secs = cfg.durationMinutes * 60;

      setExamQuestions(prepared);
      setAnswers(new Array(prepared.length).fill(null));
      setFlagged(new Array(prepared.length).fill(false));
      setCurrentIdx(0);
      setRemainingSeconds(secs);
      setTotalSeconds(secs);
      setShowConfirmModal(false);
      setPhase('running');
      onExamStateChange(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [questions, onExamStateChange]
  );

  // Triggered when user clicks "Thi thử chuẩn NEU" from Dashboard
  useEffect(() => {
    if (autoStartSignal > 0) {
      const quickCfg: ExamConfig = {
        title: 'Đề thi thử chuẩn NEU (60 câu • 50 phút)',
        questionCount: Math.min(60, questions.length),
        durationMinutes: 50,
        chapters: ['chuong-0', 'chuong-1', 'chuong-2', 'chuong-3'],
        sourceFilter: 'all',
        shuffleQuestions: true,
        shuffleOptions: true,
      };
      setConfig(quickCfg);
      startExamWithConfig(quickCfg);
    }
  }, [autoStartSignal, questions.length, startExamWithConfig]);

  // Triggered when user clicks "Vào thi Thử Thách A+" from RewardsView
  useEffect(() => {
    if (challengeStartSignal > 0) {
      const challengeCfg: ExamConfig = {
        title: 'Đề Thử Thách "Săn Điểm A+" (30 câu • 20 phút)',
        questionCount: Math.min(30, questions.length),
        durationMinutes: 20,
        chapters: ['chuong-0', 'chuong-1', 'chuong-2', 'chuong-3'],
        sourceFilter: 'all',
        shuffleQuestions: true,
        shuffleOptions: true,
      };
      setConfig(challengeCfg);
      startExamWithConfig(challengeCfg);
    }
  }, [challengeStartSignal, questions.length, startExamWithConfig]);

  const submitExam = useCallback(() => {
    setShowConfirmModal(false);
    const attemptQuestions: ExamAttemptQuestion[] = examQuestions.map((q, i) => ({
      questionId: q.questionId,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      selectedIndex: answers[i] ?? null,
      explanation: q.explanation,
      chapter: q.chapter,
    }));

    const correctCount = attemptQuestions.filter(
      (q) => q.selectedIndex === q.correctIndex
    ).length;
    const score10 =
      attemptQuestions.length > 0
        ? Number(((correctCount / attemptQuestions.length) * 10).toFixed(2))
        : 0;

    const attempt: ExamAttempt = {
      id: `exam-${Date.now()}`,
      title: config.title,
      createdAt: new Date().toISOString(),
      durationSeconds: totalSeconds,
      timeSpentSeconds: Math.max(1, totalSeconds - remainingSeconds),
      totalQuestions: attemptQuestions.length,
      correctCount,
      score10,
      questions: attemptQuestions,
    };

    setLatestAttempt(attempt);
    setReviewFilter('all');
    setQuickRating(5);
    setQuickReviewNote('');
    setQuickReviewSent(false);
    setPhase('result');
    onExamStateChange(false);
    onExamComplete(attempt);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [
    answers,
    config.title,
    examQuestions,
    onExamComplete,
    onExamStateChange,
    remainingSeconds,
    totalSeconds,
  ]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    if (remainingSeconds <= 0) {
      submitExam();
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, remainingSeconds, submitExam]);

  // Keyboard shortcuts during exam
  useEffect(() => {
    if (phase !== 'running' || showConfirmModal) return;

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'arrowleft') {
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (key === 'arrowright') {
        setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1));
      } else if (key === 'f') {
        setFlagged((prev) => {
          const next = [...prev];
          next[currentIdx] = !next[currentIdx];
          return next;
        });
      } else if (['1', '2', '3', '4', 'a', 'b', 'c', 'd'].includes(key)) {
        const map: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        };
        const optIdx = map[key];
        setAnswers((prev) => {
          const next = [...prev];
          next[currentIdx] = optIdx;
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, showConfirmModal, currentIdx, examQuestions.length]);

  const toggleChapter = (id: ChapterId) => {
    setConfig((prev) => {
      const exists = prev.chapters.includes(id);
      if (exists && prev.chapters.length === 1) return prev;
      return {
        ...prev,
        chapters: exists
          ? prev.chapters.filter((c) => c !== id)
          : [...prev.chapters, id],
      };
    });
  };

  // ==================== SETUP PHASE ====================
  if (phase === 'setup') {
    const presets = [
      {
        title: 'Đề chuẩn NEU (60 câu • 50 phút)',
        questionCount: 60,
        durationMinutes: 50,
        desc: 'Mô phỏng đúng cấu trúc thi máy cuối kỳ tại NEU (60 câu / 50 phút).',
      },
      {
        title: 'Đề luyện tập (40 câu • 35 phút)',
        questionCount: 40,
        durationMinutes: 35,
        desc: 'Kiểm tra bao quát kiến thức trọng tâm các chương.',
      },
      {
        title: 'Đề thi nhanh (20 câu • 15 phút)',
        questionCount: 20,
        durationMinutes: 15,
        desc: 'Ôn tốc độ vào giờ giải lao hoặc trước giờ thi.',
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
            Phòng thi thử trắc nghiệm NEU
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Chọn cấu hình đề thi có sẵn hoặc tùy chỉnh theo chương và bộ đề bạn đã import.
          </p>
        </div>

        {/* Presets */}
        <div className="grid gap-4 md:grid-cols-3">
          {presets.map((p) => {
            const isSelected =
              config.questionCount === p.questionCount &&
              config.durationMinutes === p.durationMinutes;
            return (
              <button
                key={p.title}
                type="button"
                onClick={() =>
                  setConfig((prev) => ({
                    ...prev,
                    title: p.title,
                    questionCount: p.questionCount,
                    durationMinutes: p.durationMinutes,
                  }))
                }
                className={`rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? 'border-red-700 bg-red-50/70 ring-1 ring-red-700 dark:border-red-500 dark:bg-red-950/30'
                    : 'border-stone-200 bg-white hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-red-100 px-2.5 py-1 text-xs font-bold text-red-800 dark:bg-red-950 dark:text-red-300">
                    {p.questionCount} câu • {p.durationMinutes}p
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-stone-900 dark:text-white">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {p.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Detailed Custom Settings */}
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-6">
          <h3 className="text-base font-bold text-stone-900 dark:text-white">
            Tùy chỉnh phạm vi & thông số đề thi
          </h3>

          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Phạm vi chương học
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {CHAPTERS.map((c) => {
                    const active = config.chapters.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleChapter(c.id)}
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          active
                            ? 'border-red-700 bg-red-700 text-white'
                            : 'border-stone-200 bg-stone-50 text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {c.shortTitle} ({c.period})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Nguồn câu hỏi
                </label>
                <select
                  value={config.sourceFilter}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      sourceFilter: e.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                >
                  <option value="all">Tất cả nguồn câu hỏi</option>
                  {sources.map((src) => (
                    <option key={src} value={src}>
                      {src === 'core' ? 'Ngân hàng chuẩn NEU' : src}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Số câu hỏi (tối đa {matchingPool.length})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={Math.max(1, matchingPool.length)}
                    value={config.questionCount}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        questionCount: Math.max(1, Number(e.target.value) || 1),
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm font-semibold text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Thời gian (phút)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={config.durationMinutes}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        durationMinutes: Math.max(1, Number(e.target.value) || 1),
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm font-semibold text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300">
                  <input
                    type="checkbox"
                    checked={config.shuffleQuestions}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        shuffleQuestions: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-red-700"
                  />
                  <span>Xáo trộn thứ tự câu hỏi</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300">
                  <input
                    type="checkbox"
                    checked={config.shuffleOptions}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        shuffleOptions: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-red-700"
                  />
                  <span>Xáo trộn vị trí 4 đáp án A, B, C, D</span>
                </label>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5 dark:border-stone-800">
            <div className="text-sm text-stone-600 dark:text-stone-400">
              Số câu khả dụng theo bộ lọc:{' '}
              <strong className="text-stone-900 dark:text-white">
                {matchingPool.length} câu
              </strong>
              {matchingPool.length > 0 &&
                config.questionCount > matchingPool.length && (
                  <span className="ml-2 text-xs text-amber-600">
                    (Sẽ tạo đề với tối đa {matchingPool.length} câu hiện có)
                  </span>
                )}
            </div>

            <button
              type="button"
              disabled={matchingPool.length === 0}
              onClick={() => startExamWithConfig(config)}
              className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-red-800 disabled:opacity-40"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Bắt đầu làm bài thi</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== RUNNING PHASE ====================
  if (phase === 'running') {
    const q = examQuestions[currentIdx];
    const answeredCount = answers.filter((a) => a !== null).length;
    const flaggedCount = flagged.filter(Boolean).length;
    const isLowTime = remainingSeconds <= 300;
    const isCriticalTime = remainingSeconds <= 60;

    return (
      <div className="space-y-5">
        {/* Sticky Top Bar */}
        <div className="sticky top-2 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md dark:border-stone-800 dark:bg-stone-900/95 xl:top-[68px]">
          <div>
            <div className="text-xs font-medium text-stone-500 dark:text-stone-400">
              {config.title}
            </div>
            <div className="text-sm font-bold text-stone-900 dark:text-white">
              Đã làm {answeredCount}/{examQuestions.length} câu
              {flaggedCount > 0 && (
                <span className="ml-2 text-xs font-semibold text-amber-600">
                  • {flaggedCount} đánh dấu xem lại
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`font-mono-timer flex items-center gap-2 rounded-xl px-3.5 py-2 text-base font-bold ${
                isCriticalTime
                  ? 'animate-pulse bg-red-600 text-white'
                  : isLowTime
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-stone-100 text-stone-800 dark:bg-stone-800 dark:text-stone-100'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatTimer(remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white shadow-xs hover:bg-red-800"
            >
              <Send className="h-4 w-4" />
              <span>Nộp bài</span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_290px]">
          {/* Question Card */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-7">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-red-700 px-2.5 py-1 text-xs font-bold text-white">
                  Câu {currentIdx + 1} / {examQuestions.length}
                </span>
                <span className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                  {CHAPTER_MAP[q.chapter]?.shortTitle}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => {
                    const next = [...prev];
                    next[currentIdx] = !next[currentIdx];
                    return next;
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  flagged[currentIdx]
                    ? 'border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300'
                }`}
              >
                <Flag
                  className={`h-3.5 w-3.5 ${flagged[currentIdx] ? 'fill-current' : ''}`}
                />
                <span>{flagged[currentIdx] ? 'Đã cắm cờ' : 'Xem lại (F)'}</span>
              </button>
            </div>

            <h3 className="text-base font-semibold leading-relaxed text-stone-900 dark:text-white sm:text-lg">
              {q.question}
            </h3>

            <div className="mt-5 space-y-3">
              {q.options.map((opt, idx) => {
                const isSelected = answers[currentIdx] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => {
                        const next = [...prev];
                        next[currentIdx] = idx;
                        return next;
                      })
                    }
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-red-700 bg-red-50/70 ring-1 ring-red-700 dark:border-red-500 dark:bg-red-950/30'
                        : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:hover:bg-stone-800/70'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        isSelected
                          ? 'bg-red-700 text-white'
                          : 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                      }`}
                    >
                      {LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed text-stone-800 dark:text-stone-100 sm:text-base">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-stone-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40 dark:border-stone-700 dark:text-stone-200"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Câu trước</span>
              </button>

              <span className="hidden text-xs text-stone-400 sm:inline">
                Phím tắt: A–D / 1–4 chọn • ← → chuyển câu • F cắm cờ
              </span>

              <button
                type="button"
                disabled={currentIdx >= examQuestions.length - 1}
                onClick={() =>
                  setCurrentIdx((i) =>
                    Math.min(examQuestions.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-40 dark:bg-stone-100 dark:text-stone-900"
              >
                <span>Câu tiếp</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Question Navigator Grid */}
          <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Bảng câu hỏi
            </h4>
            <div className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-10 lg:grid-cols-5 lg:gap-2">
              {examQuestions.map((_, idx) => {
                const isDone = answers[idx] !== null;
                const isFlagged = flagged[idx];
                const isCur = idx === currentIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative h-9 rounded-lg text-xs font-bold transition-all ${
                      isDone
                        ? 'bg-red-700 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                    } ${
                      isCur
                        ? 'ring-2 ring-amber-500 ring-offset-2 dark:ring-offset-stone-900'
                        : ''
                    }`}
                  >
                    {idx + 1}
                    {isFlagged && (
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-stone-900" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-1.5 border-t border-stone-100 pt-3 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-red-700" />
                <span>Đã chọn đáp án ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-stone-200 dark:bg-stone-700" />
                <span>Chưa làm ({examQuestions.length - answeredCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span>Đánh dấu xem lại ({flaggedCount})</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Confirm Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
            <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900 dark:text-white">
                    Xác nhận nộp bài?
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Bạn đã trả lời {answeredCount}/{examQuestions.length} câu hỏi.
                  </p>
                </div>
              </div>

              {answeredCount < examQuestions.length && (
                <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                  Còn{' '}
                  <strong>{examQuestions.length - answeredCount} câu</strong> chưa chọn đáp án. Những câu bỏ trống sẽ tính 0 điểm.
                </p>
              )}

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300"
                >
                  Làm tiếp
                </button>
                <button
                  type="button"
                  onClick={submitExam}
                  className="rounded-xl bg-red-700 px-5 py-2 text-sm font-bold text-white hover:bg-red-800"
                >
                  Nộp bài ngay
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== RESULT PHASE ====================
  if (!latestAttempt) return null;

  const gradeBadge =
    latestAttempt.score10 >= 8.5
      ? { label: 'Xuất sắc (A / A+)', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' }
      : latestAttempt.score10 >= 7.0
        ? { label: 'Khá - Giỏi (B / B+)', cls: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' }
        : latestAttempt.score10 >= 5.5
          ? { label: 'Trung bình (C)', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' }
          : { label: 'Cần ôn tập thêm', cls: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300' };

  const reviewItems = latestAttempt.questions.filter((item) => {
    if (reviewFilter === 'wrong')
      return item.selectedIndex !== null && item.selectedIndex !== item.correctIndex;
    if (reviewFilter === 'correct')
      return item.selectedIndex === item.correctIndex;
    if (reviewFilter === 'unanswered') return item.selectedIndex === null;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Score Summary Card */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${gradeBadge.cls}`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>{gradeBadge.label}</span>
            </span>
            <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
              Kết quả: {latestAttempt.score10} / 10 điểm
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Đúng{' '}
              <strong className="text-stone-900 dark:text-white">
                {latestAttempt.correctCount}/{latestAttempt.totalQuestions}
              </strong>{' '}
              câu • Thời gian làm bài:{' '}
              <strong>{formatTimer(latestAttempt.timeSpentSeconds)}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => startExamWithConfig(config)}
              className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Thi lại đề tương tự</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200"
            >
              <span>Cấu hình đề khác</span>
            </button>
          </div>
        </div>

        {/* Breakdown by Chapter */}
        <div className="mt-6 grid gap-3 border-t border-stone-100 pt-5 dark:border-stone-800 sm:grid-cols-2 lg:grid-cols-4">
          {CHAPTERS.map((ch) => {
            const list = latestAttempt.questions.filter(
              (q) => q.chapter === ch.id
            );
            if (list.length === 0) return null;
            const ok = list.filter(
              (q) => q.selectedIndex === q.correctIndex
            ).length;
            return (
              <div
                key={ch.id}
                className="rounded-xl bg-stone-50 p-3 dark:bg-stone-800/60"
              >
                <div className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {ch.shortTitle}
                </div>
                <div className="mt-1 text-lg font-bold text-stone-900 dark:text-white">
                  {ok}/{list.length} đúng
                </div>
              </div>
            );
          })}
        </div>
        {/* Quick Star Rating Prompt after Exam */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5 dark:border-stone-800">
          {quickReviewSent ? (
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              <span>Cảm ơn bạn đã đánh giá sao cho đề thi này!</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onAddReview({
                  target: 'Đề thi thử 60 câu • 50 phút',
                  rating: quickRating,
                  title: `Đánh giá sau khi làm ${latestAttempt.title} (${latestAttempt.score10}/10)`,
                  comment:
                    quickReviewNote.trim() ||
                    `Hoàn thành ${latestAttempt.correctCount}/${latestAttempt.totalQuestions} câu.`,
                  tags: ['Sát đề thi NEU'],
                });
                setQuickReviewSent(true);
              }}
              className="flex w-full flex-wrap items-center gap-3"
            >
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300">
                Đánh giá độ sát đề thi này:
              </span>
              <StarRating
                value={quickRating}
                interactive
                size="md"
                onChange={setQuickRating}
              />
              <input
                type="text"
                value={quickReviewNote}
                onChange={(e) => setQuickReviewNote(e.target.value)}
                placeholder="Nhận xét nhanh (tùy chọn)..."
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-800 sm:min-w-[200px] sm:flex-1"
              />
              <button
                type="submit"
                className="rounded-xl bg-amber-400 px-4 py-1.5 text-xs font-bold text-stone-950 hover:bg-amber-300"
              >
                Gửi đánh giá
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Detailed Answer Review */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif-heading text-lg font-bold text-stone-900 dark:text-white">
            Chi tiết đáp án & Giải thích
          </h3>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', `Tất cả (${latestAttempt.questions.length})`],
                [
                  'wrong',
                  `Câu sai (${
                    latestAttempt.questions.filter(
                      (q) => q.selectedIndex !== null && q.selectedIndex !== q.correctIndex
                    ).length
                  })`,
                ],
                [
                  'correct',
                  `Câu đúng (${latestAttempt.correctCount})`,
                ],
                [
                  'unanswered',
                  `Chưa làm (${
                    latestAttempt.questions.filter((q) => q.selectedIndex === null)
                      .length
                  })`,
                ],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setReviewFilter(key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  reviewFilter === key
                    ? 'bg-red-700 text-white'
                    : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {reviewItems.map((item, idx) => {
            const isCorrect = item.selectedIndex === item.correctIndex;
            return (
              <div
                key={`${item.questionId}-${idx}`}
                className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-stone-500 dark:text-stone-400">
                    {CHAPTER_MAP[item.chapter]?.shortTitle}
                  </span>
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                      Chính xác
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600">
                      <XCircle className="h-4 w-4" />
                      {item.selectedIndex === null ? 'Bỏ trống' : 'Chưa đúng'}
                    </span>
                  )}
                </div>

                <h4 className="font-semibold text-stone-900 dark:text-white">
                  {item.question}
                </h4>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {item.options.map((opt, optIdx) => {
                    const isRight = optIdx === item.correctIndex;
                    const isPicked = optIdx === item.selectedIndex;
                    let cls =
                      'border-stone-200 bg-stone-50/50 text-stone-600 dark:border-stone-800 dark:bg-stone-800/40 dark:text-stone-400';
                    if (isRight) {
                      cls =
                        'border-emerald-500 bg-emerald-50 font-medium text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200';
                    } else if (isPicked) {
                      cls =
                        'border-red-500 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/40 dark:text-red-200';
                    }
                    return (
                      <div
                        key={optIdx}
                        className={`rounded-xl border px-3.5 py-2.5 text-sm ${cls}`}
                      >
                        <strong className="mr-1.5">{LETTERS[optIdx]}.</strong>
                        {opt}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50/80 p-3 text-xs leading-relaxed text-stone-700 dark:bg-amber-950/30 dark:text-stone-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                  <span>{item.explanation}</span>
                </div>

                <QuestionFeedbackPanel
                  questionId={item.questionId}
                  questionText={item.question}
                  chapter={item.chapter}
                  options={item.options}
                  profile={profile}
                  comments={community.comments}
                  reports={community.reports}
                  isHelpful={community.helpfulQuestionIds.includes(
                    item.questionId
                  )}
                  onToggleHelpful={onToggleQuestionHelpful}
                  onAddComment={onAddQuestionComment}
                  onToggleCommentUpvote={onToggleCommentUpvote}
                  onSubmitReport={onSubmitReport}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
