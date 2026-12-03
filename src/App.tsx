import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdminView } from './components/AdminView';
import { BankImporterView } from './components/BankImporterView';
import { CommunityView } from './components/CommunityView';
import { Dashboard } from './components/Dashboard';
import { ExamView } from './components/ExamView';
import { FlashcardsView } from './components/FlashcardsView';
import { HistoryView } from './components/HistoryView';
import { Navbar } from './components/Navbar';
import { PracticeView } from './components/PracticeView';
import { RewardsView } from './components/RewardsView';
import { DOC_QUESTIONS } from './data/docQuestions';
import { FLASHCARDS } from './data/flashcards';
import { CORE_QUESTIONS } from './data/questions';
import {
  AnalyticsEvent,
  AnalyticsEventType,
  AnalyticsState,
  ChapterId,
  ChatChannelId,
  CommunityState,
  ExamAttempt,
  FeedbackReason,
  Question,
  StudentProfile,
  TabId,
  UserProgress,
} from './types';
import {
  ANALYTICS_CHANNEL_NAME,
  appendAnalyticsEvent,
  getOrCreateSessionId,
  loadAnalyticsState,
  saveAnalyticsState,
} from './utils/analytics';
import {
  COMMUNITY_CHANNEL_NAME,
  loadCommunityState,
  loadStudentProfile,
  saveCommunityState,
  saveStudentProfile,
} from './utils/communityStorage';
import { computeRewardSummary, getTodayKey } from './utils/rewards';
import {
  loadCustomQuestions,
  loadExamHistory,
  loadProgress,
  loadTheme,
  saveCustomQuestions,
  saveExamHistory,
  saveProgress,
  saveTheme,
} from './utils/storage';

function appendToday(dates: string[]): string[] {
  const today = getTodayKey();
  return dates.includes(today) ? dates : [...dates, today];
}

function isAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return (
    hash === '#/admin' ||
    hash === '#admin' ||
    params.get('admin') === '1' ||
    params.get('admin') === 'true'
  );
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() =>
    isAdminRoute() ? 'admin' : 'dashboard'
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [customQuestions, setCustomQuestions] = useState<Question[]>(() =>
    loadCustomQuestions()
  );
  const [history, setHistory] = useState<ExamAttempt[]>(() =>
    loadExamHistory()
  );
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [profile, setProfile] = useState<StudentProfile>(() =>
    loadStudentProfile()
  );
  const [community, setCommunity] = useState<CommunityState>(() =>
    loadCommunityState()
  );
  const [analytics, setAnalytics] = useState<AnalyticsState>(() =>
    loadAnalyticsState()
  );

  const [practiceChapter, setPracticeChapter] = useState<ChapterId | 'all'>(
    'all'
  );
  const [practiceMode, setPracticeMode] = useState<
    'all' | 'mistakes' | 'bookmarked' | 'unanswered'
  >('all');
  const [practiceKey, setPracticeKey] = useState(0);
  const [autoStartExamSignal, setAutoStartExamSignal] = useState(0);
  const [challengeStartSignal, setChallengeStartSignal] = useState(0);
  const [examInProgress, setExamInProgress] = useState(false);

  const bcCommunityRef = useRef<BroadcastChannel | null>(null);
  const bcAnalyticsRef = useRef<BroadcastChannel | null>(null);
  const sessionRef = useRef(getOrCreateSessionId());
  const visitRecordedRef = useRef(false);

  const allQuestions = useMemo(
    () => [...CORE_QUESTIONS, ...DOC_QUESTIONS, ...customQuestions],
    [customQuestions]
  );

  const rewards = useMemo(
    () => computeRewardSummary(progress, history, community, profile.id),
    [progress, history, community, profile.id]
  );

  const trackEvent = useCallback(
    (
      type: AnalyticsEventType,
      label: string,
      meta?: AnalyticsEvent['meta']
    ) => {
      setAnalytics((prev) => {
        const next = appendAnalyticsEvent(prev, {
          type,
          sessionId: sessionRef.current.sessionId,
          actorName: `${profile.name}`,
          label,
          meta,
        });
        saveAnalyticsState(next);
        bcAnalyticsRef.current?.postMessage(next);
        return next;
      });
    },
    [profile.name]
  );

  // Sync Admin route via URL hash (#/admin)
  useEffect(() => {
    const onHashChange = () => {
      if (isAdminRoute()) {
        setActiveTab('admin');
      } else {
        setActiveTab((prev) => (prev === 'admin' ? 'dashboard' : prev));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Record visit once per session mount
  useEffect(() => {
    if (visitRecordedRef.current) return;
    visitRecordedRef.current = true;
    if (sessionRef.current.isNewVisit || analytics.events.length === 0) {
      trackEvent('visit', 'Truy cập website luyện thi NEU');
    }
    if (!isAdminRoute()) {
      trackEvent('tab_view', 'Mở trang Tổng quan', { tab: 'dashboard' });
    }
  }, [trackEvent, analytics.events.length]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveCustomQuestions(customQuestions);
  }, [customQuestions]);

  useEffect(() => {
    saveExamHistory(history);
  }, [history]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveStudentProfile(profile);
  }, [profile]);

  // Cross-tab real-time sync for community & analytics
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const chCommunity = new BroadcastChannel(COMMUNITY_CHANNEL_NAME);
    const chAnalytics = new BroadcastChannel(ANALYTICS_CHANNEL_NAME);
    bcCommunityRef.current = chCommunity;
    bcAnalyticsRef.current = chAnalytics;

    chCommunity.onmessage = (event: MessageEvent<CommunityState>) => {
      if (event.data && Array.isArray(event.data.messages)) {
        setCommunity(event.data);
        saveCommunityState(event.data);
      }
    };
    chAnalytics.onmessage = (event: MessageEvent<AnalyticsState>) => {
      if (event.data && Array.isArray(event.data.events)) {
        setAnalytics(event.data);
        saveAnalyticsState(event.data);
      }
    };

    return () => {
      chCommunity.close();
      chAnalytics.close();
      bcCommunityRef.current = null;
      bcAnalyticsRef.current = null;
    };
  }, []);

  const updateCommunity = useCallback(
    (updater: (prev: CommunityState) => CommunityState) => {
      setCommunity((prev) => {
        const next = updater(prev);
        saveCommunityState(next);
        bcCommunityRef.current?.postMessage(next);
        return next;
      });
    },
    []
  );

  const handleSelectTab = useCallback(
    (tab: TabId) => {
      setActiveTab(tab);
      if (tab === 'admin') {
        if (window.location.hash !== '#/admin') {
          window.location.hash = '#/admin';
        }
        return;
      }
      if (window.location.hash) {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      }
      trackEvent('tab_view', `Chuyển sang mục ${tab}`, { tab });
    },
    [trackEvent]
  );

  const handleRecordAnswer = useCallback(
    (questionId: string, isCorrect: boolean) => {
      setProgress((prev) => {
        const answeredSet = new Set(prev.answeredIds);
        answeredSet.add(questionId);

        const correctSet = new Set(prev.correctIds);
        const mistakeSet = new Set(prev.mistakeIds);

        if (isCorrect) {
          correctSet.add(questionId);
        } else {
          mistakeSet.add(questionId);
        }

        return {
          ...prev,
          answeredIds: Array.from(answeredSet),
          correctIds: Array.from(correctSet),
          mistakeIds: Array.from(mistakeSet),
          activeDates: appendToday(prev.activeDates),
        };
      });
      trackEvent(
        'practice_answer',
        `Trả lời câu ${questionId} (${isCorrect ? 'Đúng' : 'Sai'})`,
        { isCorrect }
      );
    },
    [trackEvent]
  );

  const handleToggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedIds, questionId],
      };
    });
  }, []);

  const handleRemoveMistake = useCallback((questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  }, []);

  const handleToggleFlashcardMastered = useCallback(
    (cardId: string) => {
      setProgress((prev) => {
        const exists = prev.masteredFlashcardIds.includes(cardId);
        return {
          ...prev,
          masteredFlashcardIds: exists
            ? prev.masteredFlashcardIds.filter((id) => id !== cardId)
            : [...prev.masteredFlashcardIds, cardId],
          activeDates: appendToday(prev.activeDates),
        };
      });
      trackEvent('flashcard_flip', `Cập nhật trạng thái Flashcard ${cardId}`);
    },
    [trackEvent]
  );

  const handleExamStateChange = useCallback(
    (inProgress: boolean) => {
      setExamInProgress(inProgress);
      if (inProgress) {
        trackEvent('exam_start', 'Bắt đầu làm đề thi thử');
      }
    },
    [trackEvent]
  );

  const handleExamComplete = useCallback(
    (attempt: ExamAttempt) => {
      setHistory((prev) => [attempt, ...prev]);

      setProgress((prev) => {
        const answeredSet = new Set(prev.answeredIds);
        const correctSet = new Set(prev.correctIds);
        const mistakeSet = new Set(prev.mistakeIds);

        attempt.questions.forEach((q) => {
          if (q.selectedIndex === null) return;
          answeredSet.add(q.questionId);
          if (q.selectedIndex === q.correctIndex) {
            correctSet.add(q.questionId);
          } else {
            mistakeSet.add(q.questionId);
          }
        });

        return {
          ...prev,
          answeredIds: Array.from(answeredSet),
          correctIds: Array.from(correctSet),
          mistakeIds: Array.from(mistakeSet),
          activeDates: appendToday(prev.activeDates),
        };
      });

      trackEvent(
        'exam_complete',
        `Nộp bài "${attempt.title}" (${attempt.score10}/10 điểm)`,
        {
          score10: attempt.score10,
          questionCount: attempt.totalQuestions,
        }
      );
    },
    [trackEvent]
  );

  // Community handlers
  const handleToggleQuestionHelpful = useCallback(
    (questionId: string) => {
      updateCommunity((prev) => {
        const exists = prev.helpfulQuestionIds.includes(questionId);
        return {
          ...prev,
          helpfulQuestionIds: exists
            ? prev.helpfulQuestionIds.filter((id) => id !== questionId)
            : [...prev.helpfulQuestionIds, questionId],
        };
      });
    },
    [updateCommunity]
  );

  const handleAddQuestionComment = useCallback(
    (questionId: string, content: string) => {
      updateCommunity((prev) => ({
        ...prev,
        comments: [
          ...prev.comments,
          {
            id: `cmt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            questionId,
            authorId: profile.id,
            authorName: profile.name,
            authorCohort: profile.cohort,
            authorColor: profile.avatarColor,
            content,
            createdAt: new Date().toISOString(),
            upvotes: [],
          },
        ],
      }));
    },
    [profile, updateCommunity]
  );

  const handleToggleCommentUpvote = useCallback(
    (commentId: string) => {
      updateCommunity((prev) => ({
        ...prev,
        comments: prev.comments.map((c) => {
          if (c.id !== commentId) return c;
          const has = c.upvotes.includes(profile.id);
          return {
            ...c,
            upvotes: has
              ? c.upvotes.filter((id) => id !== profile.id)
              : [...c.upvotes, profile.id],
          };
        }),
      }));
    },
    [profile.id, updateCommunity]
  );

  const handleSubmitReport = useCallback(
    (payload: {
      questionId: string;
      questionText: string;
      chapter: ChapterId;
      reason: FeedbackReason;
      suggestedOption?: 0 | 1 | 2 | 3;
      details: string;
    }) => {
      updateCommunity((prev) => ({
        ...prev,
        reports: [
          {
            id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            ...payload,
            authorId: profile.id,
            authorName: profile.name,
            status: 'pending',
            createdAt: new Date().toISOString(),
          },
          ...prev.reports,
        ],
      }));
      trackEvent('report_submit', `Báo lỗi câu hỏi ${payload.questionId}`, {
        chapter: payload.chapter,
      });
    },
    [profile.id, profile.name, updateCommunity, trackEvent]
  );

  const handleSendMessage = useCallback(
    (payload: {
      channel: ChatChannelId;
      content: string;
      attachedQuestionId?: string;
      replyTo?: { id: string; authorName: string; preview: string };
    }) => {
      updateCommunity((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          {
            id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            channel: payload.channel,
            authorId: profile.id,
            authorName: profile.name,
            authorCohort: profile.cohort,
            authorColor: profile.avatarColor,
            content: payload.content,
            attachedQuestionId: payload.attachedQuestionId,
            replyTo: payload.replyTo,
            createdAt: new Date().toISOString(),
            reactions: {},
          },
        ],
      }));
      trackEvent('chat_message', `Nhắn tin trong #${payload.channel}`);
    },
    [profile, updateCommunity, trackEvent]
  );

  const handleToggleReaction = useCallback(
    (messageId: string, emoji: string) => {
      updateCommunity((prev) => ({
        ...prev,
        messages: prev.messages.map((m) => {
          if (m.id !== messageId) return m;
          const current = m.reactions[emoji] ?? [];
          const has = current.includes(profile.id);
          return {
            ...m,
            reactions: {
              ...m.reactions,
              [emoji]: has
                ? current.filter((id) => id !== profile.id)
                : [...current, profile.id],
            },
          };
        }),
      }));
    },
    [profile.id, updateCommunity]
  );

  const handleDeleteMessage = useCallback(
    (messageId: string) => {
      updateCommunity((prev) => ({
        ...prev,
        messages: prev.messages.filter((m) => m.id !== messageId),
      }));
    },
    [updateCommunity]
  );

  const handleAddReview = useCallback(
    (payload: {
      target: string;
      rating: 1 | 2 | 3 | 4 | 5;
      title: string;
      comment: string;
      tags: string[];
    }) => {
      updateCommunity((prev) => ({
        ...prev,
        reviews: [
          {
            id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            ...payload,
            authorId: profile.id,
            authorName: profile.name,
            authorCohort: profile.cohort,
            helpfulIds: [],
            createdAt: new Date().toISOString(),
          },
          ...prev.reviews,
        ],
      }));
      trackEvent(
        'review_submit',
        `Đánh giá ${payload.rating}★ cho "${payload.target}"`,
        { rating: payload.rating }
      );
    },
    [profile, updateCommunity, trackEvent]
  );

  const handleToggleReviewHelpful = useCallback(
    (reviewId: string) => {
      updateCommunity((prev) => ({
        ...prev,
        reviews: prev.reviews.map((r) => {
          if (r.id !== reviewId) return r;
          const has = r.helpfulIds.includes(profile.id);
          return {
            ...r,
            helpfulIds: has
              ? r.helpfulIds.filter((id) => id !== profile.id)
              : [...r.helpfulIds, profile.id],
          };
        }),
      }));
    },
    [profile.id, updateCommunity]
  );

  const handleDeleteReview = useCallback(
    (reviewId: string) => {
      updateCommunity((prev) => ({
        ...prev,
        reviews: prev.reviews.filter((r) => r.id !== reviewId),
      }));
    },
    [updateCommunity]
  );

  const handleUpdateReportStatus = useCallback(
    (reportId: string, status: 'pending' | 'reviewed' | 'resolved') => {
      updateCommunity((prev) => ({
        ...prev,
        reports: prev.reports.map((r) =>
          r.id === reportId ? { ...r, status } : r
        ),
      }));
    },
    [updateCommunity]
  );

  const handleDeleteReport = useCallback(
    (reportId: string) => {
      updateCommunity((prev) => ({
        ...prev,
        reports: prev.reports.filter((r) => r.id !== reportId),
      }));
    },
    [updateCommunity]
  );

  const handleOpenChapterPractice = (
    chapter: ChapterId,
    mode: 'all' | 'mistakes' = 'all'
  ) => {
    setPracticeChapter(mode === 'mistakes' ? 'all' : chapter);
    setPracticeMode(mode);
    setPracticeKey((k) => k + 1);
    handleSelectTab('practice');
  };

  const handleStartQuickExam = () => {
    handleSelectTab('exam');
    setAutoStartExamSignal((s) => s + 1);
  };

  const handleStartChallengeExam = () => {
    handleSelectTab('exam');
    setChallengeStartSignal((s) => s + 1);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 transition-colors dark:bg-stone-950 dark:text-stone-100">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        mistakeCount={progress.mistakeIds.length}
        totalQuestions={allQuestions.length}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        examInProgress={examInProgress}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            questions={allQuestions}
            progress={progress}
            history={history}
            community={community}
            rewards={rewards}
            flashcardTotal={FLASHCARDS.length}
            onStartQuickExam={handleStartQuickExam}
            onOpenChapterPractice={handleOpenChapterPractice}
            onNavigate={handleSelectTab}
          />
        )}

        {activeTab === 'exam' && (
          <ExamView
            questions={allQuestions}
            autoStartSignal={autoStartExamSignal}
            challengeStartSignal={challengeStartSignal}
            profile={profile}
            community={community}
            onExamComplete={handleExamComplete}
            onExamStateChange={handleExamStateChange}
            onToggleQuestionHelpful={handleToggleQuestionHelpful}
            onAddQuestionComment={handleAddQuestionComment}
            onToggleCommentUpvote={handleToggleCommentUpvote}
            onSubmitReport={handleSubmitReport}
            onAddReview={handleAddReview}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            key={practiceKey}
            questions={allQuestions}
            progress={progress}
            profile={profile}
            community={community}
            initialChapter={practiceChapter}
            initialFilterMode={practiceMode}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
            onRemoveMistake={handleRemoveMistake}
            onToggleQuestionHelpful={handleToggleQuestionHelpful}
            onAddQuestionComment={handleAddQuestionComment}
            onToggleCommentUpvote={handleToggleCommentUpvote}
            onSubmitReport={handleSubmitReport}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            masteredIds={progress.masteredFlashcardIds}
            onToggleMastered={handleToggleFlashcardMastered}
          />
        )}

        {activeTab === 'bank' && (
          <BankImporterView
            questions={allQuestions}
            onAddQuestions={(newQs) => {
              setCustomQuestions((prev) => [...newQs, ...prev]);
              trackEvent(
                'import_questions',
                `Import ${newQs.length} câu hỏi mới`,
                { count: newQs.length }
              );
            }}
            onDeleteCustomQuestion={(id) =>
              setCustomQuestions((prev) => prev.filter((q) => q.id !== id))
            }
            onClearAllCustom={() => setCustomQuestions([])}
          />
        )}

        {activeTab === 'community' && (
          <CommunityView
            profile={profile}
            rank={rewards.rank}
            community={community}
            questions={allQuestions}
            onUpdateProfile={setProfile}
            onSendMessage={handleSendMessage}
            onToggleReaction={handleToggleReaction}
            onDeleteMessage={handleDeleteMessage}
            onAddReview={handleAddReview}
            onToggleReviewHelpful={handleToggleReviewHelpful}
            onUpdateReportStatus={handleUpdateReportStatus}
            onDeleteReport={handleDeleteReport}
          />
        )}

        {activeTab === 'rewards' && (
          <RewardsView
            profile={profile}
            rewards={rewards}
            onStartChallengeExam={handleStartChallengeExam}
            onGoPractice={() => handleSelectTab('practice')}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            history={history}
            onDeleteAttempt={(id) =>
              setHistory((prev) => prev.filter((item) => item.id !== id))
            }
            onClearHistory={() => setHistory([])}
          />
        )}

        {activeTab === 'admin' && (
          <AdminView
            analytics={analytics}
            questions={allQuestions}
            history={history}
            progress={progress}
            community={community}
            onSetAdminPin={(pin) => {
              setAnalytics((prev) => {
                const next = { ...prev, adminPin: pin };
                saveAnalyticsState(next);
                bcAnalyticsRef.current?.postMessage(next);
                return next;
              });
            }}
            onResetAnalytics={() => {
              const next: AnalyticsState = {
                events: [],
                uniqueSessionIds: [],
                adminPin: analytics.adminPin,
              };
              setAnalytics(next);
              saveAnalyticsState(next);
              bcAnalyticsRef.current?.postMessage(next);
            }}
            onUpdateReportStatus={handleUpdateReportStatus}
            onDeleteReport={handleDeleteReport}
            onDeleteMessage={handleDeleteMessage}
            onDeleteReview={handleDeleteReview}
            onExitAdmin={() => handleSelectTab('dashboard')}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-stone-200/80 py-6 text-center text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400 print:hidden">
        <div className="mx-auto max-w-7xl px-4">
          NEU • Ôn thi Lịch sử Đảng Cộng sản Việt Nam (LLNL1107) — Dữ liệu tiến độ, nhóm chat và thống kê được lưu cục bộ & đồng bộ giữa các tab trình duyệt.
        </div>
      </footer>
    </div>
  );
}

export default App;
