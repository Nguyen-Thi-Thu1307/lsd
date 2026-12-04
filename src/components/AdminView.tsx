import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  KeyRound,
  Lock,
  MessageSquare,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Star,
  Trash2,
  TrendingUp,
  Unlock,
  Users,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '../data/chapters';
import {
  AnalyticsEvent,
  AnalyticsEventType,
  AnalyticsState,
  CommunityState,
  ExamAttempt,
  Question,
  TabId,
  UserProgress,
} from '../types';

interface AdminViewProps {
  analytics: AnalyticsState;
  questions: Question[];
  history: ExamAttempt[];
  progress: UserProgress;
  community: CommunityState;
  onSetAdminPin: (pin: string | null) => void;
  onResetAnalytics: () => void;
  onUpdateReportStatus: (
    reportId: string,
    status: 'pending' | 'reviewed' | 'resolved'
  ) => void;
  onDeleteReport: (reportId: string) => void;
  onDeleteMessage: (messageId: string) => void;
  onDeleteReview: (reviewId: string) => void;
  onExitAdmin: () => void;
}

const TAB_LABELS: Record<TabId, string> = {
  dashboard: 'Tổng quan',
  exam: 'Thi thử 60 câu',
  practice: 'Ôn theo chương',
  flashcards: 'Flashcards & ĐH',
  bank: 'Ngân hàng & Import',
  community: 'Cộng đồng & Chat',
  history: 'Lịch sử thi',
  rewards: 'Phần thưởng & Huy hiệu',
  admin: 'Trang Admin',
};

const EVENT_LABELS: Record<AnalyticsEventType, string> = {
  visit: 'Truy cập mới',
  tab_view: 'Xem mục',
  exam_start: 'Bắt đầu thi',
  exam_complete: 'Nộp bài thi',
  practice_answer: 'Trả lời câu ôn tập',
  flashcard_flip: 'Lật Flashcard',
  import_questions: 'Import câu hỏi',
  chat_message: 'Gửi tin nhắn chat',
  review_submit: 'Gửi đánh giá sao',
  report_submit: 'Báo lỗi câu hỏi',
};

