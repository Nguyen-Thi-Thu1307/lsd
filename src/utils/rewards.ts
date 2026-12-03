import { CommunityState, ExamAttempt, UserProgress } from '../types';

export interface RankTier {
  level: number;
  title: string;
  minXp: number;
  badgeCls: string;
}

export const RANK_TIERS: RankTier[] = [
  {
    level: 1,
    title: 'Tân binh Sử Đảng',
    minXp: 0,
    badgeCls: 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300',
  },
  {
    level: 2,
    title: 'Học viên Chăm chỉ',
    minXp: 100,
    badgeCls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  {
    level: 3,
    title: 'Chiến sĩ Lịch sử',
    minXp: 300,
    badgeCls: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
  },
  {
    level: 4,
    title: 'Kiện tướng Ôn thi',
    minXp: 600,
    badgeCls: 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200',
  },
  {
    level: 5,
    title: 'Học giả Kinh tế Quốc dân',
    minXp: 1000,
    badgeCls: 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300',
  },
  {
    level: 6,
    title: 'Thủ khoa Học phần A+',
    minXp: 1600,
    badgeCls: 'bg-red-800 text-amber-200 dark:bg-red-700 dark:text-amber-100',
  },
];

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  progressText: string;
  progressPct: number;
  unlocked: boolean;
  xpBonus: number;
}

