import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  CornerUpLeft,
  Edit3,
  Hash,
  MessageSquare,
  Paperclip,
  Send,
  Star,
  ThumbsUp,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { AVATAR_COLORS } from '../data/communitySeed';
import { CHAPTER_MAP } from '../data/chapters';
import {
  ChatChannelId,
  CommunityState,
  FeedbackReason,
  Question,
  StudentProfile,
} from '../types';
import { StarRating } from './StarRating';
import { RankTier } from '../utils/rewards';

interface CommunityViewProps {
  profile: StudentProfile;
  rank: RankTier;
  community: CommunityState;
  questions: Question[];
  onUpdateProfile: (profile: StudentProfile) => void;
  onSendMessage: (payload: {
    channel: ChatChannelId;
    content: string;
    attachedQuestionId?: string;
    replyTo?: { id: string; authorName: string; preview: string };
  }) => void;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onDeleteMessage: (messageId: string) => void;
  onAddReview: (payload: {
    target: string;
    rating: 1 | 2 | 3 | 4 | 5;
    title: string;
    comment: string;
    tags: string[];
  }) => void;
  onToggleReviewHelpful: (reviewId: string) => void;
  onUpdateReportStatus: (
    reportId: string,
    status: 'pending' | 'reviewed' | 'resolved'
  ) => void;
  onDeleteReport: (reportId: string) => void;
}

const CHANNELS: { id: ChatChannelId; name: string; desc: string }[] = [
  {
    id: 'chung-on-thi',
    name: 'chung-on-thi',
    desc: 'Kinh nghiệm thi máy 60 câu / 50p & hỏi đáp chung',
  },
  {
    id: 'chuong-1',
    name: 'chuong-1-1930-1945',
    desc: 'Ra đời Đảng, Cương lĩnh 1930 & CMT8/1945',
  },
  {
    id: 'chuong-2',
    name: 'chuong-2-1945-1975',
    desc: 'Kháng chiến chống Pháp & chống Mỹ cứu nước',
  },
  {
    id: 'chuong-3',
    name: 'chuong-3-doi-moi',
    desc: 'Quá độ lên CNXH & các kỳ Đại hội VI–XIV',
  },
  {
    id: 'chia-se-tai-lieu',
    name: 'chia-se-tai-lieu',
    desc: 'Trao đổi đề cương, mẹo nhớ mốc lịch sử',
  },
];

const QUICK_EMOJIS = ['👍', '❤️', '🔥', '💡'] as const;

const REVIEW_TARGETS = [
  'Nền tảng chung',
  'Đề thi thử 60 câu • 50 phút',
  'Bộ đề Chương 1–3 & Đề Leak',
  'Bảng Đại hội I–XIV & Flashcards',
] as const;

const PRESET_REVIEW_TAGS = [
  'Sát đề thi NEU',
  'Giao diện mượt',
  'Flashcard hữu ích',
  'Giải thích dễ hiểu',
  'Cộng đồng hỗ trợ tốt',
];

