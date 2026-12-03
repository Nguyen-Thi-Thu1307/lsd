import { ChapterId, Difficulty, Question } from '../types';

export interface ImportResult {
  questions: Question[];
  errors: string[];
}

const VALID_CHAPTERS: ChapterId[] = [
  'chuong-0',
  'chuong-1',
  'chuong-2',
  'chuong-3',
];

function normalizeChapter(val: unknown, fallback: ChapterId): ChapterId {
  if (typeof val !== 'string') return fallback;
  const cleaned = val.trim().toLowerCase();
  if (VALID_CHAPTERS.includes(cleaned as ChapterId)) {
    return cleaned as ChapterId;
  }
  if (cleaned.includes('mở đầu') || cleaned === '0') return 'chuong-0';
  if (cleaned.includes('1')) return 'chuong-1';
  if (cleaned.includes('2')) return 'chuong-2';
  if (cleaned.includes('3')) return 'chuong-3';
  return fallback;
}

function normalizeDifficulty(val: unknown): Difficulty {
  if (typeof val !== 'string') return 'medium';
  const c = val.trim().toLowerCase();
  if (c === 'easy' || c === 'de' || c === 'dễ') return 'easy';
  if (c === 'hard' || c === 'kho' || c === 'khó') return 'hard';
  return 'medium';
}

function parseCorrectIndex(val: unknown): 0 | 1 | 2 | 3 | null {
  if (typeof val === 'number' && val >= 0 && val <= 3) {
    return val as 0 | 1 | 2 | 3;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim().toUpperCase();
    if (trimmed === 'A') return 0;
    if (trimmed === 'B') return 1;
    if (trimmed === 'C') return 2;
    if (trimmed === 'D') return 3;
    const num = Number(trimmed);
    if (!Number.isNaN(num) && num >= 0 && num <= 3) {
      return num as 0 | 1 | 2 | 3;
    }
  }
  return null;
}

function makeId(): string {
  return `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Parses JSON text (either array of questions or { questions: [...] }).
 */
export function parseJsonQuestions(
  raw: string,
  defaultChapter: ChapterId,
  deckName: string
): ImportResult {
  const errors: string[] = [];
  const questions: Question[] = [];

  try {
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.questions)
        ? parsed.questions
        : null;

    if (!items) {
      return {
        questions: [],
        errors: ['JSON phải là một mảng câu hỏi [...] hoặc object chứa key "questions".'],
      };
    }

    items.forEach((item: Record<string, unknown>, idx: number) => {
      const qText = String(item.question ?? item.prompt ?? '').trim();
      const opts = Array.isArray(item.options)
        ? item.options.map((o) => String(o).trim())
        : [
            String(item.optionA ?? item.a ?? '').trim(),
            String(item.optionB ?? item.b ?? '').trim(),
            String(item.optionC ?? item.c ?? '').trim(),
            String(item.optionD ?? item.d ?? '').trim(),
          ];

      const correct = parseCorrectIndex(
        item.correctIndex ?? item.answer ?? item.correct
      );

      if (!qText || opts.length < 4 || opts.slice(0, 4).some((o) => !o) || correct === null) {
        errors.push(`Mục #${idx + 1}: Thiếu nội dung câu hỏi, đủ 4 đáp án A-D hoặc đáp án đúng.`);
        return;
      }

      questions.push({
        id: makeId(),
        chapter: normalizeChapter(item.chapter, defaultChapter),
        question: qText,
        options: [opts[0], opts[1], opts[2], opts[3]],
        correctIndex: correct,
        explanation:
          String(item.explanation ?? '').trim() ||
          'Câu hỏi từ bộ đề tự nhập.',
        difficulty: normalizeDifficulty(item.difficulty),
        tags: Array.isArray(item.tags)
          ? item.tags.map(String)
          : [deckName || 'Tự nhập'],
        source: deckName || 'Bộ đề tự nhập',
        isCustom: true,
      });
    });
  } catch (err) {
    errors.push(
      `Lỗi cú pháp JSON: ${err instanceof Error ? err.message : 'Không hợp lệ'}`
    );
  }

  return { questions, errors };
}

