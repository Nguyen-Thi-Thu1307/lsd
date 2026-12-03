import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Database,
  Flame,
  Layers,
  MessageSquare,
  Star,
  Trophy,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import {
  ChapterId,
  CommunityState,
  ExamAttempt,
  Question,
  TabId,
  UserProgress,
} from '../types';
import { RewardSummary } from '../utils/rewards';

interface DashboardProps {
  questions: Question[];
  progress: UserProgress;
  history: ExamAttempt[];
  community: CommunityState;
  rewards: RewardSummary;
  flashcardTotal: number;
  onStartQuickExam: () => void;
  onOpenChapterPractice: (chapter: ChapterId, mode?: 'all' | 'mistakes') => void;
  onNavigate: (tab: TabId) => void;
}

const ACCENT_STYLES: Record<
  string,
  { badge: string; bar: string; border: string }
> = {
  amber: {
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    bar: 'bg-amber-500',
    border: 'hover:border-amber-300 dark:hover:border-amber-800',
  },
  red: {
    badge: 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300',
    bar: 'bg-red-600',
    border: 'hover:border-red-300 dark:hover:border-red-800',
  },
  emerald: {
    badge:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    bar: 'bg-emerald-600',
    border: 'hover:border-emerald-300 dark:hover:border-emerald-800',
  },
  blue: {
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
    bar: 'bg-blue-600',
    border: 'hover:border-blue-300 dark:hover:border-blue-800',
  },
};

