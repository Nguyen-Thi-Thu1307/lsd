import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  RotateCw,
  Search,
  Table2,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { CONGRESS_SUMMARIES, FLASHCARDS } from '../data/flashcards';
import { CHAPTERS, CHAPTER_MAP } from '../data/chapters';
import { QUICK_FACTS } from '../data/quickFacts';
import { ChapterId, FlashcardCategory } from '../types';
import { playCardFlipSound } from '../utils/sound';

const SOUND_PREF_KEY = 'neu_lsd_flashcard_sound';

interface FlashcardsViewProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

const CATEGORY_LABELS: { id: FlashcardCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả thẻ' },
  { id: 'dai-hoi', label: 'Đại hội Đảng' },
  { id: 'hoi-nghi', label: 'Hội nghị Trung ương' },
  { id: 'van-kien', label: 'Văn kiện & Tác phẩm' },
  { id: 'moc-lich-su', label: 'Mốc lịch sử' },
];

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  masteredIds,
  onToggleMastered,
}) => {
  const [subTab, setSubTab] = useState<'cards' | 'table' | 'quick200'>('cards');
  const [category, setCategory] = useState<FlashcardCategory | 'all'>('all');
  const [hideMastered, setHideMastered] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(SOUND_PREF_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_PREF_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Quick 200 state
  const [qfChapter, setQfChapter] = useState<ChapterId | 'all'>('all');
  const [qfSearch, setQfSearch] = useState('');
  const [qfHideAllAnswers, setQfHideAllAnswers] = useState(false);
  const [qfRevealedIds, setQfRevealedIds] = useState<Record<string, boolean>>({});

  const filteredQuickFacts = useMemo(() => {
    const qLower = qfSearch.trim().toLowerCase();
    return QUICK_FACTS.filter((item) => {
      if (qfChapter !== 'all' && item.chapter !== qfChapter) return false;
      if (
        qLower &&
        !item.prompt.toLowerCase().includes(qLower) &&
        !item.answer.toLowerCase().includes(qLower)
      ) {
        return false;
      }
      return true;
    });
  }, [qfChapter, qfSearch]);

  const filteredCards = useMemo(() => {
    const masteredSet = new Set(masteredIds);
    return FLASHCARDS.filter((c) => {
      if (category !== 'all' && c.category !== category) return false;
      if (hideMastered && masteredSet.has(c.id)) return false;
      return true;
    });
  }, [category, hideMastered, masteredIds]);

  const safeIdx = Math.min(index, Math.max(0, filteredCards.length - 1));
  const card = filteredCards[safeIdx];

  const toggleFlip = useCallback(() => {
    const nextFlipped = !flipped;
    setFlipped(nextFlipped);
    if (soundEnabled) {
      playCardFlipSound(nextFlipped);
    }
  }, [flipped, soundEnabled]);

  useEffect(() => {
    if (subTab !== 'cards' || !card) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        toggleFlip();
      } else if (e.key === 'ArrowRight') {
        setFlipped(false);
        setIndex((i) => Math.min(filteredCards.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setFlipped(false);
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [subTab, card, filteredCards.length, toggleFlip]);

  const isMastered = card ? masteredIds.includes(card.id) : false;

  return (
    <div className="space-y-6">
      {/* Header + Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
            Flashcards & Bảng tổng hợp Đại hội I–XIV
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Ghi nhớ nhanh các cột mốc, Tổng Bí thư, văn kiện và nội dung cốt lõi hay ra trong đề thi NEU.
          </p>
        </div>

        <div className="flex flex-wrap rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-800 dark:bg-stone-900">
          <button
            type="button"
            onClick={() => setSubTab('cards')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              subTab === 'cards'
                ? 'bg-red-700 text-white'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Thẻ ghi nhớ ({FLASHCARDS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('table')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              subTab === 'table'
                ? 'bg-red-700 text-white'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300'
            }`}
          >
            <Table2 className="h-4 w-4" />
            <span>Bảng Đại hội I–XIV</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('quick200')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              subTab === 'quick200'
                ? 'bg-red-700 text-white'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300'
            }`}
          >
            <Zap className="h-4 w-4" />
            <span>200 câu đã thi ({QUICK_FACTS.length})</span>
          </button>
        </div>
      </div>

      {subTab === 'cards' && (
        <div className="space-y-5">
          {/* Category pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {CATEGORY_LABELS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    setIndex(0);
                    setFlipped(false);
                  }}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    category === cat.id
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-300 dark:ring-stone-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundEnabled}
                title={
                  soundEnabled
                    ? 'Tắt âm thanh lật thẻ'
                    : 'Bật âm thanh lật thẻ'
                }
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  soundEnabled
                    ? 'bg-red-50 text-red-700 ring-1 ring-red-200 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300 dark:ring-red-900/60'
                    : 'bg-stone-100 text-stone-500 ring-1 ring-stone-200 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-400 dark:ring-stone-700'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                <span>{soundEnabled ? 'Âm lật thẻ: Bật' : 'Âm lật thẻ: Tắt'}</span>
              </button>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-stone-600 dark:text-stone-300">
                <input
                  type="checkbox"
                  checked={hideMastered}
                  onChange={(e) => {
                    setHideMastered(e.target.checked);
                    setIndex(0);
                    setFlipped(false);
                  }}
                  className="h-4 w-4 accent-red-700"
                />
                <span>Ẩn thẻ đã thuộc ({masteredIds.length})</span>
              </label>
            </div>
          </div>

          {!card ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center dark:border-stone-700 dark:bg-stone-900">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="mt-3 text-base font-bold text-stone-900 dark:text-white">
                Tuyệt vời! Bạn đã thuộc hết các thẻ trong nhóm này.
              </h3>
              <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                Bỏ chọn &quot;Ẩn thẻ đã thuộc&quot; nếu bạn muốn ôn lại toàn bộ.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl space-y-4">
              {/* 3D Flip Card */}
              <div
                className="perspective-1000 cursor-pointer select-none"
                onClick={toggleFlip}
              >
                <div
                  className={`transform-style-3d relative min-h-[380px] w-full transition-transform duration-500 sm:min-h-[340px] ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-7">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-lg bg-red-100 px-2.5 py-1 font-bold text-red-800 dark:bg-red-950/70 dark:text-red-300">
                        {CHAPTER_MAP[card.chapter]?.shortTitle}
                      </span>
                      <span className="text-stone-400">
                        Thẻ {safeIdx + 1}/{filteredCards.length} • Nhấn hoặc Space để lật
                      </span>
                    </div>

                    <div className="my-auto py-4 text-center">
                      <div className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
                        {card.frontTitle}
                      </div>
                      {card.frontSubtitle && (
                        <p className="mt-3 text-sm font-medium text-stone-500 dark:text-stone-400">
                          {card.frontSubtitle}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-400">
                      <RotateCw className="h-3.5 w-3.5" />
                      <span>Xem nội dung chi tiết</span>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-2xl border border-red-200 bg-stone-50 p-5 shadow-sm dark:border-red-900/60 dark:bg-stone-900 sm:p-7">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-red-800 dark:text-red-300">
                        Nội dung ghi nhớ
                      </span>
                      {isMastered && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Đã thuộc
                        </span>
                      )}
                    </div>

                    <div className="my-auto space-y-3 py-2">
                      <h4 className="text-lg font-bold leading-snug text-stone-900 dark:text-white">
                        {card.backMain}
                      </h4>
                      <ul className="space-y-1.5">
                        {card.backDetails.map((d, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-center text-xs text-stone-400">
                      Nhấn lại để quay về mặt trước
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => Math.max(0, i - 1));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Trước</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleMastered(card.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-bold transition-colors ${
                    isMastered
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border border-emerald-600 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isMastered ? 'Đã thuộc (Nhấn để bỏ)' : 'Đánh dấu đã thuộc'}</span>
                </button>

                <button
                  type="button"
                  disabled={safeIdx >= filteredCards.length - 1}
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) =>
                      Math.min(filteredCards.length - 1, i + 1)
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-40"
                >
                  <span>Sau</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'table' && (
        /* Summary Table of Party Congresses */
        <>
          {/* Mobile & Tablet stacked cards (fits without horizontal scroll) */}
          <div className="grid gap-3 md:grid-cols-2 lg:hidden">
            {CONGRESS_SUMMARIES.map((row) => (
              <div
                key={row.order}
                className="rounded-xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-red-800 dark:text-red-400">
                    {row.order}
                  </span>
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    {row.time} • {row.location}
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {row.leader}
                </div>
                <div className="mt-2">
                  <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                    {row.keyword}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-xs text-stone-600 dark:text-stone-400">
                  {row.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-stone-800 dark:bg-stone-900 lg:block">
            <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50 text-xs font-bold uppercase tracking-wider text-stone-600 dark:border-stone-800 dark:bg-stone-800/70 dark:text-stone-300">
                    <th className="px-4 py-3.5">Kỳ Đại hội</th>
                    <th className="px-4 py-3.5">Thời gian</th>
                    <th className="px-4 py-3.5">Địa điểm</th>
                    <th className="px-4 py-3.5">Người đứng đầu / TBT</th>
                    <th className="px-4 py-3.5">Từ khóa & Nội dung trọng tâm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                  {CONGRESS_SUMMARIES.map((row) => (
                    <tr
                      key={row.order}
                      className="transition-colors hover:bg-stone-50/70 dark:hover:bg-stone-800/40"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5 font-bold text-red-800 dark:text-red-400">
                        {row.order}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-medium text-stone-700 dark:text-stone-300">
                        {row.time}
                      </td>
                      <td className="px-4 py-3.5 text-stone-600 dark:text-stone-400">
                        {row.location}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-stone-800 dark:text-stone-200">
                        {row.leader}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                          {row.keyword}
                        </span>
                        <ul className="mt-1.5 space-y-0.5 text-xs text-stone-600 dark:text-stone-400">
                          {row.highlights.map((h) => (
                            <li key={h}>• {h}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
        </>
      )}

      {subTab === 'quick200' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={qfSearch}
                  onChange={(e) => setQfSearch(e.target.value)}
                  placeholder="Tìm câu hỏi nhanh..."
                  className="rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </div>

              <select
                value={qfChapter}
                onChange={(e) => setQfChapter(e.target.value as ChapterId | 'all')}
                className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
              >
                <option value="all">Tất cả chương ({QUICK_FACTS.length})</option>
                {CHAPTERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle}
                  </option>
                ))}
              </select>

              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                Hiển thị {filteredQuickFacts.length} câu
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setQfHideAllAnswers((v) => !v);
                setQfRevealedIds({});
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-bold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
            >
              {qfHideAllAnswers ? (
                <>
                  <Eye className="h-4 w-4 text-emerald-600" />
                  <span>Hiện toàn bộ đáp án</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4 text-red-600" />
                  <span>Ẩn đáp án để tự nhẩm</span>
                </>
              )}
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredQuickFacts.map((item) => {
              const showAns = !qfHideAllAnswers || Boolean(qfRevealedIds[item.id]);
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (qfHideAllAnswers) {
                      setQfRevealedIds((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }));
                    }
                  }}
                  className={`rounded-2xl border border-stone-200 bg-white p-4 shadow-xs transition-colors dark:border-stone-800 dark:bg-stone-900 ${
                    qfHideAllAnswers ? 'cursor-pointer hover:border-red-400' : ''
                  }`}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-red-700 dark:text-red-400">
                      Câu #{item.number}
                    </span>
                    <span className="rounded bg-stone-100 px-2 py-0.5 font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                      {CHAPTER_MAP[item.chapter]?.shortTitle}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">
                    {item.prompt}
                  </p>
                  <div className="mt-2.5 rounded-xl bg-amber-50/80 px-3 py-2 text-xs font-medium text-stone-800 dark:bg-amber-950/30 dark:text-amber-100">
                    {showAns ? (
                      <span>{item.answer}</span>
                    ) : (
                      <span className="italic text-stone-400">
                        Nhấn để xem đáp án...
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