/**
 * Parses CSV lines with quote awareness.
 * Expected columns: question,optionA,optionB,optionC,optionD,answer(A-D or 0-3),chapter(optional),explanation(optional),difficulty(optional)
 */
export function parseCsvQuestions(
  raw: string,
  defaultChapter: ChapterId,
  deckName: string
): ImportResult {
  const errors: string[] = [];
  const questions: Question[] = [];

  const rows: string[][] = [];
  let curField = '';
  let curRow: string[] = [];
  let inQuotes = false;

  const text = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        curField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        curField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        curRow.push(curField.trim());
        curField = '';
      } else if (ch === '\n') {
        curRow.push(curField.trim());
        if (curRow.some((cell) => cell !== '')) {
          rows.push(curRow);
        }
        curRow = [];
        curField = '';
      } else {
        curField += ch;
      }
    }
  }
  if (curField.length > 0 || curRow.length > 0) {
    curRow.push(curField.trim());
    if (curRow.some((cell) => cell !== '')) rows.push(curRow);
  }

  if (rows.length === 0) {
    return { questions: [], errors: ['File CSV trống.'] };
  }

  // Skip header if detected
  const firstLower = rows[0][0]?.toLowerCase() ?? '';
  const startIdx =
    firstLower.includes('question') || firstLower.includes('câu hỏi') ? 1 : 0;

  for (let r = startIdx; r < rows.length; r++) {
    const row = rows[r];
    if (row.length < 6) {
      errors.push(`Dòng ${r + 1}: Cần tối thiểu 6 cột (question, A, B, C, D, answer).`);
      continue;
    }
    const [q, a, b, c, d, ansRaw, chapRaw, expRaw, diffRaw] = row;
    const correct = parseCorrectIndex(ansRaw);
    if (!q || !a || !b || !c || !d || correct === null) {
      errors.push(`Dòng ${r + 1}: Thiếu nội dung hoặc đáp án đúng không hợp lệ (${ansRaw}).`);
      continue;
    }

    questions.push({
      id: makeId(),
      chapter: normalizeChapter(chapRaw, defaultChapter),
      question: q,
      options: [a, b, c, d],
      correctIndex: correct,
      explanation: expRaw || 'Câu hỏi nhập từ file CSV.',
      difficulty: normalizeDifficulty(diffRaw),
      tags: [deckName || 'CSV'],
      source: deckName || 'Bộ đề CSV',
      isCustom: true,
    });
  }

  return { questions, errors };
}

/**
 * Smart plain-text parser supporting common Vietnamese exam formats copied from Word/PDF:
 * Example:
 * Câu 1: Nội dung câu hỏi?
 * *A. Đáp án đúng (dấu * ở đầu)
 * B. Đáp án sai
 * C. Đáp án sai
 * D. Đáp án sai
 * Đáp án: A (nếu không dùng dấu *)
 * Giải thích: ... (không bắt buộc)
 */
