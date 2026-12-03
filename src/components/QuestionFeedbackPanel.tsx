import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flag,
  MessageSquare,
  Send,
  ThumbsUp,
  X,
} from 'lucide-react';
import {
  ChapterId,
  FeedbackReason,
  QuestionComment,
  QuestionFeedbackReport,
  StudentProfile,
} from '../types';

interface QuestionFeedbackPanelProps {
  questionId: string;
  questionText: string;
  chapter: ChapterId;
  options: string[];
  profile: StudentProfile;
  comments: QuestionComment[];
  reports: QuestionFeedbackReport[];
  isHelpful: boolean;
  onToggleHelpful: (questionId: string) => void;
  onAddComment: (questionId: string, content: string) => void;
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

const REASON_LABELS: Record<FeedbackReason, string> = {
  'wrong-answer': 'Sai đáp án đúng',
  'unclear-question': 'Câu hỏi / phương án chưa rõ ràng',
  typo: 'Lỗi chính tả / định dạng hiển thị',
  'need-explanation': 'Cần bổ sung giải thích chi tiết',
  other: 'Góp ý khác',
};

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuestionFeedbackPanel: React.FC<QuestionFeedbackPanelProps> = ({
  questionId,
  questionText,
  chapter,
  options,
  profile,
  comments,
  reports,
  isHelpful,
  onToggleHelpful,
  onAddComment,
  onToggleCommentUpvote,
  onSubmitReport,
}) => {
  const [showComments, setShowComments] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [commentInput, setCommentInput] = useState('');

  const [reason, setReason] = useState<FeedbackReason>('need-explanation');
  const [suggestedOption, setSuggestedOption] = useState<string>('');
  const [details, setDetails] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const qComments = comments.filter((c) => c.questionId === questionId);
  const qReports = reports.filter((r) => r.questionId === questionId);

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(questionId, commentInput.trim());
    setCommentInput('');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) return;
    onSubmitReport({
      questionId,
      questionText,
      chapter,
      reason,
      suggestedOption:
        suggestedOption !== ''
          ? (Number(suggestedOption) as 0 | 1 | 2 | 3)
          : undefined,
      details: details.trim(),
    });
    setDetails('');
    setSuggestedOption('');
    setReportSubmitted(true);
    setTimeout(() => {
      setShowReportModal(false);
      setReportSubmitted(false);
    }, 1100);
  };

  return (
    <div className="mt-4 border-t border-stone-100 pt-3 dark:border-stone-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleHelpful(questionId)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              isHelpful
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>{isHelpful ? 'Câu hay ✓' : 'Câu hay'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              showComments
                ? 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Thảo luận ({qComments.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {qReports.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
              <AlertTriangle className="h-3 w-3" />
              {qReports.length} góp ý
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowReportModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-semibold text-stone-600 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-red-800 dark:hover:bg-red-950/30 dark:hover:text-red-300"
          >
            <Flag className="h-3.5 w-3.5" />
            <span>Báo lỗi / Feedback</span>
          </button>
        </div>
      </div>

      {/* Inline Discussion Thread */}
      {showComments && (
        <div className="mt-3 space-y-3 rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-stone-800 dark:bg-stone-800/40">
          <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Thảo luận & Mẹo nhớ của sinh viên NEU
          </div>

          {qComments.length === 0 ? (
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Chưa có bình luận nào cho câu hỏi này. Hãy chia sẻ cách nhớ nhanh hoặc đặt câu hỏi nhé!
            </p>
          ) : (
            <div className="space-y-2.5">
              {qComments.map((c) => {
                const upvoted = c.upvotes.includes(profile.id);
                return (
                  <div
                    key={c.id}
                    className="rounded-xl bg-white p-3 shadow-2xs ring-1 ring-stone-200/70 dark:bg-stone-900 dark:ring-stone-700/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white ${c.authorColor}`}
                        >
                          {c.authorName.slice(0, 1).toUpperCase()}
                        </span>
                        <span className="text-xs font-bold text-stone-900 dark:text-white">
                          {c.authorName}
                        </span>
                        <span className="text-[11px] text-stone-400">
                          {c.authorCohort}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCommentUpvote(c.id)}
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                          upvoted
                            ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                            : 'text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800'
                        }`}
                      >
                        <ThumbsUp className="h-3 w-3" />
                        <span>{c.upvotes.length}</span>
                      </button>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-700 dark:text-stone-200">
                      {c.content}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <form onSubmit={handleSendComment} className="flex gap-2">
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder={`Bình luận với tên ${profile.name}...`}
              className="flex-1 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={!commentInput.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Gửi</span>
            </button>
          </form>
        </div>
      )}

      {/* Report / Feedback Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-stone-900 dark:text-white">
                  Báo lỗi & Góp ý câu hỏi
                </h3>
                <p className="mt-0.5 line-clamp-2 text-xs text-stone-500 dark:text-stone-400">
                  {questionText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {reportSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <p className="mt-2 text-sm font-bold text-stone-900 dark:text-white">
                  Cảm ơn bạn đã gửi feedback!
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Góp ý đã được ghi nhận vào Trung tâm Feedback câu hỏi.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                    Loại vấn đề
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value as FeedbackReason)}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
                  >
                    {Object.entries(REASON_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                {reason === 'wrong-answer' && (
                  <div>
                    <label className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                      Đáp án bạn đề xuất đúng (tùy chọn)
                    </label>
                    <select
                      value={suggestedOption}
                      onChange={(e) => setSuggestedOption(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
                    >
                      <option value="">-- Chọn đáp án đề xuất --</option>
                      {options.map((opt, idx) => (
                        <option key={idx} value={idx}>
                          {LETTERS[idx]}. {opt.slice(0, 70)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                    Chi tiết góp ý / căn cứ giáo trình *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="VD: Theo giáo trình trang 112, sự kiện này diễn ra vào tháng 5/1941..."
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-800"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 dark:border-stone-700 dark:text-stone-300"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-red-700 px-5 py-2 text-sm font-bold text-white hover:bg-red-800"
                  >
                    Gửi Feedback
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