const REASON_LABELS: Record<FeedbackReason, string> = {
  'wrong-answer': 'Sai đáp án',
  'unclear-question': 'Đề chưa rõ',
  typo: 'Lỗi chính tả',
  'need-explanation': 'Thiếu giải thích',
  other: 'Góp ý khác',
};

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const CommunityView: React.FC<CommunityViewProps> = ({
  profile,
  rank,
  community,
  questions,
  onUpdateProfile,
  onSendMessage,
  onToggleReaction,
  onDeleteMessage,
  onAddReview,
  onToggleReviewHelpful,
  onUpdateReportStatus,
  onDeleteReport,
}) => {
  const [subTab, setSubTab] = useState<'chat' | 'reviews' | 'feedback'>('chat');

  // Profile Editor
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftCohort, setDraftCohort] = useState(profile.cohort);
  const [draftColor, setDraftColor] = useState(profile.avatarColor);

  // Chat state
  const [activeChannel, setActiveChannel] =
    useState<ChatChannelId>('chung-on-thi');
  const [chatText, setChatText] = useState('');
  const [replyTarget, setReplyTarget] = useState<{
    id: string;
    authorName: string;
    preview: string;
  } | null>(null);
  const [attachedQuestionId, setAttachedQuestionId] = useState<string>('');
  const [showAttachPicker, setShowAttachPicker] = useState(false);
  const [attachSearch, setAttachSearch] = useState('');

  // Review state
  const [reviewTargetFilter, setReviewTargetFilter] = useState<string>('all');
  const [newRevTarget, setNewRevTarget] = useState<string>(REVIEW_TARGETS[0]);
  const [newRevRating, setNewRevRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [newRevTitle, setNewRevTitle] = useState('');
  const [newRevComment, setNewRevComment] = useState('');
  const [newRevTags, setNewRevTags] = useState<string[]>(['Sát đề thi NEU']);
  const [reviewSavedNotice, setReviewSavedNotice] = useState(false);

  // Feedback filter
  const [reportFilter, setReportFilter] = useState<
    'all' | 'pending' | 'reviewed' | 'resolved'
  >('all');

  const questionById = useMemo(
    () => new Map(questions.map((q) => [q.id, q])),
    [questions]
  );

  const channelMessages = useMemo(
    () => community.messages.filter((m) => m.channel === activeChannel),
    [community.messages, activeChannel]
  );

  const attachPickerList = useMemo(() => {
    const qLower = attachSearch.trim().toLowerCase();
    return questions
      .filter(
        (q) =>
          !qLower ||
          q.question.toLowerCase().includes(qLower) ||
          q.id.toLowerCase().includes(qLower)
      )
      .slice(0, 20);
  }, [questions, attachSearch]);

  const ratingStats = useMemo(() => {
    const total = community.reviews.length;
    if (total === 0) {
      return { avg: 0, total: 0, counts: [0, 0, 0, 0, 0] };
    }
    const sum = community.reviews.reduce((acc, r) => acc + r.rating, 0);
    const counts = [5, 4, 3, 2, 1].map(
      (star) => community.reviews.filter((r) => r.rating === star).length
    );
    return {
      avg: Number((sum / total).toFixed(1)),
      total,
      counts,
    };
  }, [community.reviews]);

  const filteredReviews = useMemo(() => {
    if (reviewTargetFilter === 'all') return community.reviews;
    return community.reviews.filter((r) => r.target === reviewTargetFilter);
  }, [community.reviews, reviewTargetFilter]);

  const filteredReports = useMemo(() => {
    if (reportFilter === 'all') return community.reports;
    return community.reports.filter((r) => r.status === reportFilter);
  }, [community.reports, reportFilter]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftName.trim()) return;
    onUpdateProfile({
      ...profile,
      name: draftName.trim(),
      cohort: draftCohort.trim() || 'Sinh viên NEU',
      avatarColor: draftColor,
    });
    setEditingProfile(false);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim() && !attachedQuestionId) return;
    onSendMessage({
      channel: activeChannel,
      content: chatText.trim() || 'Mọi người xem giúp mình câu hỏi này với nhé:',
      attachedQuestionId: attachedQuestionId || undefined,
      replyTo: replyTarget || undefined,
    });
    setChatText('');
    setAttachedQuestionId('');
    setReplyTarget(null);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRevTitle.trim() || !newRevComment.trim()) return;
    onAddReview({
      target: newRevTarget,
      rating: newRevRating,
      title: newRevTitle.trim(),
      comment: newRevComment.trim(),
      tags: newRevTags,
    });
    setNewRevTitle('');
    setNewRevComment('');
    setReviewSavedNotice(true);
    setTimeout(() => setReviewSavedNotice(false), 2500);
  };

  const currentChannelMeta = CHANNELS.find((c) => c.id === activeChannel)!;
  const attachedQ = attachedQuestionId
    ? questionById.get(attachedQuestionId)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Header + Student Profile Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
        <div>
          <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
            Cộng đồng ôn thi NEU • Hỏi đáp & Đánh giá
          </h2>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Trao đổi trực tiếp giữa các tab trình duyệt, thảo luận mẹo nhớ, đánh giá sao bộ đề và theo dõi feedback câu hỏi.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 dark:border-stone-700 dark:bg-stone-800/70">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ${profile.avatarColor}`}
          >
            {profile.name.slice(0, 1).toUpperCase()}
          </span>
          <div className="text-left">
            <div className="text-sm font-bold text-stone-900 dark:text-white">
              {profile.name}
            </div>
            <div className="text-[11px] text-stone-500 dark:text-stone-400">
              {profile.cohort}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setDraftName(profile.name);
              setDraftCohort(profile.cohort);
              setDraftColor(profile.avatarColor);
              setEditingProfile(true);
            }}
            title="Đổi tên hiển thị & khóa học"
            className="ml-1 rounded-lg p-1.5 text-stone-500 hover:bg-stone-200 dark:text-stone-300 dark:hover:bg-stone-700"
          >
            <Edit3 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('chat')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            subTab === 'chat'
              ? 'bg-red-700 text-white shadow-xs'
              : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Nhóm chat trao đổi ({community.messages.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('reviews')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            subTab === 'reviews'
              ? 'bg-red-700 text-white shadow-xs'
              : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700'
          }`}
        >
          <Star className="h-4 w-4" />
          <span>
            Đánh giá sao (
            {ratingStats.total > 0
              ? `${ratingStats.avg}★ • ${ratingStats.total}`
              : '0'}
            )
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSubTab('feedback')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            subTab === 'feedback'
              ? 'bg-red-700 text-white shadow-xs'
              : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700'
          }`}
        >
          <AlertTriangle className="h-4 w-4" />
          <span>Trung tâm Feedback ({community.reports.length})</span>
        </button>
      </div>

      {/* ==================== TAB 1: GROUP CHAT ==================== */}
      {subTab === 'chat' && (
        <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
          {/* Channels Sidebar */}
          <aside className="h-fit min-w-0 rounded-2xl border border-stone-200 bg-white p-3.5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-stone-400">
              Kênh thảo luận NEU
            </div>
            <div className="flex flex-wrap gap-1.5 lg:block lg:space-y-1.5">
              {CHANNELS.map((ch) => {
                const count = community.messages.filter(
                  (m) => m.channel === ch.id
                ).length;
                const isActive = activeChannel === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChannel(ch.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold transition-colors lg:w-full lg:px-3 lg:py-2.5 ${
                      isActive
                        ? 'bg-red-700 text-white'
                        : 'bg-stone-50 text-stone-700 hover:bg-stone-100 dark:bg-stone-800/60 dark:text-stone-300 dark:hover:bg-stone-800 lg:bg-transparent lg:dark:bg-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 lg:truncate">
                      <Hash className="h-3.5 w-3.5 shrink-0 opacity-80" />
                      <span className="lg:truncate">{ch.name}</span>
                    </span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-stone-200/70 text-stone-600 dark:bg-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 hidden rounded-xl bg-amber-50/70 p-3 text-[11px] leading-relaxed text-amber-900 dark:bg-amber-950/30 dark:text-amber-200 lg:block">
              <strong>Mẹo:</strong> Mở thêm một tab khác và đổi tên sinh viên để thử chat real-time giữa hai người dùng ngay lập tức!
            </div>
          </aside>

          {/* Main Chat Panel */}
          <div className="flex min-w-0 flex-col rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-stone-800 dark:bg-stone-900">
            {/* Channel Header */}
            <div className="border-b border-stone-100 px-5 py-3.5 dark:border-stone-800">
              <div className="flex items-center gap-2 font-bold text-stone-900 dark:text-white">
                <Hash className="h-4 w-4 text-red-700 dark:text-red-400" />
                <span>{currentChannelMeta.name}</span>
              </div>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                {currentChannelMeta.desc}
              </p>
            </div>

            {/* Messages Feed */}
            <div className="max-h-[480px] space-y-4 overflow-y-auto p-5">
              {channelMessages.length === 0 ? (
                <div className="py-12 text-center text-sm text-stone-400">
                  Chưa có tin nhắn nào trong kênh này. Hãy bắt đầu cuộc trò chuyện!
                </div>
              ) : (
                channelMessages.map((msg) => {
                  const isMine = msg.authorId === profile.id;
                  const attached = msg.attachedQuestionId
                    ? questionById.get(msg.attachedQuestionId)
                    : undefined;

                  return (
                    <div key={msg.id} className="group flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${msg.authorColor}`}
                      >
                        {msg.authorName.slice(0, 1).toUpperCase()}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-stone-900 dark:text-white">
                            {msg.authorName}
                            {isMine && (
                              <>
                                <span className="ml-1.5 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950 dark:text-red-300">
                                  Bạn
                                </span>
                                <span
                                  className={`ml-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${rank.badgeCls}`}
                                >
                                  {rank.title}
                                </span>
                              </>
                            )}
                          </span>
                          <span className="text-xs text-stone-400">
                            {msg.authorCohort}
                          </span>
                          <span className="text-[11px] text-stone-400">
                            •{' '}
                            {new Date(msg.createdAt).toLocaleTimeString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>

                        {msg.replyTo && (
                          <div className="rounded-lg border-l-2 border-red-600 bg-stone-50 px-3 py-1.5 text-xs text-stone-500 dark:bg-stone-800/60 dark:text-stone-400">
                            Trả lời <strong>{msg.replyTo.authorName}</strong>:{' '}
                            {msg.replyTo.preview}
                          </div>
                        )}

                        <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                          {msg.content}
                        </p>

                        {/* Attached Question Card */}
                        {attached && (
                          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs dark:border-amber-900/50 dark:bg-amber-950/20">
                            <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                              <BookOpen className="h-3.5 w-3.5" />
                              <span>
                                Câu hỏi đính kèm (
                                {CHAPTER_MAP[attached.chapter]?.shortTitle})
                              </span>
                            </div>
                            <div className="font-semibold text-stone-900 dark:text-white">
                              {attached.question}
                            </div>
                            <div className="mt-1 text-emerald-700 dark:text-emerald-400">
                              Đáp án: <strong>{LETTERS[attached.correctIndex]}.</strong>{' '}
                              {attached.options[attached.correctIndex]}
                            </div>
                          </div>
                        )}

                        {/* Reactions + Reply Actions */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {QUICK_EMOJIS.map((emoji) => {
                            const users = msg.reactions[emoji] ?? [];
                            const reacted = users.includes(profile.id);
                            return (
                              <button
                                key={emoji}
                                type="button"
                                onClick={() => onToggleReaction(msg.id, emoji)}
                                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs transition-colors ${
                                  reacted
                                    ? 'border-red-300 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300'
                                    : users.length > 0
                                      ? 'border-stone-200 bg-stone-50 text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300'
                                      : 'border-transparent text-stone-400 opacity-70 hover:bg-stone-100 hover:opacity-100 dark:hover:bg-stone-800'
                                }`}
                              >
                                <span>{emoji}</span>
                                {users.length > 0 && (
                                  <span className="font-semibold">
                                    {users.length}
                                  </span>
                                )}
                              </button>
                            );
                          })}

                          <button
                            type="button"
                            onClick={() =>
                              setReplyTarget({
                                id: msg.id,
                                authorName: msg.authorName,
                                preview: msg.content.slice(0, 60),
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800"
                          >
                            <CornerUpLeft className="h-3 w-3" />
                            <span>Trả lời</span>
                          </button>

                          {isMine && (
                            <button
                              type="button"
                              onClick={() => onDeleteMessage(msg.id)}
                              title="Xóa tin nhắn"
                              className="inline-flex items-center rounded-full p-1 text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleChatSubmit}
              className="space-y-2 border-t border-stone-100 p-4 dark:border-stone-800"
            >
              {replyTarget && (
                <div className="flex items-center justify-between rounded-lg bg-stone-100 px-3 py-1.5 text-xs text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                  <span>
                    Đang trả lời <strong>{replyTarget.authorName}</strong>:{' '}
                    {replyTarget.preview}
                  </span>
                  <button
                    type="button"
                    onClick={() => setReplyTarget(null)}
                    className="text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {attachedQ && (
                <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-1.5 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  <span className="truncate">
                    Đính kèm câu hỏi: <strong>{attachedQ.question}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setAttachedQuestionId('')}
                    className="ml-2 text-amber-700 hover:text-amber-900"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAttachPicker(true)}
                  title="Đính kèm một câu hỏi từ ngân hàng đề"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                >
                  <Paperclip className="h-4 w-4" />
                </button>

                <input
                  type="text"
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  placeholder={`Nhắn vào #${currentChannelMeta.name}...`}
                  className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-white"
                />

                <button
                  type="submit"
                  disabled={!chatText.trim() && !attachedQuestionId}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-red-700 px-4 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Gửi</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: STAR RATINGS & REVIEWS ==================== */}
      {subTab === 'reviews' && (
        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          {/* Left: Summary + Write Review */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-stone-900 dark:text-white">
                    {ratingStats.total > 0 ? ratingStats.avg : '—'}
                  </div>
                  <div className="mt-1">
                    <StarRating value={ratingStats.avg} size="sm" />
                  </div>
                  <div className="mt-1 text-xs text-stone-500">
                    {ratingStats.total} lượt đánh giá
                  </div>
                </div>

                <div className="flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((star, idx) => {
                    const cnt = ratingStats.counts[idx];
                    const pct =
                      ratingStats.total > 0
                        ? Math.round((cnt / ratingStats.total) * 100)
                        : 0;
                    return (
                      <div key={star} className="flex items-center gap-2 text-xs">
                        <span className="w-7 font-semibold text-stone-600 dark:text-stone-300">
                          {star}★
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                          <div
                            className="h-full rounded-full bg-amber-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-7 text-right text-stone-400">
                          {cnt}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Write a Review Form */}
            <form
              onSubmit={handleReviewSubmit}
              className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900"
            >
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Gửi đánh giá của bạn
              </h3>

              <div>
                <label className="text-xs font-semibold text-stone-500">
                  Mục đánh giá
                </label>
                <select
                  value={newRevTarget}
                  onChange={(e) => setNewRevTarget(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
                >
                  {REVIEW_TARGETS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-500">
                  Số sao hài lòng
                </label>
                <div className="mt-1.5">
                  <StarRating
                    value={newRevRating}
                    interactive
                    size="lg"
                    onChange={setNewRevRating}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-500">
                  Tiêu đề ngắn *
                </label>
                <input
                  type="text"
                  required
                  value={newRevTitle}
                  onChange={(e) => setNewRevTitle(e.target.value)}
                  placeholder="VD: Ôn thi cuối kỳ rất hiệu quả!"
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-500">
                  Nhận xét chi tiết *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newRevComment}
                  onChange={(e) => setNewRevComment(e.target.value)}
                  placeholder="Chia sẻ trải nghiệm luyện đề, độ sát đề NEU hoặc góp ý cải thiện..."
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-500">
                  Thẻ nổi bật
                </label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {PRESET_REVIEW_TAGS.map((tag) => {
                    const selected = newRevTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setNewRevTags((prev) =>
                            selected
                              ? prev.filter((t) => t !== tag)
                              : [...prev, tag]
                          )
                        }
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                          selected
                            ? 'bg-red-700 text-white'
                            : 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800"
              >
                Đăng đánh giá
              </button>

              {reviewSavedNotice && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Đã đăng đánh giá của bạn!</span>
                </div>
              )}
            </form>
          </div>

          {/* Right: Reviews Feed */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(['all', ...REVIEW_TARGETS] as const).map((tgt) => (
                <button
                  key={tgt}
                  type="button"
                  onClick={() => setReviewTargetFilter(tgt)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    reviewTargetFilter === tgt
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700'
                  }`}
                >
                  {tgt === 'all' ? 'Tất cả đánh giá' : tgt}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredReviews.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center dark:border-stone-700 dark:bg-stone-900">
                  <Star className="mx-auto h-8 w-8 text-stone-300 dark:text-stone-600" />
                  <p className="mt-2 text-sm font-bold text-stone-800 dark:text-stone-200">
                    Chưa có đánh giá nào
                  </p>
                  <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                    Đánh giá từ người dùng thực tế sẽ cập nhật tại đây. Hãy gửi đánh giá đầu tiên của bạn ở khung bên cạnh!
                  </p>
                </div>
              ) : (
                filteredReviews.map((rev) => {
                const isHelpful = rev.helpfulIds.includes(profile.id);
                return (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <StarRating value={rev.rating} size="sm" />
                          <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                            {rev.target}
                          </span>
                        </div>
                        <h4 className="mt-2 font-bold text-stone-900 dark:text-white">
                          {rev.title}
                        </h4>
                      </div>
                      <span className="text-xs text-stone-400">
                        {new Date(rev.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {rev.comment}
                    </p>

                    {rev.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {rev.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs dark:border-stone-800">
                      <span className="text-stone-500 dark:text-stone-400">
                        <strong className="text-stone-800 dark:text-stone-200">
                          {rev.authorName}
                        </strong>{' '}
                        • {rev.authorCohort}
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleReviewHelpful(rev.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                          isHelpful
                            ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                            : 'text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800'
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span>Hữu ích ({rev.helpfulIds.length})</span>
                      </button>
                    </div>
                  </div>
                );
              })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: QUESTION FEEDBACK CENTER ==================== */}
      {subTab === 'feedback' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['all', `Tất cả (${community.reports.length})`],
                  [
                    'pending',
                    `Chờ xử lý (${
                      community.reports.filter((r) => r.status === 'pending')
                        .length
                    })`,
                  ],
                  [
                    'reviewed',
                    `Đã tiếp nhận (${
                      community.reports.filter((r) => r.status === 'reviewed')
                        .length
                    })`,
                  ],
                  [
                    'resolved',
                    `Đã xử lý (${
                      community.reports.filter((r) => r.status === 'resolved')
                        .length
                    })`,
                  ],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setReportFilter(key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    reportFilter === key
                      ? 'bg-red-700 text-white'
                      : 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="text-xs text-stone-500">
              Bạn có thể bấm &quot;Báo lỗi / Feedback&quot; trực tiếp dưới mỗi câu hỏi khi ôn tập.
            </span>
          </div>

          {filteredReports.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500 dark:border-stone-700 dark:bg-stone-900">
              Không có báo lỗi nào ở trạng thái này.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredReports.map((rep) => (
                <div
                  key={rep.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-red-100 px-2 py-0.5 font-bold text-red-800 dark:bg-red-950/60 dark:text-red-300">
                        {REASON_LABELS[rep.reason]}
                      </span>
                      <span className="rounded-md bg-stone-100 px-2 py-0.5 font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                        {CHAPTER_MAP[rep.chapter]?.shortTitle}
                      </span>
                      <span className="text-stone-400">
                        Gửi bởi <strong>{rep.authorName}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={rep.status}
                        onChange={(e) =>
                          onUpdateReportStatus(
                            rep.id,
                            e.target.value as 'pending' | 'reviewed' | 'resolved'
                          )
                        }
                        className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-semibold dark:border-stone-700 dark:bg-stone-800"
                      >
                        <option value="pending">Chờ xử lý</option>
                        <option value="reviewed">Đã tiếp nhận</option>
                        <option value="resolved">Đã xử lý</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => onDeleteReport(rep.id)}
                        title="Xóa báo lỗi"
                        className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm font-bold text-stone-900 dark:text-white">
                    {rep.questionText}
                  </p>

                  {rep.suggestedOption !== undefined && (
                    <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Đề xuất đáp án đúng: {LETTERS[rep.suggestedOption]}
                    </p>
                  )}

                  <p className="mt-2 rounded-xl bg-stone-50 p-3 text-xs leading-relaxed text-stone-700 dark:bg-stone-800/60 dark:text-stone-200">
                    {rep.details}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== PROFILE MODAL ==================== */}
      {editingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveProfile}
            className="w-full max-w-md space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                Hồ sơ sinh viên của bạn
              </h3>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="text-xs font-semibold text-stone-500">
                Tên hiển thị *
              </label>
              <input
                type="text"
                required
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-stone-500">
                Khóa / Chuyên ngành
              </label>
              <input
                type="text"
                value={draftCohort}
                onChange={(e) => setDraftCohort(e.target.value)}
                placeholder="VD: K65 • Kinh tế Quốc tế"
                className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-stone-500">
                Màu đại diện
              </label>
              <div className="mt-2 flex gap-2">
                {AVATAR_COLORS.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setDraftColor(cls)}
                    className={`h-8 w-8 rounded-full ${cls} ${
                      draftColor === cls
                        ? 'ring-2 ring-stone-900 ring-offset-2 dark:ring-white dark:ring-offset-stone-900'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 dark:border-stone-700 dark:text-stone-300"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-xl bg-red-700 px-5 py-2 text-sm font-bold text-white hover:bg-red-800"
              >
                Lưu hồ sơ
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== ATTACH QUESTION MODAL ==================== */}
      {showAttachPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-2xl border border-stone-200 bg-white p-5 shadow-xl dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-bold text-stone-900 dark:text-white">
                <MessageSquare className="h-4 w-4 text-red-700" />
                <span>Chọn câu hỏi để đính kèm vào chat</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAttachPicker(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <input
              type="text"
              value={attachSearch}
              onChange={(e) => setAttachSearch(e.target.value)}
              placeholder="Tìm nội dung câu hỏi..."
              className="mt-3 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
            />

            <div className="mt-3 max-h-72 divide-y divide-stone-100 overflow-y-auto dark:divide-stone-800">
              {attachPickerList.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setAttachedQuestionId(q.id);
                    setShowAttachPicker(false);
                  }}
                  className="block w-full py-2.5 text-left transition-colors hover:bg-stone-50 dark:hover:bg-stone-800/60"
                >
                  <div className="text-[11px] font-bold text-red-700 dark:text-red-400">
                    {CHAPTER_MAP[q.chapter]?.shortTitle} • {q.source || 'NEU'}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-stone-800 dark:text-stone-200">
                    {q.question}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