export function parseSmartTextQuestions(
  raw: string,
  defaultChapter: ChapterId,
  deckName: string
): ImportResult {
  const errors: string[] = [];
  const questions: Question[] = [];

  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) {
    return { questions: [], errors: ['Chưa có nội dung văn bản để phân tích.'] };
  }

  interface Draft {
    question: string;
    options: Record<'A' | 'B' | 'C' | 'D', string>;
    correctLetter: 'A' | 'B' | 'C' | 'D' | null;
    explanation: string;
  }

  const drafts: Draft[] = [];
  let current: Draft | null = null;
  let lastOptionKey: 'A' | 'B' | 'C' | 'D' | null = null;

  const optionRegex = /^(\*)?\s*([ABCDabcd])[.)\]:]\s*(.+)$/;
  const answerRegex = /^(?:Đáp án|Dap an|Answer|Key|ĐA)\s*[:\-]?\s*([ABCDabcd])/i;
  const explainRegex = /^(?:Giải thích|Giai thich|Explanation|Note)\s*[:\-]\s*(.+)$/i;
  const questionPrefixRegex = /^(?:Câu|Cau|Question|Q)?\s*\d+\s*[:.)\-]\s*(.+)$/i;

  const flush = () => {
    if (current) drafts.push(current);
    current = null;
    lastOptionKey = null;
  };

  for (const line of lines) {
    const expMatch = line.match(explainRegex);
    if (expMatch && current) {
      current.explanation = expMatch[1].trim();
      lastOptionKey = null;
      continue;
    }

    const ansMatch = line.match(answerRegex);
    if (ansMatch && current) {
      current.correctLetter = ansMatch[1].toUpperCase() as 'A' | 'B' | 'C' | 'D';
      lastOptionKey = null;
      continue;
    }

    const optMatch = line.match(optionRegex);
    if (optMatch && current) {
      const hasStar = Boolean(optMatch[1]);
      const letter = optMatch[2].toUpperCase() as 'A' | 'B' | 'C' | 'D';
      const content = optMatch[3].trim();
      current.options[letter] = content;
      if (hasStar) current.correctLetter = letter;
      lastOptionKey = letter;
      continue;
    }

    const qMatch = line.match(questionPrefixRegex);
    if (qMatch) {
      flush();
      current = {
        question: qMatch[1].trim(),
        options: { A: '', B: '', C: '', D: '' },
        correctLetter: null,
        explanation: '',
      };
      continue;
    }

    // Continuation line or unnumbered question
    if (!current) {
      current = {
        question: line,
        options: { A: '', B: '', C: '', D: '' },
        correctLetter: null,
        explanation: '',
      };
    } else if (lastOptionKey) {
      current.options[lastOptionKey] += ' ' + line;
    } else if (
      current.options.A &&
      current.options.B &&
      current.options.C &&
      current.options.D
    ) {
      // Previous question already had 4 options, so this starts a new unnumbered question
      flush();
      current = {
        question: line,
        options: { A: '', B: '', C: '', D: '' },
        correctLetter: null,
        explanation: '',
      };
    } else {
      current.question += ' ' + line;
    }
  }
  flush();

  const letterToIdx: Record<'A' | 'B' | 'C' | 'D', 0 | 1 | 2 | 3> = {
    A: 0,
    B: 1,
    C: 2,
    D: 3,
  };

  drafts.forEach((d, idx) => {
    const { A, B, C, D } = d.options;
    if (!d.question || !A || !B || !C || !D) {
      errors.push(
        `Câu #${idx + 1} ("${d.question.slice(0, 40)}..."): Không nhận diện đủ 4 phương án A, B, C, D.`
      );
      return;
    }
    if (!d.correctLetter) {
      errors.push(
        `Câu #${idx + 1} ("${d.question.slice(0, 40)}..."): Chưa rõ đáp án đúng (hãy thêm "Đáp án: A" hoặc đặt dấu * trước đáp án đúng như "*A.").`
      );
      return;
    }

    questions.push({
      id: makeId(),
      chapter: defaultChapter,
      question: d.question,
      options: [A, B, C, D],
      correctIndex: letterToIdx[d.correctLetter],
      explanation: d.explanation || 'Câu hỏi nhập từ văn bản đề cương.',
      difficulty: 'medium',
      tags: [deckName || 'Văn bản'],
      source: deckName || 'Bộ đề tự nhập',
      isCustom: true,
    });
  });

  return { questions, errors };
}

export function exportQuestionsToJson(questions: Question[]): string {
  const clean = questions.map((q) => ({
    chapter: q.chapter,
    question: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    difficulty: q.difficulty,
    tags: q.tags ?? [],
  }));
  return JSON.stringify({ questions: clean }, null, 2);
}
