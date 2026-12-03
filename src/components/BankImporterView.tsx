import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Download,
  FileText,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '../data/chapters';
import { ChapterId, Difficulty, Question } from '../types';
import {
  exportQuestionsToJson,
  parseCsvQuestions,
  parseJsonQuestions,
  parseSmartTextQuestions,
} from '../utils/importer';

interface BankImporterViewProps {
  questions: Question[];
  onAddQuestions: (newQuestions: Question[]) => void;
  onDeleteCustomQuestion: (id: string) => void;
  onClearAllCustom: () => void;
}

const SAMPLE_SMART_TEXT = `Câu 1: Ngày kỷ niệm thành lập Đảng Cộng sản Việt Nam (được Đại hội III quyết định) là ngày nào hằng năm?
*A. Ngày 3/2
B. Ngày 6/1
C. Ngày 19/5
D. Ngày 2/9
Giải thích: Đại hội III (9/1960) quyết định lấy ngày 3 tháng 2 hằng năm làm ngày kỷ niệm thành lập Đảng.

Câu 2: Tác phẩm "Đường Kách mệnh" của Nguyễn Ái Quốc được xuất bản lần đầu vào năm nào?
A. 1925
B. 1927
C. 1930
D. 1941
Đáp án: B
Giải thích: Đường Kách mệnh xuất bản năm 1927 tại Quảng Châu, Trung Quốc.`;