export const Dashboard: React.FC<DashboardProps> = ({
  questions,
  progress,
  history,
  community,
  rewards,
  flashcardTotal,
  onStartQuickExam,
  onOpenChapterPractice,
  onNavigate,
}) => {
  const answeredSet = new Set(progress.answeredIds);
  const correctSet = new Set(progress.correctIds);

  const totalAnswered = progress.answeredIds.filter((id) =>
    questions.some((q) => q.id === id)
  ).length;
  const totalCorrect = progress.correctIds.filter((id) =>
    questions.some((q) => q.id === id)
  ).length;
  const accuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const bestScore =
    history.length > 0
      ? Math.max(...history.map((h) => h.score10)).toFixed(2)
      : '—';

  const customCount = questions.filter((q) => q.isCustom).length;

  const avgRating =
    community.reviews.length > 0
      ? (
          community.reviews.reduce((sum, r) => sum + r.rating, 0) /
          community.reviews.length
        ).toFixed(1)
      : null;

  return (
    <div className="space-y-6">
      {/* Academic Portal Header */}
      <section className="rounded-xl border border-[#731418] border-t-4 border-t-amber-400 bg-[#8B1A1E] p-6 text-white shadow-sm dark:border-[#631114] dark:border-t-amber-400 dark:bg-[#7A1519] sm:p-7">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-red-100/85">
            <span>Đại học Kinh tế Quốc dân (NEU) • Lịch sử Đảng CSVN</span>
            <span className="text-amber-300">
              {questions.length} câu hỏi
              {customCount > 0 ? ` (+${customCount} tự nhập)` : ''} •{' '}
              {progress.masteredFlashcardIds.length}/{flashcardTotal} Flashcard
            </span>
          </div>

          <h1 className="font-serif-heading text-xl font-bold tracking-tight text-white sm:text-2xl lg:whitespace-nowrap lg:text-[26px] xl:text-[29px]">
            Chinh phục điểm A+ Lịch sử Đảng Cộng sản Việt Nam
          </h1>

          <p className="text-sm leading-relaxed text-red-100 lg:whitespace-nowrap lg:text-[11.5px] xl:text-[13.5px]">
            Ôn tập theo chương kèm giải thích giáo trình, thi thử bấm giờ chuẩn đề thi máy 60 câu / 50 phút, tra cứu bảng Đại hội I–XIV và trao đổi cùng sinh viên NEU.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={onStartQuickExam}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 sm:w-auto"
            >
              <Clock className="h-4 w-4" />
              <span>Thi thử chuẩn NEU (60 câu • 50p)</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('flashcards')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:w-auto"
            >
              <Layers className="h-4 w-4 text-amber-300" />
              <span>Bảng Đại hội I–XIV & Flashcard</span>
            </button>

            {progress.mistakeIds.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenChapterPractice('chuong-1', 'mistakes')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-amber-300/40 bg-black/20 px-4 py-2.5 text-sm font-semibold text-amber-200 transition-colors hover:bg-black/30 sm:w-auto"
              >
                <AlertCircle className="h-4 w-4" />
                <span>Ôn lại {progress.mistakeIds.length} câu đã sai</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-emerald-200 border-t-4 border-t-emerald-600 bg-emerald-50/45 p-4 shadow-xs transition-shadow hover:shadow-sm dark:border-emerald-900/60 dark:border-t-emerald-500 dark:bg-emerald-950/20 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Đã luyện tập
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-2xs">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-3xl font-extrabold tracking-tight text-emerald-950 dark:text-white">
            {totalAnswered}
            <span className="text-base font-semibold text-emerald-700/70 dark:text-emerald-300/70">
              /{questions.length}
            </span>
          </div>
          <div className="mt-1 text-xs font-medium text-emerald-800/80 dark:text-emerald-300/80">
            câu hỏi trong ngân hàng
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 border-t-4 border-t-blue-600 bg-blue-50/45 p-4 shadow-xs transition-shadow hover:shadow-sm dark:border-blue-900/60 dark:border-t-blue-500 dark:bg-blue-950/20 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
              Tỉ lệ chính xác
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-2xs">
              <Flame className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-3xl font-extrabold tracking-tight text-blue-950 dark:text-white">
            {accuracy}%
          </div>
          <div className="mt-1 text-xs font-medium text-blue-800/80 dark:text-blue-300/80">
            {totalCorrect} câu trả lời đúng
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            progress.mistakeIds.length > 0
              ? onOpenChapterPractice('chuong-1', 'mistakes')
              : onNavigate('practice')
          }
          className="rounded-xl border border-red-200 border-t-4 border-t-red-600 bg-red-50/45 p-4 text-left shadow-xs transition-shadow hover:shadow-sm dark:border-red-900/60 dark:border-t-red-500 dark:bg-red-950/20 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-red-800 dark:text-red-300">
              Sổ tay câu sai
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white shadow-2xs">
              <AlertCircle className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-3xl font-extrabold tracking-tight text-red-950 dark:text-white">
            {progress.mistakeIds.length}
          </div>
          <div className="mt-1 text-xs font-medium text-red-800/80 dark:text-red-300/80">
            câu cần ôn tập lại
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('history')}
          className="rounded-xl border border-amber-300 border-t-4 border-t-amber-500 bg-amber-50/55 p-4 text-left shadow-xs transition-shadow hover:shadow-sm dark:border-amber-900/60 dark:border-t-amber-400 dark:bg-amber-950/20 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
              Điểm thi cao nhất
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-stone-950 shadow-2xs">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2.5 text-3xl font-extrabold tracking-tight text-amber-950 dark:text-white">
            {bestScore}
            {bestScore !== '—' && (
              <span className="text-base font-semibold text-amber-800/70 dark:text-amber-300/70">
                /10
              </span>
            )}
          </div>
          <div className="mt-1 text-xs font-medium text-amber-900/80 dark:text-amber-300/80">
            {history.length} lượt thi đã lưu
          </div>
        </button>
      </section>

      {/* Diligent Learner Rewards Bar */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:flex-row sm:items-center sm:px-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-stone-900 dark:text-white">
                {rewards.rank.title}
              </span>
              <span className="rounded bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-800 dark:bg-red-950/60 dark:text-red-300">
                {rewards.totalXp} XP
              </span>
              <span className="rounded bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-700 dark:bg-orange-950/40 dark:text-orange-300">
                Chuỗi {rewards.currentStreak} ngày
              </span>
            </div>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              Đã mở {rewards.unlockedBadgeCount}/{rewards.badges.length} huy hiệu • Đủ 100 XP mở Bí kíp bẫy đề NEU, 400 XP hoặc 8.5+ nhận Chứng nhận ôn luyện.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('rewards')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2 text-xs font-bold text-stone-800 transition-colors hover:border-amber-500 hover:bg-amber-400 hover:text-stone-950 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
        >
          <Trophy className="h-3.5 w-3.5" />
          <span>Xem Phần thưởng</span>
        </button>
      </section>

      {/* Chapter Progress Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-serif-heading text-xl font-bold text-stone-900 dark:text-white">
              Lộ trình ôn tập theo Chương
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Bám sát cấu trúc đề thi cuối kỳ của Bộ môn Lịch sử Đảng — NEU
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('bank')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
          >
            <Database className="h-4 w-4" />
            <span>Import thêm bộ đề riêng</span>
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {CHAPTERS.map((chap) => {
            const chapQuestions = questions.filter((q) => q.chapter === chap.id);
            const chapDone = chapQuestions.filter((q) => answeredSet.has(q.id)).length;
            const chapCorrect = chapQuestions.filter((q) => correctSet.has(q.id)).length;
            const pct =
              chapQuestions.length > 0
                ? Math.round((chapCorrect / chapQuestions.length) * 100)
                : 0;
            const style = ACCENT_STYLES[chap.accentColor] ?? ACCENT_STYLES.red;

            return (
              <div
                key={chap.id}
                className={`flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition-all dark:border-stone-800 dark:bg-stone-900 ${style.border}`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold ${style.badge}`}
                      >
                        {chap.shortTitle}
                      </span>
                      <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                        {chap.period}
                      </span>
                    </div>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                      {chap.examWeight}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-stone-900 dark:text-white">
                      {chap.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {chap.description}
                    </p>
                  </div>

                  <ul className="space-y-1">
                    {chap.keyTopics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2 text-xs text-stone-600 dark:text-stone-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-3 border-t border-stone-100 pt-4 dark:border-stone-800">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-stone-500 dark:text-stone-400">
                        Thành thạo: {chapCorrect}/{chapQuestions.length} câu (đã làm{' '}
                        {chapDone})
                      </span>
                      <span className="font-bold text-stone-800 dark:text-stone-200">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenChapterPractice(chap.id, 'all')}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-800 transition-colors hover:border-red-700 hover:bg-red-700 hover:text-white dark:border-stone-700 dark:bg-stone-800/80 dark:text-stone-200 dark:hover:border-red-600 dark:hover:bg-red-700"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Ôn tập {chap.shortTitle} ({chapQuestions.length} câu)</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Community Highlight Card */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              {avgRating !== null
                ? `${avgRating} / 5 (${community.reviews.length} đánh giá)`
                : 'Chưa có đánh giá'}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300">
              <MessageSquare className="h-3.5 w-3.5" />
              {community.messages.length} tin nhắn trao đổi
            </span>
          </div>
          <h3 className="text-base font-bold text-stone-900 dark:text-white">
            Nhóm chat ôn thi NEU, Feedback câu hỏi & Đánh giá sao
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Trao đổi mẹo nhớ giữa các bạn cùng môn, đính kèm câu hỏi khó lên chat và góp ý chỉnh sửa đáp án.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('community')}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-red-600 dark:hover:text-white"
        >
          <MessageSquare className="h-4 w-4" />
          <span>Vào Cộng đồng</span>
        </button>
      </section>
    </div>
  );
};
