import React from 'react';
import {
  BookOpen,
  Clock,
  Database,
  GraduationCap,
  History,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sun,
  Trophy,
} from 'lucide-react';
import { TabId } from '../types';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  mistakeCount: number;
  totalQuestions: number;
  pendingReports: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  examInProgress: boolean;
}

const NAV_ITEMS: {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Tổng quan', shortLabel: 'Tổng quan', icon: LayoutDashboard },
  { id: 'exam', label: 'Thi thử NEU', shortLabel: 'Thi thử', icon: Clock },
  { id: 'practice', label: 'Ôn theo chương', shortLabel: 'Ôn tập', icon: BookOpen },
  { id: 'flashcards', label: 'Flashcards & Đại hội', shortLabel: 'Flashcards', icon: Layers },
  { id: 'bank', label: 'Ngân hàng & Import', shortLabel: 'Import đề', icon: Database },
  { id: 'community', label: 'Cộng đồng & Đánh giá', shortLabel: 'Cộng đồng', icon: MessageSquare },
  { id: 'history', label: 'Lịch sử thi', shortLabel: 'Lịch sử', icon: History },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  mistakeCount,
  totalQuestions,
  pendingReports,
  theme,
  onToggleTheme,
  examInProgress,
}) => {
  return (
    <header className="z-40 border-b border-stone-200/80 bg-white/95 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/95 xl:sticky xl:top-0 print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className="flex min-w-0 items-center gap-2.5 text-left transition-opacity hover:opacity-90 sm:gap-3"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-700 to-red-900 text-amber-200 shadow-sm ring-1 ring-red-800/20 sm:h-10 sm:w-10">
            <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-serif-heading truncate whitespace-nowrap text-sm font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-lg">
                NEU • Lịch Sử Đảng
              </span>
              <span className="hidden whitespace-nowrap rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-800 dark:bg-red-950/70 dark:text-red-300 2xl:inline-block">
                LLNL1107
              </span>
            </div>
            <p className="hidden whitespace-nowrap text-xs text-stone-500 dark:text-stone-400 2xl:block">
              Cổng ôn thi cuối kỳ — Đại học Kinh tế Quốc dân
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-xs font-medium transition-all xl:px-2.5 xl:text-[13px] ${
                  isActive
                    ? 'bg-red-700 text-white shadow-sm'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800/80 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="2xl:hidden">{item.shortLabel}</span>
                <span className="hidden 2xl:inline">{item.label}</span>
                {item.id === 'practice' && mistakeCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                    }`}
                  >
                    {mistakeCount}
                  </span>
                )}
                {item.id === 'bank' && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    {totalQuestions}
                  </span>
                )}
                {item.id === 'exam' && examInProgress && (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-amber-300" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectTab('rewards')}
            title="Thành tích & Phần thưởng chăm chỉ"
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              activeTab === 'rewards'
                ? 'border-amber-500 bg-amber-400 text-stone-950'
                : 'border-stone-200 bg-stone-50 text-amber-600 hover:bg-amber-50 dark:border-stone-800 dark:bg-stone-900 dark:text-amber-400 dark:hover:bg-stone-800'
            }`}
          >
            <Trophy className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('admin')}
            title="Trang Admin & Thống kê truy cập"
            className={`relative inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 text-xs font-bold transition-colors ${
              activeTab === 'admin'
                ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
                : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-red-600 dark:text-red-400" />
            <span className="hidden sm:inline">Admin</span>
            {pendingReports > 0 && (
              <span className="rounded-full bg-amber-400 px-1.5 py-0.2 text-[10px] font-extrabold text-stone-950">
                {pendingReports}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'light' ? 'Chuyển giao diện tối' : 'Chuyển giao diện sáng'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-600 transition-colors hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-amber-400" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet wrapped multi-line navigation inside header (no horizontal swipe) */}
      <div className="flex flex-wrap gap-1.5 border-t border-stone-100 px-3 py-2 dark:border-stone-800/80 sm:px-6 xl:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-red-700 text-white'
                  : 'bg-stone-100 text-stone-600 dark:bg-stone-900 dark:text-stone-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.shortLabel}</span>
              {item.id === 'practice' && mistakeCount > 0 && (
                <span className="rounded-full bg-amber-500/20 px-1 text-[10px] font-bold">
                  {mistakeCount}
                </span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => onSelectTab('rewards')}
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
            activeTab === 'rewards'
              ? 'bg-amber-400 font-bold text-stone-950'
              : 'bg-stone-100 text-stone-600 dark:bg-stone-900 dark:text-stone-300'
          }`}
        >
          <Trophy className="h-3.5 w-3.5" />
          <span>Phần thưởng</span>
        </button>
      </div>
    </header>
  );
};