const SAMPLE_CSV = `question,optionA,optionB,optionC,optionD,answer,chapter,explanation,difficulty
"Hội nghị nào đánh dấu bước ngoặt chuyển hướng chỉ đạo chiến lược năm 1939?","HNTW 6 (11/1939)","HNTW 7 (11/1940)","HNTW 8 (5/1941)","Đại hội I (3/1935)",A,chuong-1,"HNTW 6 (11/1939) tại Bà Điểm mở đầu chuyển hướng chỉ đạo chiến lược.",medium`;

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const BankImporterView: React.FC<BankImporterViewProps> = ({
  questions,
  onAddQuestions,
  onDeleteCustomQuestion,
  onClearAllCustom,
}) => {
  const [subTab, setSubTab] = useState<'browse' | 'import' | 'manual'>('import');
  const [importMode, setImportMode] = useState<'text' | 'json' | 'csv'>('text');
  const [rawInput, setRawInput] = useState('');
  const [deckName, setDeckName] = useState('Đề cương NEU tự nhập');
  const [defaultChapter, setDefaultChapter] = useState<ChapterId>('chuong-1');
  const [previewResult, setPreviewResult] = useState<{
    questions: Question[];
    errors: string[];
  } | null>(null);
  const [importSuccessMsg, setImportSuccessMsg] = useState('');

  // Browse filters
  const [search, setSearch] = useState('');
  const [chapFilter, setChapFilter] = useState<ChapterId | 'all'>('all');
  const [onlyCustom, setOnlyCustom] = useState(false);

  // Manual form state
  const [mQuestion, setMQuestion] = useState('');
  const [mA, setMA] = useState('');
  const [mB, setMB] = useState('');
  const [mC, setMC] = useState('');
  const [mD, setMD] = useState('');
  const [mCorrect, setMCorrect] = useState<0 | 1 | 2 | 3>(0);
  const [mChapter, setMChapter] = useState<ChapterId>('chuong-1');
  const [mDifficulty, setMDifficulty] = useState<Difficulty>('medium');
  const [mExplanation, setMExplanation] = useState('');
  const [mDeck, setMDeck] = useState('Câu hỏi tự tạo');
  const [manualNotice, setManualNotice] = useState('');

  const customCount = useMemo(
    () => questions.filter((q) => q.isCustom).length,
    [questions]
  );

  const filteredBrowse = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return questions.filter((q) => {
      if (chapFilter !== 'all' && q.chapter !== chapFilter) return false;
      if (onlyCustom && !q.isCustom) return false;
      if (
        qLower &&
        !q.question.toLowerCase().includes(qLower) &&
        !q.explanation.toLowerCase().includes(qLower)
      ) {
        return false;
      }
      return true;
    });
  }, [questions, chapFilter, onlyCustom, search]);

  const handleParsePreview = () => {
    setImportSuccessMsg('');
    if (importMode === 'text') {
      setPreviewResult(
        parseSmartTextQuestions(rawInput, defaultChapter, deckName)
      );
    } else if (importMode === 'json') {
      setPreviewResult(parseJsonQuestions(rawInput, defaultChapter, deckName));
    } else {
      setPreviewResult(parseCsvQuestions(rawInput, defaultChapter, deckName));
    }
  };

  const handleConfirmImport = () => {
    if (!previewResult || previewResult.questions.length === 0) return;
    onAddQuestions(previewResult.questions);
    setImportSuccessMsg(
      `Đã thêm thành công ${previewResult.questions.length} câu hỏi vào bộ "${deckName}".`
    );
    setRawInput('');
    setPreviewResult(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setRawInput(content);
      if (file.name.endsWith('.json')) setImportMode('json');
      else if (file.name.endsWith('.csv')) setImportMode('csv');
      else setImportMode('text');
      setPreviewResult(null);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleExportJson = () => {
    const json = exportQuestionsToJson(questions);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neu-lsd-ngan-hang-${questions.length}-cau.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTemplate = (kind: 'json' | 'csv') => {
    const content =
      kind === 'json'
        ? JSON.stringify(
            {
              questions: [
                {
                  chapter: 'chuong-1',
                  question:
                    'Cương lĩnh chính trị đầu tiên của Đảng (2/1930) do ai soạn thảo?',
                  options: [
                    'Nguyễn Ái Quốc',
                    'Trần Phú',
                    'Lê Hồng Phong',
                    'Nguyễn Văn Cừ',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Cương lĩnh chính trị đầu tiên gồm Chánh cương vắn tắt, Sách lược vắn tắt do Nguyễn Ái Quốc soạn thảo.',
                  difficulty: 'easy',
                },
              ],
            },
            null,
            2
          )
        : SAMPLE_CSV;
    const blob = new Blob([content], {
      type:
        kind === 'json'
          ? 'application/json;charset=utf-8'
          : 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mau-import-lsd.${kind}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mQuestion.trim() || !mA.trim() || !mB.trim() || !mC.trim() || !mD.trim()) {
      return;
    }
    const newQ: Question = {
      id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      chapter: mChapter,
      question: mQuestion.trim(),
      options: [mA.trim(), mB.trim(), mC.trim(), mD.trim()],
      correctIndex: mCorrect,
      explanation:
        mExplanation.trim() || 'Câu hỏi do người dùng tự thêm.',
      difficulty: mDifficulty,
      source: mDeck.trim() || 'Câu hỏi tự tạo',
      tags: [mDeck.trim() || 'Tự tạo'],
      isCustom: true,
    };
    onAddQuestions([newQ]);
    setMQuestion('');
    setMA('');
    setMB('');
    setMC('');
    setMD('');
    setMExplanation('');
    setManualNotice('Đã thêm câu hỏi mới vào ngân hàng đề!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
            Ngân hàng câu hỏi & Import bộ đề
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Hiện có <strong>{questions.length}</strong> câu hỏi ({customCount} câu tự nhập). Hỗ trợ dán đề cương từ Word/PDF, CSV hoặc JSON.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportJson}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
        >
          <Download className="h-4 w-4" />
          <span>Xuất toàn bộ ra JSON</span>
        </button>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['import', 'Import hàng loạt (Text / JSON / CSV)', Upload],
            ['manual', 'Thêm 1 câu thủ công', Plus],
            ['browse', `Quản lý ngân hàng (${questions.length})`, Database],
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

      {/* IMPORT TAB */}
      {subTab === 'import' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4 dark:border-stone-800">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['text', 'Văn bản thông minh (Word/PDF)'],
                  ['json', 'Định dạng JSON'],
                  ['csv', 'Định dạng CSV (Excel)'],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setImportMode(m);
                    setPreviewResult(null);
                  }}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    importMode === m
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
                <Upload className="h-3.5 w-3.5" />
                <span>Chọn file (.txt/.json/.csv)</span>
                <input
                  type="file"
                  accept=".txt,.json,.csv"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {importMode === 'text' ? (
                <button
                  type="button"
                  onClick={() => {
                    setRawInput(SAMPLE_SMART_TEXT);
                    setPreviewResult(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Dán thử mẫu</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleDownloadTemplate(importMode)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Tải file {importMode.toUpperCase()} mẫu</span>
                </button>
              )}
            </div>
          </div>

          {/* Metadata for imported deck */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Tên bộ đề / Nguồn
              </label>
              <input
                type="text"
                value={deckName}
                onChange={(e) => setDeckName(e.target.value)}
                placeholder="VD: Đề thi thử K65 NEU"
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Chương mặc định (nếu dữ liệu chưa ghi rõ)
              </label>
              <select
                value={defaultChapter}
                onChange={(e) => setDefaultChapter(e.target.value as ChapterId)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-white"
              >
                {CHAPTERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle} ({c.period})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {importMode === 'text' && (
            <div className="mt-4 rounded-xl bg-stone-50 p-3 text-xs text-stone-600 dark:bg-stone-800/60 dark:text-stone-300">
              <strong>Mẹo dán nhanh từ Word/PDF:</strong> Mỗi câu bắt đầu bằng{' '}
              <code>Câu 1: ...</code> (hoặc <code>1. ...</code>), các phương án{' '}
              <code>A. B. C. D.</code>. Đánh dấu đáp án đúng bằng dấu sao{' '}
              <code>*A.</code> hoặc ghi thêm dòng <code>Đáp án: A</code> (có thể kèm{' '}
              <code>Giải thích: ...</code>).
            </div>
          )}

          <textarea
            rows={10}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder={
              importMode === 'text'
                ? 'Dán danh sách câu hỏi trắc nghiệm vào đây...'
                : importMode === 'json'
                  ? 'Dán nội dung JSON mảng câu hỏi vào đây...'
                  : 'Dán nội dung CSV vào đây...'
            }
            className="mt-4 w-full rounded-xl border border-stone-200 bg-stone-50 p-3.5 font-mono text-xs leading-relaxed text-stone-800 focus:border-red-600 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!rawInput.trim()}
              onClick={handleParsePreview}
              className="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-stone-800 disabled:opacity-40 dark:bg-stone-100 dark:text-stone-900"
            >
              Kiểm tra & Xem trước
            </button>

            {importSuccessMsg && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                {importSuccessMsg}
              </span>
            )}
          </div>

          {previewResult && (
            <div className="mt-5 space-y-4 border-t border-stone-100 pt-5 dark:border-stone-800">
              {previewResult.errors.length > 0 && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertCircle className="h-4 w-4" />
                    <span>
                      Có {previewResult.errors.length} dòng gặp lỗi định dạng:
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {previewResult.errors.slice(0, 6).map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {previewResult.questions.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      Nhận diện hợp lệ {previewResult.questions.length} câu hỏi!
                    </span>
                    <button
                      type="button"
                      onClick={handleConfirmImport}
                      className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2 text-sm font-bold text-white shadow-xs hover:bg-red-800"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        Lưu {previewResult.questions.length} câu vào ngân hàng
                      </span>
                    </button>
                  </div>

                  <div className="max-h-72 space-y-2 overflow-y-auto rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                    {previewResult.questions.map((q, idx) => (
                      <div
                        key={q.id}
                        className="rounded-lg bg-stone-50 p-3 text-xs dark:bg-stone-800/60"
                      >
                        <div className="font-bold text-stone-900 dark:text-white">
                          {idx + 1}. {q.question}
                        </div>
                        <div className="mt-1 text-emerald-700 dark:text-emerald-400">
                          Đáp án đúng: {LETTERS[q.correctIndex]}.{' '}
                          {q.options[q.correctIndex]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MANUAL ADD TAB */}
      {subTab === 'manual' && (
        <form
          onSubmit={handleManualSubmit}
          className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900 sm:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-stone-500">
                Chương
              </label>
              <select
                value={mChapter}
                onChange={(e) => setMChapter(e.target.value as ChapterId)}
                className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
              >
                {CHAPTERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-500">
                Độ khó
              </label>
              <select
                value={mDifficulty}
                onChange={(e) => setMDifficulty(e.target.value as Difficulty)}
                className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
              >
                <option value="easy">Dễ</option>
                <option value="medium">Trung bình</option>
                <option value="hard">Khó</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-500">
                Tên bộ đề
              </label>
              <input
                type="text"
                value={mDeck}
                onChange={(e) => setMDeck(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-stone-500">
              Nội dung câu hỏi *
            </label>
            <textarea
              rows={3}
              required
              value={mQuestion}
              onChange={(e) => setMQuestion(e.target.value)}
              placeholder="Nhập nội dung câu hỏi..."
              className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-stone-700 dark:bg-stone-800"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                ['A', mA, setMA],
                ['B', mB, setMB],
                ['C', mC, setMC],
                ['D', mD, setMD],
              ] as const
            ).map(([letter, val, setter]) => (
              <div key={letter}>
                <label className="text-xs font-semibold text-stone-500">
                  Phương án {letter} *
                </label>
                <input
                  type="text"
                  required
                  value={val}
                  onChange={(e) => setter(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-[200px_1fr]">
            <div>
              <label className="text-xs font-semibold text-stone-500">
                Đáp án đúng *
              </label>
              <select
                value={mCorrect}
                onChange={(e) =>
                  setMCorrect(Number(e.target.value) as 0 | 1 | 2 | 3)
                }
                className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm font-bold dark:border-stone-700 dark:bg-stone-800"
              >
                <option value={0}>Đáp án A</option>
                <option value={1}>Đáp án B</option>
                <option value={2}>Đáp án C</option>
                <option value={3}>Đáp án D</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-500">
                Giải thích (tùy chọn)
              </label>
              <input
                type="text"
                value={mExplanation}
                onChange={(e) => setMExplanation(e.target.value)}
                placeholder="Ghi chú mốc lịch sử hoặc căn cứ giáo trình..."
                className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800"
            >
              <Plus className="h-4 w-4" />
              <span>Thêm câu hỏi</span>
            </button>
            {manualNotice && (
              <span className="text-sm font-semibold text-emerald-600">
                {manualNotice}
              </span>
            )}
          </div>
        </form>
      )}

      {/* BROWSE BANK TAB */}
      {subTab === 'browse' && (
        <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm câu hỏi..."
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm dark:border-stone-700 dark:bg-stone-800"
                />
              </div>

              <select
                value={chapFilter}
                onChange={(e) =>
                  setChapFilter(e.target.value as ChapterId | 'all')
                }
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-stone-700 dark:bg-stone-800 sm:w-auto"
              >
                <option value="all">Tất cả chương</option>
                {CHAPTERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle}
                  </option>
                ))}
              </select>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-stone-600 dark:text-stone-300">
                <input
                  type="checkbox"
                  checked={onlyCustom}
                  onChange={(e) => setOnlyCustom(e.target.checked)}
                  className="h-4 w-4 accent-red-700"
                />
                <span>Chỉ hiện câu tự nhập ({customCount})</span>
              </label>
            </div>

            {customCount > 0 && (
              <button
                type="button"
                onClick={onClearAllCustom}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Xóa hết câu tự nhập</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {filteredBrowse.map((q, idx) => (
              <div key={q.id} className="py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-stone-500">
                        #{idx + 1}
                      </span>
                      <span className="rounded bg-stone-100 px-2 py-0.5 font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                        {CHAPTER_MAP[q.chapter]?.shortTitle}
                      </span>
                      {q.isCustom && (
                        <span className="rounded bg-blue-100 px-2 py-0.5 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                          {q.source}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-stone-900 dark:text-white">
                      {q.question}
                    </p>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400">
                      Đáp án: <strong>{LETTERS[q.correctIndex]}.</strong>{' '}
                      {q.options[q.correctIndex]}
                    </p>
                  </div>

                  {q.isCustom && (
                    <button
                      type="button"
                      onClick={() => onDeleteCustomQuestion(q.id)}
                      title="Xóa câu hỏi này"
                      className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
