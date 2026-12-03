import React, { useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  History,
  Info,
  Trash2,
  XCircle,
} from 'lucide-react';
import { CHAPTER_MAP } from '../data/chapters';
import { ExamAttempt } from '../types';

interface HistoryViewProps {
  history: ExamAttempt[];
  onDeleteAttempt: (id: string) => void;
  onClearHistory: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}p ${s}s`;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onDeleteAttempt,
  onClearHistory,
}) => {
  const [selectedAttempt, setSelectedAttempt] = useState<ExamAttempt | null>(
    null
  );

  if (selectedAttempt) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={() => setSelectedAttempt(null)}
              className="text-sm font-semibold text-red-700 hover:underline dark:text-red-400"
            >
              ← Quay lại danh sách lịch sử
            </button>
            <h2 className="font-serif-heading mt-1 text-xl font-bold text-stone-900 dark:text-white">
              {selectedAttempt.title} — {selectedAttempt.score10}/10 điểm
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Làm lúc{' '}
              {new Date(selectedAttempt.createdAt).toLocaleString('vi-VN')} •
              Đúng {selectedAttempt.correctCount}/
              {selectedAttempt.totalQuestions} câu
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {selectedAttempt.questions.map((item, idx) => {
            const isCorrect = item.selectedIndex === item.correctIndex;
            return (
              <div
                key={`${item.questionId}-${idx}`}
                className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-500">
                    Câu {idx + 1} • {CHAPTER_MAP[item.chapter]?.shortTitle}
                  </span>
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                      Đúng
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600">
                      <XCircle className="h-4 w-4" />
                      {item.selectedIndex === null ? 'Bỏ trống' : 'Sai'}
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
                        className={`rounded-xl border px-3 py-2 text-sm ${cls}`}
                      >
                        <strong className="mr-1">{LETTERS[optIdx]}.</strong>
                        {opt}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50/70 p-3 text-xs text-stone-700 dark:bg-amber-950/30 dark:text-stone-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                  <span>{item.explanation}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
            Lịch sử các lần thi thử
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Lưu trữ trên trình duyệt (localStorage) để bạn theo dõi sự tiến bộ qua từng đề.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Xóa toàn bộ lịch sử</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-stone-900">
          <History className="mx-auto h-10 w-10 text-stone-400" />
          <h3 className="mt-3 text-base font-bold text-stone-800 dark:text-stone-200">
            Bạn chưa hoàn thành bài thi thử nào
          </h3>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Hãy vào mục &quot;Thi thử NEU&quot; để làm đề bấm giờ đầu tiên nhé!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((attempt) => (
            <div
              key={attempt.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-5"
            >
              <div className="space-y-1">
                <h3 className="font-bold text-stone-900 dark:text-white">
                  {attempt.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(attempt.createdAt).toLocaleString('vi-VN')}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDuration(attempt.timeSpentSeconds)}
                  </span>
                  <span>
                    Đúng {attempt.correctCount}/{attempt.totalQuestions} câu
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-1.5 text-sm font-bold text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                  <Award className="h-4 w-4" />
                  <span>{attempt.score10} / 10</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAttempt(attempt)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Xem lại</span>
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteAttempt(attempt.id)}
                  title="Xóa bản ghi"
                  className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