export interface RewardSummary {
  totalXp: number;
  xpBreakdown: {
    correctAnswersXp: number;
    examsXp: number;
    highScoreBonusXp: number;
    flashcardsXp: number;
    communityXp: number;
  };
  rank: RankTier;
  nextRank: RankTier | null;
  xpToNext: number;
  rankProgressPct: number;
  currentStreak: number;
  bestStreak: number;
  badges: BadgeItem[];
  unlockedBadgeCount: number;
  bestExamScore: number;
  hasFullExam: boolean;
  hasHighScore: boolean;
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computeStreaks(activeDates: string[]): {
  currentStreak: number;
  bestStreak: number;
} {
  if (activeDates.length === 0) return { currentStreak: 0, bestStreak: 0 };
  const uniqueSorted = Array.from(new Set(activeDates)).sort();

  const toDayNum = (isoDate: string) => {
    const [y, m, d] = isoDate.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  };

  const dayNums = uniqueSorted.map(toDayNum);
  let best = 1;
  let run = 1;
  for (let i = 1; i < dayNums.length; i++) {
    if (dayNums[i] === dayNums[i - 1] + 1) {
      run++;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }

  const todayNum = toDayNum(getTodayKey());
  const lastDay = dayNums[dayNums.length - 1];
  if (todayNum - lastDay > 1) {
    return { currentStreak: 0, bestStreak: best };
  }

  let current = 1;
  for (let i = dayNums.length - 1; i > 0; i--) {
    if (dayNums[i] - dayNums[i - 1] === 1) {
      current++;
    } else {
      break;
    }
  }
  return { currentStreak: current, bestStreak: Math.max(best, current) };
}

export function computeRewardSummary(
  progress: UserProgress,
  history: ExamAttempt[],
  community: CommunityState,
  userId: string
): RewardSummary {
  const correctCount = progress.correctIds.length;
  const answeredCount = progress.answeredIds.length;
  const masteredFlashcards = progress.masteredFlashcardIds.length;
  const examCount = history.length;
  const highScoreCount = history.filter((h) => h.score10 >= 8.5).length;
  const bestExamScore =
    history.length > 0 ? Math.max(...history.map((h) => h.score10)) : 0;
  const hasFullExam = history.some((h) => h.totalQuestions >= 60);
  const hasHighScore = highScoreCount > 0;

  const userCommunityActions =
    community.messages.filter((m) => m.authorId === userId).length +
    community.comments.filter((c) => c.authorId === userId).length +
    community.reviews.filter((r) => r.authorId === userId).length +
    community.reports.filter((r) => r.authorId === userId).length;

  const correctAnswersXp = correctCount * 10;
  const examsXp = examCount * 50;
  const highScoreBonusXp = highScoreCount * 40;
  const flashcardsXp = masteredFlashcards * 15;
  const communityXp = Math.min(200, userCommunityActions * 20);

  const totalXp =
    correctAnswersXp +
    examsXp +
    highScoreBonusXp +
    flashcardsXp +
    communityXp;

  let rankIdx = 0;
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (totalXp >= RANK_TIERS[i].minXp) {
      rankIdx = i;
      break;
    }
  }
  const rank = RANK_TIERS[rankIdx];
  const nextRank =
    rankIdx < RANK_TIERS.length - 1 ? RANK_TIERS[rankIdx + 1] : null;
  const xpToNext = nextRank ? Math.max(0, nextRank.minXp - totalXp) : 0;
  const rankProgressPct = nextRank
    ? Math.min(
        100,
        Math.round(
          ((totalXp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100
        )
      )
    : 100;

  const { currentStreak, bestStreak } = computeStreaks(progress.activeDates);

  const badges: BadgeItem[] = [
    {
      id: 'b-starter',
      title: 'Khởi động thần tốc',
      description: 'Luyện tập ít nhất 10 câu hỏi trong ngân hàng đề.',
      progressText: `${Math.min(answeredCount, 10)}/10 câu`,
      progressPct: Math.min(100, Math.round((answeredCount / 10) * 100)),
      unlocked: answeredCount >= 10,
      xpBonus: 25,
    },
    {
      id: 'b-correct-50',
      title: 'Cày đề bền bỉ',
      description: 'Trả lời đúng tích lũy từ 50 câu hỏi trở lên.',
      progressText: `${Math.min(correctCount, 50)}/50 câu đúng`,
      progressPct: Math.min(100, Math.round((correctCount / 50) * 100)),
      unlocked: correctCount >= 50,
      xpBonus: 50,
    },
    {
      id: 'b-correct-120',
      title: 'Bách chiến bách thắng',
      description: 'Trả lời đúng tích lũy từ 120 câu hỏi trong ngân hàng.',
      progressText: `${Math.min(correctCount, 120)}/120 câu đúng`,
      progressPct: Math.min(100, Math.round((correctCount / 120) * 100)),
      unlocked: correctCount >= 120,
      xpBonus: 100,
    },
    {
      id: 'b-exam-60',
      title: 'Sát thủ đề 60 câu',
      description: 'Hoàn thành trọn vẹn 1 đề thi thử chuẩn NEU (60 câu).',
      progressText: hasFullExam ? 'Đã hoàn thành' : '0/1 đề 60 câu',
      progressPct: hasFullExam ? 100 : 0,
      unlocked: hasFullExam,
      xpBonus: 60,
    },
    {
      id: 'b-grade-a',
      title: 'Bảng vàng Điểm A+',
      description: 'Đạt từ 8.5/10 điểm trở lên trong một bài thi thử.',
      progressText: hasHighScore
        ? `Cao nhất: ${bestExamScore}/10`
        : `Cao nhất: ${bestExamScore || 0}/8.5`,
      progressPct: Math.min(100, Math.round((bestExamScore / 8.5) * 100)),
      unlocked: hasHighScore,
      xpBonus: 80,
    },
    {
      id: 'b-flash-15',
      title: 'Bậc thầy Đại hội',
      description: 'Đánh dấu thuộc từ 15 thẻ Flashcard mốc lịch sử & Đại hội.',
      progressText: `${Math.min(masteredFlashcards, 15)}/15 thẻ`,
      progressPct: Math.min(100, Math.round((masteredFlashcards / 15) * 100)),
      unlocked: masteredFlashcards >= 15,
      xpBonus: 50,
    },
    {
      id: 'b-clean-mistakes',
      title: 'Sạch bóng câu sai',
      description: 'Làm từ 20 câu trở lên và xử lý hết Sổ tay câu sai về 0.',
      progressText:
        answeredCount >= 20 && progress.mistakeIds.length === 0
          ? 'Đã sạch sổ sai'
          : `Còn ${progress.mistakeIds.length} câu sai`,
      progressPct:
        answeredCount >= 20 && progress.mistakeIds.length === 0
          ? 100
          : answeredCount >= 20
            ? 50
            : Math.round((answeredCount / 20) * 50),
      unlocked: answeredCount >= 20 && progress.mistakeIds.length === 0,
      xpBonus: 60,
    },
    {
      id: 'b-community',
      title: 'Cộng tác viên NEU',
      description: 'Đóng góp thảo luận, đánh giá hoặc feedback câu hỏi.',
      progressText: `${Math.min(userCommunityActions, 1)}/1 đóng góp`,
      progressPct: userCommunityActions >= 1 ? 100 : 0,
      unlocked: userCommunityActions >= 1,
      xpBonus: 30,
    },
  ];

  return {
    totalXp,
    xpBreakdown: {
      correctAnswersXp,
      examsXp,
      highScoreBonusXp,
      flashcardsXp,
      communityXp,
    },
    rank,
    nextRank,
    xpToNext,
    rankProgressPct,
    currentStreak,
    bestStreak,
    badges,
    unlockedBadgeCount: badges.filter((b) => b.unlocked).length,
    bestExamScore,
    hasFullExam,
    hasHighScore,
  };
}

export const CHEAT_SHEET_TRAPS: {
  topic: string;
  fact: string;
  trap: string;
}[] = [
  {
    topic: 'Ngày thành lập Đảng vs Kỷ niệm',
    fact: 'Hội nghị hợp nhất họp từ 6/1 – 7/2/1930; Đại hội III (1960) lấy ngày 3/2 hằng năm làm ngày kỷ niệm.',
    trap: 'Hay nhầm ngày họp hội nghị (6/1) với ngày kỷ niệm chính thức (3/2).',
  },
  {
    topic: 'Cương lĩnh 2/1930 vs Luận cương 10/1930',
    fact: 'Cương lĩnh 2/1930 (Nguyễn Ái Quốc) đặt giải phóng dân tộc lên hàng đầu; Luận cương 10/1930 (Trần Phú) nặng về đấu tranh giai cấp & ruộng đất.',
    trap: 'Hay hỏi văn kiện nào đánh giá đúng thái độ các giai cấp ngoài công - nông -> Cương lĩnh 2/1930.',
  },
  {
    topic: 'HNTW 6 (11/1939) vs HNTW 8 (5/1941)',
    fact: 'HNTW 6 (Nguyễn Văn Cừ) MỞ ĐẦU chuyển hướng chiến lược; HNTW 8 (Nguyễn Ái Quốc) HOÀN CHỈNH chuyển hướng & lập Việt Minh.',
    trap: 'Đề hay đảo hai cụm "mở đầu" và "hoàn chỉnh".',
  },
  {
    topic: 'Vai trò 2 miền tại Đại hội III (9/1960)',
    fact: 'Miền Bắc (CM XHCN): QUYẾT ĐỊNH NHẤT; Miền Nam (CM DTDCND): QUYẾT ĐỊNH TRỰC TIẾP.',
    trap: 'Cẩn thận bị đảo "quyết định nhất" với "quyết định trực tiếp".',
  },
  {
    topic: 'Khoán 100 (1981) vs Khoán 10 (1988)',
    fact: 'Chỉ thị 100 (1/1981): Khoán sản phẩm đến nhóm và người lao động; Nghị quyết 10 (4/1988): Giao quyền tự chủ cho hộ gia đình xã viên -> 1989 xuất khẩu gạo.',
    trap: 'Đổi tên "Chỉ thị 100" thành "Nghị quyết 10" và mốc năm 1981 vs 1988.',
  },
  {
    topic: 'Đại hội VII (1991) vs VIII (1996) vs IX (2001)',
    fact: 'ĐH VII: Cương lĩnh 1991 & lần đầu nêu Tư tưởng HCM; ĐH VIII: Ra khỏi khủng hoảng, đẩy mạnh CNH-HĐH; ĐH IX: Xác lập KTTT định hướng XHCN.',
    trap: 'Nhầm lẫn giữa các dấu mốc chuyển giai đoạn sau Đổi mới.',
  },
  {
    topic: 'Đại hội XIII (2021) vs Đại hội XIV (1/2026)',
    fact: 'ĐH XIII: 3 mốc 2025–2030–2045 (TBT Nguyễn Phú Trọng); ĐH XIV (1/2026): Kỷ nguyên vươn mình của dân tộc, Tổng kết 40 năm Đổi mới, Tinh gọn bộ máy NQ18, Tăng trưởng 2 con số (TBT Tô Lâm).',
    trap: 'Phân biệt phương châm ĐH XIV: "Đoàn kết - Tự chủ - Kỷ cương - Đột phá - Phát triển".',
  },
];