function toLocalDateKey(input: string | Date): string {
  const d = typeof input === 'string' ? new Date(input) : input;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function buildDemoEvents(): AnalyticsEvent[] {
  const now = Date.now();
  const demo: AnalyticsEvent[] = [];
  const sampleActors = [
    'Minh Anh (K65)',
    'Đức Huy (K65)',
    'Phương Thảo (K66)',
    'Hoàng Nam (K65)',
    'Khánh Linh (K66)',
    'Tuấn Kiệt (K64)',
  ];
  const tabs: TabId[] = [
    'dashboard',
    'exam',
    'practice',
    'flashcards',
    'community',
    'bank',
  ];

  // Generate 7 days of realistic traffic
  const dailyVisits = [18, 26, 34, 29, 45, 58, 64];
  const dailyExams = [6, 11, 15, 13, 21, 29, 34];

  for (let dayOffset = 6; dayOffset >= 0; dayOffset--) {
    const dayBase = now - dayOffset * 86400 * 1000;
    const vCount = dailyVisits[6 - dayOffset];
    const eCount = dailyExams[6 - dayOffset];

    for (let i = 0; i < vCount; i++) {
      const ts = new Date(dayBase - i * 600000).toISOString();
      const actor = sampleActors[(i + dayOffset) % sampleActors.length];
      const sess = `demo-sess-${dayOffset}-${i % Math.max(1, Math.floor(vCount * 0.7))}`;
      const device = i % 3 === 0 ? 'mobile' : 'desktop';
      demo.push({
        id: `demo-v-${dayOffset}-${i}`,
        type: 'visit',
        timestamp: ts,
        sessionId: sess,
        actorName: actor,
        device,
        referrer: i % 4 === 0 ? 'facebook.com' : 'Trực tiếp',
        label: 'Truy cập cổng ôn thi NEU',
      });
      demo.push({
        id: `demo-t-${dayOffset}-${i}`,
        type: 'tab_view',
        timestamp: ts,
        sessionId: sess,
        actorName: actor,
        device,
        referrer: 'Nội bộ',
        label: `Mở ${TAB_LABELS[tabs[(i + dayOffset) % tabs.length]]}`,
        meta: { tab: tabs[(i + dayOffset) % tabs.length] },
      });
    }

    for (let j = 0; j < eCount; j++) {
      const ts = new Date(dayBase - j * 900000).toISOString();
      const actor = sampleActors[(j + dayOffset) % sampleActors.length];
      const sess = `demo-sess-${dayOffset}-${j}`;
      const score = Number((6.2 + ((j * 7 + dayOffset) % 36) * 0.1).toFixed(2));
      demo.push({
        id: `demo-es-${dayOffset}-${j}`,
        type: 'exam_start',
        timestamp: ts,
        sessionId: sess,
        actorName: actor,
        device: j % 4 === 0 ? 'mobile' : 'desktop',
        referrer: 'Nội bộ',
        label: 'Bắt đầu Đề chuẩn NEU (60 câu • 50 phút)',
        meta: { questionCount: 60 },
      });
      if (j % 5 !== 4) {
        demo.push({
          id: `demo-ec-${dayOffset}-${j}`,
          type: 'exam_complete',
          timestamp: ts,
          sessionId: sess,
          actorName: actor,
          device: j % 4 === 0 ? 'mobile' : 'desktop',
          referrer: 'Nội bộ',
          label: `Nộp bài thi (${score}/10)`,
          meta: { score10: score, questionCount: 60 },
        });
      }
    }
  }
  return demo.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export const AdminView: React.FC<AdminViewProps> = ({
  analytics,
  questions,
  history,
  progress,
  community,
  onSetAdminPin,
  onResetAnalytics,
  onUpdateReportStatus,
  onDeleteReport,
  onDeleteMessage,
  onDeleteReview,
  onExitAdmin,
}) => {
  const [unlocked, setUnlocked] = useState(() => !analytics.adminPin);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const [subTab, setSubTab] = useState<
    'overview' | 'academic' | 'moderation' | 'logs'
  >('overview');
  const [demoMode, setDemoMode] = useState(false);
  const [logTypeFilter, setLogTypeFilter] = useState<
    AnalyticsEventType | 'all'
  >('all');
  const [newPinDraft, setNewPinDraft] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState('');
  const [hoveredDayKey, setHoveredDayKey] = useState<string | null>(null);

  const activeEvents = useMemo(() => {
    if (!demoMode) return analytics.events;
    return [...analytics.events, ...buildDemoEvents()].sort((a, b) =>
      b.timestamp.localeCompare(a.timestamp)
    );
  }, [analytics.events, demoMode]);

  // Aggregate KPIs
  const metrics = useMemo(() => {
    const visits = activeEvents.filter((e) => e.type === 'visit');
    const uniqueSessions = new Set(activeEvents.map((e) => e.sessionId)).size;
    const examStarts = activeEvents.filter((e) => e.type === 'exam_start').length;
    const examCompletes = activeEvents.filter(
      (e) => e.type === 'exam_complete'
    );
    const practiceEvents = activeEvents.filter(
      (e) => e.type === 'practice_answer'
    );

    const completionRate =
      examStarts > 0
        ? Math.min(100, Math.round((examCompletes.length / examStarts) * 100))
        : history.length > 0
          ? 100
          : 0;

    const avgExamScore =
      examCompletes.length > 0
        ? (
            examCompletes.reduce(
              (acc, e) => acc + (e.meta?.score10 ?? 0),
              0
            ) / examCompletes.length
          ).toFixed(2)
        : history.length > 0
          ? (
              history.reduce((acc, h) => acc + h.score10, 0) / history.length
            ).toFixed(2)
          : '—';

    const desktopCount = visits.filter((v) => v.device === 'desktop').length;
    const mobileCount = visits.filter((v) => v.device === 'mobile').length;

    // Tab breakdown
    const tabCounts: Partial<Record<TabId, number>> = {};
    activeEvents
      .filter((e) => e.type === 'tab_view' && e.meta?.tab)
      .forEach((e) => {
        const t = e.meta!.tab!;
        tabCounts[t] = (tabCounts[t] ?? 0) + 1;
      });

    // Referrer breakdown
    const refCounts: Record<string, number> = {};
    visits.forEach((v) => {
      const r = v.referrer || 'Trực tiếp';
      refCounts[r] = (refCounts[r] ?? 0) + 1;
    });

    // 7-day trend (using local timezone dates so 00:00–06:59 UTC+7 maps to today)
    const days: {
      key: string;
      label: string;
      visits: number;
      exams: number;
      practice: number;
    }[] = [];
    for (let d = 6; d >= 0; d--) {
      const date = new Date(Date.now() - d * 86400 * 1000);
      const key = toLocalDateKey(date);
      const label = `${date.getDate()}/${date.getMonth() + 1}`;
      const dayEvts = activeEvents.filter(
        (e) => toLocalDateKey(e.timestamp) === key
      );
      days.push({
        key,
        label,
        visits: dayEvts.filter((e) => e.type === 'visit').length,
        exams: dayEvts.filter(
          (e) => e.type === 'exam_start' || e.type === 'exam_complete'
        ).length,
        practice: dayEvts.filter((e) => e.type === 'practice_answer').length,
      });
    }

    // Funnel
    const engagedLearners = new Set(
      activeEvents
        .filter((e) =>
          ['exam_start', 'practice_answer', 'flashcard_flip'].includes(e.type)
        )
        .map((e) => e.sessionId)
    ).size;
    const completedExamSessions = new Set(
      examCompletes.map((e) => e.sessionId)
    ).size;
    const communitySessions = new Set(
      activeEvents
        .filter((e) =>
          ['chat_message', 'review_submit', 'report_submit'].includes(e.type)
        )
        .map((e) => e.sessionId)
    ).size;

    return {
      totalVisits: visits.length,
      uniqueSessions,
      examStarts: Math.max(examStarts, history.length),
      examCompletesCount: Math.max(examCompletes.length, history.length),
      completionRate,
      avgExamScore,
      practiceCount: Math.max(practiceEvents.length, progress.answeredIds.length),
      desktopCount,
      mobileCount,
      tabCounts,
      refCounts,
      days,
      funnel: {
        visitors: Math.max(uniqueSessions, visits.length),
        learners: engagedLearners,
        examFinishers: Math.max(completedExamSessions, history.length > 0 ? 1 : 0),
        communityActors: communitySessions,
      },
    };
  }, [activeEvents, history, progress.answeredIds.length]);

  // Academic Breakdown
  const academicStats = useMemo(() => {
    const scoreBuckets = [
      { label: '8.5 – 10 (A/A+)', count: 0, color: 'bg-emerald-600' },
      { label: '7.0 – 8.4 (B/B+)', count: 0, color: 'bg-blue-600' },
      { label: '5.5 – 6.9 (C)', count: 0, color: 'bg-amber-500' },
      { label: '< 5.5 (Cần ôn thêm)', count: 0, color: 'bg-red-600' },
    ];
    history.forEach((h) => {
      if (h.score10 >= 8.5) scoreBuckets[0].count++;
      else if (h.score10 >= 7.0) scoreBuckets[1].count++;
      else if (h.score10 >= 5.5) scoreBuckets[2].count++;
      else scoreBuckets[3].count++;
    });

    const wrongCounts: Record<string, { text: string; count: number; chapter: string }> = {};
    history.forEach((attempt) => {
      attempt.questions.forEach((q) => {
        if (q.selectedIndex !== null && q.selectedIndex !== q.correctIndex) {
          if (!wrongCounts[q.questionId]) {
            wrongCounts[q.questionId] = {
              text: q.question,
              count: 0,
              chapter: CHAPTER_MAP[q.chapter]?.shortTitle || q.chapter,
            };
          }
          wrongCounts[q.questionId].count++;
        }
      });
    });
    const topWrong = Object.entries(wrongCounts)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 6);

    return { scoreBuckets, topWrong };
  }, [history]);

  const filteredLogs = useMemo(() => {
    if (logTypeFilter === 'all') return activeEvents.slice(0, 80);
    return activeEvents
      .filter((e) => e.type === logTypeFilter)
      .slice(0, 80);
  }, [activeEvents, logTypeFilter]);

  const avgRating =
    community.reviews.length > 0
      ? (
          community.reviews.reduce((sum, r) => sum + r.rating, 0) /
          community.reviews.length
        ).toFixed(1)
      : '—';

  const pendingReports = community.reports.filter(
    (r) => r.status === 'pending'
  ).length;

  const handleExportReport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: demoMode ? 'real+demo' : 'real',
      summary: {
        totalQuestions: questions.length,
        customQuestions: questions.filter((q) => q.isCustom).length,
        totalVisits: metrics.totalVisits,
        uniqueSessions: metrics.uniqueSessions,
        examStarts: metrics.examStarts,
        examCompletes: metrics.examCompletesCount,
        avgExamScore: metrics.avgExamScore,
        reviewsCount: community.reviews.length,
        avgStarRating: avgRating,
        chatMessagesCount: community.messages.length,
        pendingReports,
      },
      dailyTrend: metrics.days,
      recentEvents: activeEvents.slice(0, 200),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neu-lsd-admin-report-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // PIN Lock Gate
  if (!unlocked && analytics.adminPin) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-stone-200 bg-white p-8 text-center shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300">
          <Lock className="h-7 w-7" />
        </div>
        <h2 className="font-serif-heading mt-4 text-xl font-bold text-stone-900 dark:text-white">
          Trang Quản Trị (Admin)
        </h2>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          Vui lòng nhập mã PIN quản trị viên để xem thống kê và kiểm duyệt nội dung.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pinInput === analytics.adminPin) {
              setUnlocked(true);
              setPinError('');
            } else {
              setPinError('Mã PIN không chính xác.');
            }
          }}
          className="mt-5 space-y-3"
        >
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Nhập mã PIN..."
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-center text-sm font-bold tracking-widest dark:border-stone-700 dark:bg-stone-800"
          />
          {pinError && (
            <p className="text-xs font-semibold text-red-600">{pinError}</p>
          )}
          <button
            type="submit"
            className="w-full rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800"
          >
            Mở khóa Admin
          </button>
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại trang Sinh viên</span>
          </button>
        </form>
      </div>
    );
  }

  const maxChartVal = Math.max(
    1,
    ...metrics.days.flatMap((d) => [d.visits, d.exams])
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800 dark:bg-red-950/70 dark:text-red-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Analytics
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                demoMode
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              }`}
            >
              {demoMode
                ? 'Đang bật dữ liệu mô phỏng (Preview)'
                : 'Dữ liệu thực tế (localStorage + đa tab)'}
            </span>
          </div>
          <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
            Bảng điều khiển & Thống kê tiếp cận người dùng
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Theo dõi lượt truy cập, số lượt làm đề 60 câu, tỉ lệ hoàn thành và kiểm duyệt. Lưu ý: web chạy tĩnh trên GitHub Pages nên số liệu ghi nhận trên trình duyệt hiện tại (đồng bộ đa tab); để gom số liệu từ nhiều máy/điện thoại khác nhau cần gắn thêm backend hoặc Google Analytics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Trang Sinh viên</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const adminUrl = `${window.location.origin}${window.location.pathname}#/admin`;
              navigator.clipboard?.writeText(adminUrl);
              setCopiedUrl(true);
              setTimeout(() => setCopiedUrl(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copiedUrl ? 'Đã chép link Admin!' : 'Chép link #/admin'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDemoMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
              demoMode
                ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{demoMode ? 'Tắt dữ liệu mẫu' : 'Xem thử dữ liệu mẫu'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Xuất báo cáo JSON</span>
          </button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['overview', 'Tổng quan & Tiếp cận', TrendingUp],
            ['academic', 'Học thuật & Câu hỏi', BarChart3],
            [
              'moderation',
              `Kiểm duyệt (${pendingReports} chờ)`,
              AlertTriangle,
            ],
            ['logs', `Nhật ký & Bảo mật (${activeEvents.length})`, Activity],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              subTab === id
                ? 'bg-red-700 text-white shadow-xs'
                : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* ==================== TAB 1: OVERVIEW & REACH ==================== */}
      {subTab === 'overview' && (
        <div className="space-y-6">
          {/* 4 Big KPIs */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Lượt truy cập</span>
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-stone-900 dark:text-white">
                {metrics.totalVisits}
              </div>
              <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                {metrics.uniqueSessions} phiên học duy nhất
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Lượt làm đề thi</span>
                <Award className="h-4 w-4 text-red-600" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-stone-900 dark:text-white">
                {metrics.examCompletesCount}
                <span className="ml-1 text-sm font-normal text-stone-400">
                  / {metrics.examStarts} mở đề
                </span>
              </div>
              <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                Hoàn thành {metrics.completionRate}% • ĐTB: {metrics.avgExamScore}/10
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Lượt ôn câu hỏi</span>
                <BookOpen className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-stone-900 dark:text-white">
                {metrics.practiceCount}
              </div>
              <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                Ngân hàng hiện có {questions.length} câu
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Tương tác & Đánh giá</span>
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-stone-900 dark:text-white">
                {avgRating}★
                <span className="ml-1 text-sm font-normal text-stone-400">
                  ({community.reviews.length})
                </span>
              </div>
              <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                {community.messages.length} chat • {pendingReports} lỗi chờ duyệt
              </div>
            </div>
          </div>

          {/* 7-day Traffic Chart + Engagement Funnel */}
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-stone-900 dark:text-white">
                    Xu hướng 7 ngày gần nhất
                  </h3>
                  <p className="text-xs text-stone-500">
                    So sánh lượt truy cập và lượt tương tác làm bài thi mỗi ngày
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-blue-600" />
                    Truy cập
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-red-600" />
                    Lượt thi
                  </span>
                </div>
              </div>

              <div className="mt-8 flex h-56 items-end justify-between gap-1.5 border-b border-stone-100 pb-2 dark:border-stone-800 sm:gap-2">
                {metrics.days.map((d, idx) => {
                  const vHeight = Math.round((d.visits / maxChartVal) * 100);
                  const eHeight = Math.round((d.exams / maxChartVal) * 100);
                  const isHovered = hoveredDayKey === d.key;
                  const tooltipAlign =
                    idx === 0
                      ? 'left-0'
                      : idx === metrics.days.length - 1
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2';

                  return (
                    <div
                      key={d.key}
                      onMouseEnter={() => setHoveredDayKey(d.key)}
                      onMouseLeave={() => setHoveredDayKey(null)}
                      onClick={() =>
                        setHoveredDayKey((cur) => (cur === d.key ? null : d.key))
                      }
                      className={`relative flex flex-1 cursor-pointer flex-col items-center gap-2 rounded-xl px-1 py-1.5 transition-colors ${
                        isHovered
                          ? 'bg-stone-100/90 dark:bg-stone-800/70'
                          : 'hover:bg-stone-50 dark:hover:bg-stone-800/40'
                      }`}
                    >
                      {isHovered && (
                        <div
                          role="tooltip"
                          className={`pointer-events-none absolute -top-20 z-20 w-36 rounded-xl border border-stone-200 bg-stone-900 p-2.5 text-[11px] text-white shadow-lg dark:border-stone-700 dark:bg-stone-950 ${tooltipAlign}`}
                        >
                          <div className="mb-1 border-b border-white/15 pb-1 font-bold text-amber-300">
                            Ngày {d.label}
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-stone-200">
                              <span className="h-2 w-2 rounded-full bg-blue-400" />
                              Truy cập
                            </span>
                            <strong className="font-bold text-white">
                              {d.visits}
                            </strong>
                          </div>
                          <div className="mt-0.5 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-stone-200">
                              <span className="h-2 w-2 rounded-full bg-red-400" />
                              Lượt thi
                            </span>
                            <strong className="font-bold text-white">
                              {d.exams}
                            </strong>
                          </div>
                          <div className="mt-0.5 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-stone-200">
                              <span className="h-2 w-2 rounded-full bg-emerald-400" />
                              Câu ôn tập
                            </span>
                            <strong className="font-bold text-white">
                              {d.practice}
                            </strong>
                          </div>
                        </div>
                      )}

                      <div className="flex h-40 w-full items-end justify-center gap-1.5">
                        <div
                          style={{ height: `${Math.max(4, vHeight)}%` }}
                          className={`w-3.5 rounded-t-md transition-all sm:w-5 ${
                            isHovered
                              ? 'bg-blue-500 ring-2 ring-blue-300/60'
                              : 'bg-blue-600'
                          }`}
                        />
                        <div
                          style={{ height: `${Math.max(4, eHeight)}%` }}
                          className={`w-3.5 rounded-t-md transition-all sm:w-5 ${
                            isHovered
                              ? 'bg-red-500 ring-2 ring-red-300/60'
                              : 'bg-red-600'
                          }`}
                        />
                      </div>
                      <div className="text-center">
                        <div className="text-[11px] font-bold text-stone-700 dark:text-stone-300">
                          {d.label}
                        </div>
                        <div className="text-[10px] text-stone-400">
                          {d.visits}/{d.exams}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Engagement Funnel */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Phễu tiếp cận & chuyển đổi
              </h3>
              <p className="text-xs text-stone-500">
                Mức độ giữ chân người dùng từ lúc truy cập đến khi tham gia cộng đồng
              </p>

              <div className="mt-5 space-y-3.5">
                {[
                  {
                    label: '1. Truy cập website',
                    val: metrics.funnel.visitors,
                    color: 'bg-blue-600',
                  },
                  {
                    label: '2. Bắt đầu học / thi thử',
                    val: metrics.funnel.learners,
                    color: 'bg-amber-500',
                  },
                  {
                    label: '3. Hoàn thành bài thi thử',
                    val: metrics.funnel.examFinishers,
                    color: 'bg-emerald-600',
                  },
                  {
                    label: '4. Chat / Đánh giá / Feedback',
                    val: metrics.funnel.communityActors,
                    color: 'bg-red-600',
                  },
                ].map((step) => {
                  const base = Math.max(1, metrics.funnel.visitors);
                  const pct = Math.min(100, Math.round((step.val / base) * 100));
                  return (
                    <div key={step.label}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-700 dark:text-stone-300">
                          {step.label}
                        </span>
                        <span className="font-bold text-stone-900 dark:text-white">
                          {step.val} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                        <div
                          className={`h-full rounded-full ${step.color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Feature Popularity + Device & Referrer */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Lượt xem theo tính năng
              </h3>
              <div className="mt-4 space-y-2.5">
                {(Object.keys(TAB_LABELS) as TabId[])
                  .filter((t) => t !== 'admin')
                  .map((tabId) => {
                    const count = metrics.tabCounts[tabId] ?? 0;
                    const maxTab = Math.max(
                      1,
                      ...Object.values(metrics.tabCounts).map((v) => v ?? 0)
                    );
                    const pct = Math.round((count / maxTab) * 100);
                    return (
                      <div key={tabId} className="flex items-center gap-3 text-xs">
                        <span className="w-36 truncate font-medium text-stone-700 dark:text-stone-300">
                          {TAB_LABELS[tabId]}
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                          <div
                            className="h-full rounded-full bg-red-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-10 text-right font-bold text-stone-900 dark:text-white">
                          {count}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                  Thiết bị truy cập
                </h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 text-stone-600 dark:text-stone-300">
                      <Monitor className="h-4 w-4 text-blue-600" />
                      Máy tính (Desktop)
                    </span>
                    <strong className="text-stone-900 dark:text-white">
                      {metrics.desktopCount}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 text-stone-600 dark:text-stone-300">
                      <Smartphone className="h-4 w-4 text-emerald-600" />
                      Điện thoại (Mobile)
                    </span>
                    <strong className="text-stone-900 dark:text-white">
                      {metrics.mobileCount}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                  Nguồn truy cập
                </h3>
                <div className="mt-4 space-y-2.5 text-xs">
                  {Object.entries(metrics.refCounts).length === 0 ? (
                    <span className="text-stone-400">Chưa có dữ liệu nguồn.</span>
                  ) : (
                    Object.entries(metrics.refCounts).map(([src, cnt]) => (
                      <div
                        key={src}
                        className="flex items-center justify-between"
                      >
                        <span className="truncate text-stone-600 dark:text-stone-300">
                          {src}
                        </span>
                        <strong className="text-stone-900 dark:text-white">
                          {cnt}
                        </strong>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: ACADEMIC INSIGHTS ==================== */}
      {subTab === 'academic' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Chapter Performance */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Phân tích ngân hàng & độ chính xác theo Chương
              </h3>
              <div className="mt-4 space-y-3">
                {CHAPTERS.map((ch) => {
                  const chapQs = questions.filter((q) => q.chapter === ch.id);
                  const answered = chapQs.filter((q) =>
                    progress.answeredIds.includes(q.id)
                  ).length;
                  const correct = chapQs.filter((q) =>
                    progress.correctIds.includes(q.id)
                  ).length;
                  const acc =
                    answered > 0 ? Math.round((correct / answered) * 100) : 0;
                  const repCount = community.reports.filter(
                    (r) => r.chapter === ch.id
                  ).length;

                  return (
                    <div
                      key={ch.id}
                      className="rounded-xl bg-stone-50 p-3.5 dark:bg-stone-800/60"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <strong className="text-stone-900 dark:text-white">
                          {ch.shortTitle} ({ch.period})
                        </strong>
                        <span className="text-stone-500">
                          {chapQs.length} câu • {repCount} feedback
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-stone-600 dark:text-stone-300">
                        <span>
                          Đã luyện: {answered}/{chapQs.length}
                        </span>
                        <span>Độ chính xác: {acc}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Score Distribution */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Phân bố điểm thi thử ({history.length} bài thi)
              </h3>
              <div className="mt-4 space-y-3">
                {academicStats.scoreBuckets.map((b) => {
                  const pct =
                    history.length > 0
                      ? Math.round((b.count / history.length) * 100)
                      : 0;
                  return (
                    <div key={b.label}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-medium text-stone-700 dark:text-stone-300">
                          {b.label}
                        </span>
                        <span className="font-bold">
                          {b.count} bài ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                        <div
                          className={`h-full rounded-full ${b.color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Top Most Missed Questions */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <h3 className="text-base font-bold text-stone-900 dark:text-white">
              Câu hỏi bị trả lời sai nhiều nhất trong các lần thi thử
            </h3>
            {academicStats.topWrong.length === 0 ? (
              <p className="mt-3 text-xs text-stone-500">
                Chưa có dữ liệu câu sai từ các lượt thi thử.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-stone-100 dark:divide-stone-800">
                {academicStats.topWrong.map(([id, info]) => (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-4 py-3 text-xs"
                  >
                    <div>
                      <span className="rounded bg-stone-100 px-2 py-0.5 font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                        {info.chapter}
                      </span>
                      <p className="mt-1 font-semibold text-stone-900 dark:text-white">
                        {info.text}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-red-100 px-2.5 py-1 font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                      Sai {info.count} lần
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: MODERATION ==================== */}
      {subTab === 'moderation' && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Reports Queue */}
          <div className="space-y-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <h3 className="text-base font-bold text-stone-900 dark:text-white">
              Xử lý Feedback câu hỏi ({community.reports.length})
            </h3>
            {community.reports.length === 0 ? (
              <p className="text-xs text-stone-500">Không có báo lỗi nào.</p>
            ) : (
              <div className="space-y-3">
                {community.reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="rounded-xl border border-stone-200 p-3.5 text-xs dark:border-stone-800"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-red-700 dark:text-red-400">
                        {rep.authorName} • {CHAPTER_MAP[rep.chapter]?.shortTitle}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <select
                          value={rep.status}
                          onChange={(e) =>
                            onUpdateReportStatus(
                              rep.id,
                              e.target.value as
                                | 'pending'
                                | 'reviewed'
                                | 'resolved'
                            )
                          }
                          className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-semibold dark:border-stone-700 dark:bg-stone-800"
                        >
                          <option value="pending">Chờ xử lý</option>
                          <option value="reviewed">Đã tiếp nhận</option>
                          <option value="resolved">Đã xử lý</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => onDeleteReport(rep.id)}
                          className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-1.5 font-semibold text-stone-900 dark:text-white">
                      {rep.questionText}
                    </p>
                    <p className="mt-1 text-stone-600 dark:text-stone-300">
                      {rep.details}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Chat & Reviews Moderation */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="flex items-center gap-2 text-base font-bold text-stone-900 dark:text-white">
                <MessageSquare className="h-4 w-4 text-red-700" />
                <span>Tin nhắn chat gần đây ({community.messages.length})</span>
              </h3>
              <div className="mt-3 max-h-60 divide-y divide-stone-100 overflow-y-auto dark:divide-stone-800">
                {community.messages.slice(-10).reverse().map((m) => (
                  <div
                    key={m.id}
                    className="flex items-start justify-between gap-2 py-2.5 text-xs"
                  >
                    <div>
                      <strong>{m.authorName}</strong>{' '}
                      <span className="text-stone-400">#{m.channel}</span>
                      <p className="mt-0.5 text-stone-700 dark:text-stone-300">
                        {m.content}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteMessage(m.id)}
                      title="Xóa tin nhắn"
                      className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="flex items-center gap-2 text-base font-bold text-stone-900 dark:text-white">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                <span>Quản lý Đánh giá sao ({community.reviews.length})</span>
              </h3>
              <div className="mt-3 max-h-60 divide-y divide-stone-100 overflow-y-auto dark:divide-stone-800">
                {community.reviews.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-start justify-between gap-2 py-2.5 text-xs"
                  >
                    <div>
                      <strong>{r.authorName}</strong> • {r.rating}★ —{' '}
                      <span className="font-semibold">{r.title}</span>
                      <p className="mt-0.5 text-stone-600 dark:text-stone-400">
                        {r.comment}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteReview(r.id)}
                      title="Xóa đánh giá"
                      className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: LOGS & SECURITY ==================== */}
      {subTab === 'logs' && (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          {/* Activity Log */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Nhật ký hoạt động chi tiết
              </h3>
              <select
                value={logTypeFilter}
                onChange={(e) =>
                  setLogTypeFilter(e.target.value as AnalyticsEventType | 'all')
                }
                className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-800"
              >
                <option value="all">Tất cả sự kiện</option>
                {Object.entries(EVENT_LABELS).map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 max-h-96 divide-y divide-stone-100 overflow-y-auto dark:divide-stone-800">
              {filteredLogs.length === 0 ? (
                <p className="py-8 text-center text-xs text-stone-400">
                  Chưa có sự kiện nào được ghi nhận.
                </p>
              ) : (
                filteredLogs.map((evt) => (
                  <div
                    key={evt.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-stone-100 px-2 py-0.5 text-[10px] font-bold text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                          {EVENT_LABELS[evt.type]}
                        </span>
                        <span className="font-bold text-stone-900 dark:text-white">
                          {evt.actorName}
                        </span>
                        <span className="text-stone-400">
                          ({evt.device})
                        </span>
                      </div>
                      <p className="text-stone-600 dark:text-stone-300">
                        {evt.label}
                      </p>
                    </div>
                    <span className="text-[11px] text-stone-400">
                      {new Date(evt.timestamp).toLocaleString('vi-VN')}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Security & Data Controls */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="flex items-center gap-2 text-sm font-bold text-stone-900 dark:text-white">
                <KeyRound className="h-4 w-4 text-red-700" />
                <span>Khóa mã PIN trang Admin</span>
              </h3>
              <p className="mt-1 text-xs text-stone-500">
                {analytics.adminPin
                  ? 'Đang bật khóa PIN. Lần mở trang tiếp theo sẽ yêu cầu nhập PIN.'
                  : 'Hiện đang mở trực tiếp không cần PIN.'}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newPinDraft.trim()) return;
                  onSetAdminPin(newPinDraft.trim());
                  setNewPinDraft('');
                  setPinSavedMsg('Đã lưu mã PIN mới!');
                  setTimeout(() => setPinSavedMsg(''), 2000);
                }}
                className="mt-3 space-y-2.5"
              >
                <input
                  type="password"
                  value={newPinDraft}
                  onChange={(e) => setNewPinDraft(e.target.value)}
                  placeholder="Nhập mã PIN mới (VD: 1234)..."
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-800"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-red-700 py-2 text-xs font-bold text-white hover:bg-red-800"
                  >
                    Đặt / Đổi PIN
                  </button>
                  {analytics.adminPin && (
                    <button
                      type="button"
                      onClick={() => {
                        onSetAdminPin(null);
                        setPinSavedMsg('Đã gỡ mã PIN.');
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 dark:border-stone-700 dark:text-stone-300"
                    >
                      <Unlock className="h-3.5 w-3.5" />
                      Gỡ PIN
                    </button>
                  )}
                </div>
                {pinSavedMsg && (
                  <p className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {pinSavedMsg}
                  </p>
                )}
              </form>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                Quản lý dữ liệu thống kê
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-500">
                Hiện bộ đếm ghi nhận mọi thao tác thực tế trên trình duyệt (đồng bộ đa tab qua BroadcastChannel). Khi triển khai cho nhiều người dùng Internet, có thể gắn thêm API backend / Supabase.
              </p>
              <button
                type="button"
                onClick={onResetAnalytics}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-red-50 py-2 text-xs font-bold text-red-700 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Đặt lại nhật ký thống kê</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
