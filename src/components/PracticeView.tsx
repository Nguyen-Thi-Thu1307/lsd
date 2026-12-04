import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Info,
  RotateCcw,
  Search,
  Trash2,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '../data/chapters';
import {
  ChapterId,
  CommunityState,
  FeedbackReason,
  Question,
  StudentProfile,
  UserProgress,
} from '../types';
import { FireworksOverlay } from './FireworksOverlay';
import { QuestionFeedbackPanel } from './QuestionFeedbackPanel';
import {
  playCorrectCelebrationSound,
  playWrongSadSound,
} from '../utils/sound';

const PRACTICE_SOUND_PREF_KEY = 'neu_lsd_practice_sound';

interface PracticeViewProps {
  questions: Question[];
  progress: UserProgress;
  profile: StudentProfile;
  community: CommunityState;
  initialChapter: ChapterId | 'all';
  initialFilterMode: 'all' | 'mistakes' | 'bookmarked' | 'unanswered';
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onRemoveMistake: (questionId: string) => void;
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
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const PracticeView: React.FC<PracticeViewProps> = ({
  questions,
  progress,
  profile,
  community,
  initialChapter,
  initialFilterMode,
  onRecordAnswer,
  onToggleBookmark,
  onRemoveMistake,
  onToggleQuestionHelpful,
  onAddQuestionComment,
  onToggleCommentUpvote,
  onSubmitReport,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>(
    initialChapter
  );
  const [modeFilter, setModeFilter] = useState<
    'all' | 'mistakes' | 'bookmarked' | 'unanswered'
  >(initialFilterMode);
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedByQuestion, setSelectedByQuestion] = useState<
    Record<string, number>
  >({});
  const [fireworksTrigger, setFireworksTrigger] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(PRACTICE_SOUND_PREF_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(PRACTICE_SOUND_PREF_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const sources = useMemo(() => {
    const set = new Set<string>();
    questions.forEach((q) => set.add(q.source || 'core'));
    return Array.from(set);
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    const mistakeSet = new Set(progress.mistakeIds);
    const bookmarkSet = new Set(progress.bookmarkedIds);
    const answeredSet = new Set(progress.answeredIds);
    const qLower = searchQuery.trim().toLowerCase();

    return questions.filter((q) => {
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (sourceFilter !== 'all' && (q.source || 'core') !== sourceFilter)
        return false;
      if (modeFilter === 'mistakes' && !mistakeSet.has(q.id)) return false;
      if (modeFilter === 'bookmarked' && !bookmarkSet.has(q.id)) return false;
      if (modeFilter === 'unanswered' && answeredSet.has(q.id)) return false;
      if (
        qLower &&
        !q.question.toLowerCase().includes(qLower) &&
        !q.explanation.toLowerCase().includes(qLower) &&
        !(q.tags ?? []).some((t) => t.toLowerCase().includes(qLower))
      ) {
        return false;
      }
      return true;
    });
  }, [
    questions,
    chapterFilter,
    sourceFilter,
    modeFilter,
    searchQuery,
    progress,
  ]);

  const safeIdx = Math.min(
    currentIdx,
    Math.max(0, filteredQuestions.length - 1)
  );
  const currentQ = filteredQuestions[safeIdx];

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQ) return;
    if (selectedByQuestion[currentQ.id] !== undefined) return;
    const isCorrect = optionIdx === currentQ.correctIndex;
    setSelectedByQuestion((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
    onRecordAnswer(currentQ.id, isCorrect);
    if (isCorrect) {
      setFireworksTrigger((prev) => prev + 1);
      if (soundEnabled) {
        playCorrectCelebrationSound();
      }
    } else if (soundEnabled) {
      playWrongSadSound();
    }
  };

  const handleResetSession = () => {
    setSelectedByQuestion({});
    setCurrentIdx(0);
  };

  const selectedOption = currentQ ? selectedByQuestion[currentQ.id] : undefined;
  const isAnswered = selectedOption !== undefined;
  const isBookmarked = currentQ
    ? progress.bookmarkedIds.includes(currentQ.id)
    : false;
  const isMistake = currentQ
    ? progress.mistakeIds.includes(currentQ.id)
    : false;

  return (
    <div className="space-y-6">
      <FireworksOverlay triggerKey={fireworksTrigger} />

      {/* Filter Controls */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-red-700 dark:text-red-400" />
            <h2 className="font-serif-heading text-lg font-bold text-stone-900 dark:text-white">
              Ôn tập theo Chương & Sổ tay câu sai
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300">
              {filteredQuestions.length} câu phù hợp
            </span>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              title={
                soundEnabled
                  ? 'Tắt âm thanh đúng/sai'
                  : 'Bật âm thanh đúng/sai'
              }
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                soundEnabled
                  ? 'bg-red-50 text-red-700 ring-1 ring-red-200 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300 dark:ring-red-900/60'
                  : 'border border-stone-200 text-stone-500 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-400 dark:hover:bg-stone-800'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Làm lại lượt này</span>
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value as ChapterId | 'all');
              setCurrentIdx(0);
            }}
            className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
          >
            <option value="all">Tất cả các chương</option>
            {CHAPTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shortTitle} ({c.period})
              </option>
            ))}
          </select>

          <select
            value={modeFilter}
            onChange={(e) => {
              setModeFilter(
                e.target.value as 'all' | 'mistakes' | 'bookmarked' | 'unanswered'
              );
              setCurrentIdx(0);
            }}
            className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
          >
            <option value="all">Tất cả câu hỏi</option>
            <option value="mistakes">
              Sổ tay câu sai ({progress.mistakeIds.length})
            </option>
            <option value="bookmarked">
              Đã đánh dấu ({progress.bookmarkedIds.length})
            </option>
            <option value="unanswered">Chưa từng làm</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => {
              setSourceFilter(e.target.value);
              setCurrentIdx(0);
            }}
            className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
          >
            <option value="all">Tất cả nguồn đề</option>
            {sources.map((src) => (
              <option key={src} value={src}>
                {src === 'core' ? 'Ngân hàng chuẩn NEU' : src}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentIdx(0);
              }}
              placeholder="Tìm từ khóa (VD: Đại hội VI)..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm text-stone-800 placeholder:text-stone-400 focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
            />
          </div>
        </div>
      </div>

      {/* Practice Card */}
      {!currentQ ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-stone-900">
          <AlertCircle className="mx-auto h-10 w-10 text-stone-400" />
          <h3 className="mt-3 text-base font-bold text-stone-800 dark:text-stone-200">
            Không có câu hỏi nào khớp bộ lọc
          </h3>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Thử đổi bộ lọc chương, chế độ hoặc từ khóa tìm kiếm.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-7">
            {/* Meta row */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-red-100 px-2.5 py-1 text-xs font-bold text-red-800 dark:bg-red-950/70 dark:text-red-300">
                  Câu {safeIdx + 1} / {filteredQuestions.length}
                </span>
                <span className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                  {CHAPTER_MAP[currentQ.chapter]?.shortTitle}
                </span>
                {currentQ.isCustom && (
                  <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                    {currentQ.source || 'Tự nhập'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {isMistake && (
                  <button
                    type="button"
                    onClick={() => onRemoveMistake(currentQ.id)}
                    title="Gỡ khỏi danh sách câu sai"
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Gỡ câu sai</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onToggleBookmark(currentQ.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    isBookmarked
                      ? 'border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                  />
                  <span>{isBookmarked ? 'Đã lưu' : 'Đánh dấu'}</span>
                </button>
              </div>
            </div>

            {/* Question text */}
            <h3 className="text-base font-semibold leading-relaxed text-stone-900 dark:text-white sm:text-lg">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="mt-5 space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let cardClass =
                  'border-stone-200 bg-white hover:border-red-400 hover:bg-red-50/40 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-red-700 dark:hover:bg-red-950/20';

                if (isAnswered) {
                  if (isCorrect) {
                    cardClass =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                  } else if (isSelected && !isCorrect) {
                    cardClass =
                      'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/40 dark:text-red-100';
                  } else {
                    cardClass =
                      'border-stone-200 bg-stone-50/60 opacity-70 dark:border-stone-800 dark:bg-stone-900/50';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${cardClass}`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        isAnswered && isCorrect
                          ? 'bg-emerald-600 text-white'
                          : isAnswered && isSelected && !isCorrect
                            ? 'bg-red-600 text-white'
                            : 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                      }`}
                    >
                      {LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed sm:text-base">
                      {opt}
                    </span>
                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Explanation */}
            {isAnswered && (
              <div
                className={`mt-5 rounded-xl border p-4 ${
                  selectedOption === currentQ.correctIndex
                    ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/25'
                    : 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wide ${
                      selectedOption === currentQ.correctIndex
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    <Info className="h-4 w-4" />
                    <span>Giải thích chi tiết</span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      selectedOption === currentQ.correctIndex
                        ? 'bg-emerald-600 text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {selectedOption === currentQ.correctIndex
                      ? 'Chính xác! 🎉'
                      : 'Chưa chính xác'}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-200">
                  {currentQ.explanation}
                </p>
              </div>
            )}

            <QuestionFeedbackPanel
              questionId={currentQ.id}
              questionText={currentQ.question}
              chapter={currentQ.chapter}
              options={currentQ.options}
              profile={profile}
              comments={community.comments}
              reports={community.reports}
              isHelpful={community.helpfulQuestionIds.includes(currentQ.id)}
              onToggleHelpful={onToggleQuestionHelpful}
              onAddComment={onAddQuestionComment}
              onToggleCommentUpvote={onToggleCommentUpvote}
              onSubmitReport={onSubmitReport}
            />

            {/* Navigation Footer */}
            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-stone-800">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50 disabled:opacity-40 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Câu trước</span>
              </button>

              <button
                type="button"
                disabled={safeIdx >= filteredQuestions.length - 1}
                onClick={() =>
                  setCurrentIdx((i) =>
                    Math.min(filteredQuestions.length - 1, i + 1)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-red-800 disabled:opacity-40"
              >
                <span>Câu tiếp</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mini Navigator Grid */}
          <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Danh sách câu hỏi
            </h4>
            <div className="mt-2 grid max-h-60 grid-cols-6 gap-2 overflow-y-auto p-1.5 sm:grid-cols-10 lg:max-h-[460px] lg:grid-cols-5">
              {filteredQuestions.map((q, idx) => {
                const ans = selectedByQuestion[q.id];
                const isCurrent = idx === safeIdx;
                let cls =
                  'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300';
                if (ans !== undefined) {
                  cls =
                    ans === q.correctIndex
                      ? 'bg-emerald-600 text-white'
                      : 'bg-red-600 text-white';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-lg text-xs font-bold transition-all ${cls} ${
                      isCurrent ? 'ring-2 ring-red-700 ring-offset-2 dark:ring-offset-stone-900' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
