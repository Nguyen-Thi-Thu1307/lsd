import React, { useState } from 'react';
import {
  Award,
  BookMarked,
  CheckCircle2,
  Flame,
  Lock,
  Play,
  Printer,
  Shield,
  Trophy,
  Unlock,
} from 'lucide-react';
import { StudentProfile } from '../types';
import {
  CHEAT_SHEET_TRAPS,
  RANK_TIERS,
  RewardSummary,
} from '../utils/rewards';

interface RewardsViewProps {
  profile: StudentProfile;
  rewards: RewardSummary;
  onStartChallengeExam: () => void;
  onGoPractice: () => void;
}

export const RewardsView: React.FC<RewardsViewProps> = ({
  profile,
  rewards,
  onStartChallengeExam,
  onGoPractice,
}) => {
  const [showCheatSheet, setShowCheatSheet] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const cheatSheetUnlocked = rewards.totalXp >= 100;
  const challengeUnlocked = rewards.totalXp >= 200;
  const certificateUnlocked =
    rewards.totalXp >= 400 || rewards.hasHighScore;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-xl border border-stone-200 border-t-4 border-t-amber-500 bg-white p-6 shadow-xs dark:border-stone-800 dark:border-t-amber-500 dark:bg-stone-900">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${rewards.rank.badgeCls}`}
              >
                <Trophy className="h-3.5 w-3.5" />
                Cấp {rewards.rank.level} • {rewards.rank.title}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-700 dark:bg-orange-950/50 dark:text-orange-300">
                <Flame className="h-3.5 w-3.5" />
                Chuỗi {rewards.currentStreak} ngày (Kỷ lục: {rewards.bestStreak})
              </span>
            </div>

            <h2 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
              Thành tích & Phần thưởng Ôn luyện
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Tích lũy điểm kinh nghiệm (XP) từ việc luyện câu hỏi, thi thử, thuộc Flashcard và đóng góp cho cộng đồng để mở khóa các đặc quyền học tập.
            </p>
          </div>

          {/* XP Box */}
          <div className="w-full shrink-0 rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-700 dark:bg-stone-800/60 lg:w-80">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Tổng điểm tích lũy
              </span>
              <span className="text-2xl font-extrabold text-red-800 dark:text-red-400">
                {rewards.totalXp} XP
              </span>
            </div>

            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-xs text-stone-600 dark:text-stone-300">
                <span>
                  {rewards.nextRank
                    ? `Lên ${rewards.nextRank.title}`
                    : 'Đã đạt cấp bậc tối đa'}
                </span>
                <span className="font-bold">
                  {rewards.nextRank ? `còn ${rewards.xpToNext} XP` : '100%'}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700">
                <div
                  className="h-full rounded-full bg-red-700 transition-all duration-500"
                  style={{ width: `${rewards.rankProgressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* XP Rules & Breakdown */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4 text-xs dark:border-stone-800 sm:grid-cols-5">
          <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800/50">
            <div className="text-stone-500">Câu đúng (+10 XP)</div>
            <div className="mt-0.5 font-bold text-stone-900 dark:text-white">
              +{rewards.xpBreakdown.correctAnswersXp} XP
            </div>
          </div>
          <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800/50">
            <div className="text-stone-500">Nộp bài thi (+50 XP)</div>
            <div className="mt-0.5 font-bold text-stone-900 dark:text-white">
              +{rewards.xpBreakdown.examsXp} XP
            </div>
          </div>
          <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800/50">
            <div className="text-stone-500">Điểm ≥ 8.5 (+40 XP)</div>
            <div className="mt-0.5 font-bold text-stone-900 dark:text-white">
              +{rewards.xpBreakdown.highScoreBonusXp} XP
            </div>
          </div>
          <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800/50">
            <div className="text-stone-500">Flashcard (+15 XP)</div>
            <div className="mt-0.5 font-bold text-stone-900 dark:text-white">
              +{rewards.xpBreakdown.flashcardsXp} XP
            </div>
          </div>
          <div className="rounded-lg bg-stone-50 p-2.5 dark:bg-stone-800/50">
            <div className="text-stone-500">Cộng đồng (+20 XP)</div>
            <div className="mt-0.5 font-bold text-stone-900 dark:text-white">
              +{rewards.xpBreakdown.communityXp} XP
            </div>
          </div>
        </div>
      </section>

      {/* Rank Ladder */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
        <h3 className="text-base font-bold text-stone-900 dark:text-white">
          Lộ trình Cấp bậc Danh hiệu NEU
        </h3>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {RANK_TIERS.map((tier) => {
            const reached = rewards.totalXp >= tier.minXp;
            const isCurrent = rewards.rank.level === tier.level;
            return (
              <div
                key={tier.level}
                className={`rounded-xl border p-3 text-xs transition-colors ${
                  isCurrent
                    ? 'border-red-700 bg-red-50/60 dark:border-red-500 dark:bg-red-950/30'
                    : reached
                      ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                      : 'border-stone-200 bg-stone-50/50 opacity-70 dark:border-stone-800 dark:bg-stone-800/30'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>Cấp {tier.level}</span>
                  <span>{tier.minXp} XP</span>
                </div>
                <div className="mt-1 font-semibold text-stone-900 dark:text-white">
                  {tier.title}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Unlockable Academic Rewards */}
      <section className="space-y-3">
        <div>
          <h3 className="font-serif-heading text-lg font-bold text-stone-900 dark:text-white">
            Phần thưởng mở khóa theo mốc chăm chỉ
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Tài liệu và quyền lợi học tập mở khóa trực tiếp khi bạn đạt đủ XP hoặc thành tích.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Reward 1: Community Title Badge */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Unlock className="h-3.5 w-3.5" />
                  Đã kích hoạt (0+ XP)
                </span>
                <Shield className="h-4 w-4 text-stone-400" />
              </div>
              <h4 className="text-base font-bold text-stone-900 dark:text-white">
                Danh hiệu học thuật trên Nhóm chat Cộng đồng
              </h4>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                Cấp bậc hiện tại của bạn tự động hiển thị cạnh tên khi trao đổi và đánh giá sao cùng các sinh viên khác.
              </p>
            </div>
            <div className="mt-4 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-800/60">
              Hiển thị:{' '}
              <strong className="text-stone-900 dark:text-white">
                {profile.name}
              </strong>{' '}
              <span
                className={`ml-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${rewards.rank.badgeCls}`}
              >
                {rewards.rank.title}
              </span>
            </div>
          </div>

          {/* Reward 2: Cheat Sheet */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                {cheatSheetUnlocked ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <Unlock className="h-3.5 w-3.5" />
                    Đã mở khóa
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    <Lock className="h-3.5 w-3.5" />
                    Mở khóa tại 100 XP ({rewards.totalXp}/100)
                  </span>
                )}
                <BookMarked className="h-4 w-4 text-red-700 dark:text-red-400" />
              </div>
              <h4 className="text-base font-bold text-stone-900 dark:text-white">
                Bí kíp cấp tốc: 7 Cái bẫy kinh điển trong đề NEU
              </h4>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                Bảng đối chiếu nhanh các cặp mốc hay bị tráo đổi nhất (Cương lĩnh vs Luận cương, HNTW 6 vs 8, Khoán 100 vs Khoán 10, Đại hội XIII vs XIV).
              </p>
            </div>
            <div className="mt-4">
              {cheatSheetUnlocked ? (
                <button
                  type="button"
                  onClick={() => setShowCheatSheet((v) => !v)}
                  className="w-full rounded-lg bg-red-800 px-4 py-2 text-xs font-bold text-white hover:bg-red-900"
                >
                  {showCheatSheet ? 'Ẩn Bí kíp cấp tốc' : 'Mở xem Bí kíp cấp tốc'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onGoPractice}
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                >
                  Ôn thêm {100 - rewards.totalXp} XP để mở khóa
                </button>
              )}
            </div>
          </div>

          {/* Reward 3: Challenge Exam */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                {challengeUnlocked ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <Unlock className="h-3.5 w-3.5" />
                    Đã mở khóa
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    <Lock className="h-3.5 w-3.5" />
                    Mở khóa tại 200 XP ({rewards.totalXp}/200)
                  </span>
                )}
                <Trophy className="h-4 w-4 text-amber-600" />
              </div>
              <h4 className="text-base font-bold text-stone-900 dark:text-white">
                Đề Thử Thách &quot;Săn Điểm A+&quot; (30 câu • 20 phút)
              </h4>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                Bài thi thử áp lực thời gian cao (40 giây/câu) rèn phản xạ nhanh cho kỳ thi máy 60 câu / 50 phút.
              </p>
            </div>
            <div className="mt-4">
              {challengeUnlocked ? (
                <button
                  type="button"
                  onClick={onStartChallengeExam}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Vào thi Thử Thách A+ ngay</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onGoPractice}
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                >
                  Cần thêm {200 - rewards.totalXp} XP để mở khóa
                </button>
              )}
            </div>
          </div>

          {/* Reward 4: Certificate */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                {certificateUnlocked ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <Unlock className="h-3.5 w-3.5" />
                    Đã mở khóa
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    <Lock className="h-3.5 w-3.5" />
                    400 XP hoặc thi đạt ≥ 8.5/10
                  </span>
                )}
                <Award className="h-4 w-4 text-red-700 dark:text-red-400" />
              </div>
              <h4 className="text-base font-bold text-stone-900 dark:text-white">
                Chứng nhận Hoàn thành Ôn luyện LLNL1107
              </h4>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                Chứng nhận cá nhân hóa theo tên sinh viên, khóa học, cấp bậc và điểm thi cao nhất (có thể in hoặc lưu PDF).
              </p>
            </div>
            <div className="mt-4">
              {certificateUnlocked ? (
                <button
                  type="button"
                  onClick={() => setShowCertificate((v) => !v)}
                  className="w-full rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-400"
                >
                  {showCertificate
                    ? 'Đóng Chứng nhận'
                    : 'Xem & In Chứng nhận'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onGoPractice}
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                >
                  Đạt 400 XP hoặc 8.5+ điểm thi để mở khóa
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Expanded Cheat Sheet */}
        {cheatSheetUnlocked && showCheatSheet && (
          <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-5 dark:border-amber-900/60 dark:bg-amber-950/20">
            <h4 className="font-serif-heading text-base font-bold text-stone-900 dark:text-white">
              Bí kíp cấp tốc: 7 Cái bẫy kinh điển trong đề thi NEU
            </h4>
            <div className="mt-3 divide-y divide-amber-200/70 dark:divide-amber-900/40">
              {CHEAT_SHEET_TRAPS.map((item) => (
                <div key={item.topic} className="py-3 text-xs">
                  <div className="font-bold text-red-800 dark:text-red-300">
                    {item.topic}
                  </div>
                  <p className="mt-1 font-medium text-stone-800 dark:text-stone-200">
                    {item.fact}
                  </p>
                  <p className="mt-0.5 text-amber-900 dark:text-amber-300">
                    Lưu ý bẫy: {item.trap}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expanded Printable Certificate */}
        {certificateUnlocked && showCertificate && (
          <div className="rounded-xl border-2 border-amber-500 bg-white p-8 text-center shadow-sm dark:bg-stone-900">
            <div className="mx-auto max-w-xl space-y-3 border border-stone-200 p-6 dark:border-stone-700">
              <div className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-400">
                Cổng Luyện Thi Cuối Kỳ • Đại học Kinh tế Quốc dân (NEU)
              </div>
              <h4 className="font-serif-heading text-2xl font-bold text-stone-900 dark:text-white">
                CHỨNG NHẬN HOÀN THÀNH ÔN LUYỆN
              </h4>
              <p className="text-xs text-stone-500">
                Học phần: Lịch sử Đảng Cộng sản Việt Nam (LLNL1107)
              </p>
              <div className="py-2">
                <div className="text-xl font-extrabold text-red-800 dark:text-red-300">
                  {profile.name}
                </div>
                <div className="text-xs text-stone-500">{profile.cohort}</div>
              </div>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                Đã tích lũy <strong>{rewards.totalXp} XP</strong>, đạt danh hiệu{' '}
                <strong>{rewards.rank.title}</strong>, mở khóa{' '}
                <strong>{rewards.unlockedBadgeCount}/8</strong> huy hiệu thành
                tựu với điểm thi thử cao nhất{' '}
                <strong>{rewards.bestExamScore || '—'}/10</strong>.
              </p>
              <div className="pt-3 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>In / Lưu PDF Chứng nhận</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Achievement Badges Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif-heading text-lg font-bold text-stone-900 dark:text-white">
            Bộ huy hiệu thành tựu ({rewards.unlockedBadgeCount}/{rewards.badges.length})
          </h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rewards.badges.map((badge) => (
            <div
              key={badge.id}
              className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                badge.unlocked
                  ? 'border-amber-300 bg-amber-50/40 dark:border-amber-800 dark:bg-amber-950/20'
                  : 'border-stone-200 bg-white opacity-80 dark:border-stone-800 dark:bg-stone-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      badge.unlocked
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-stone-100 text-stone-400 dark:bg-stone-800'
                    }`}
                  >
                    {badge.unlocked ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </span>
                  <span className="text-[11px] font-bold text-stone-500">
                    +{badge.xpBonus} XP
                  </span>
                </div>
                <h4 className="mt-3 text-sm font-bold text-stone-900 dark:text-white">
                  {badge.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {badge.description}
                </p>
              </div>

              <div className="mt-4">
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <span className="text-stone-500">{badge.progressText}</span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">
                    {badge.progressPct}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                  <div
                    className={`h-full rounded-full ${
                      badge.unlocked ? 'bg-amber-500' : 'bg-red-700'
                    }`}
                    style={{ width: `${badge.progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
