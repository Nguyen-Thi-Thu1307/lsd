# AGENT.md — Project Guide for AI Coding Agents

## 1. Project Identity & Purpose
- **App**: NEU Lịch Sử Đảng CSVN (`LLNL1107`) final exam prep web application for National Economics University (NEU) students.
- **Language**: Vietnamese UI, historical content based on the Vietnamese Ministry of Education & Training curriculum (including **Đại hội XIV — 01/2026**).
- **Architecture**: Pure client-side SPA built with **React 19**, **TypeScript** (`strict: true`), **Vite 6**, **Tailwind CSS v4** (`@tailwindcss/vite`), and **Lucide React**.
- **Persistence**: Browser `localStorage` for user progress, custom imported questions, exam history, theme, profile, and community data, plus `BroadcastChannel` (`neu_lsd_community_sync_v1`) for real-time cross-tab synchronization.

## 2. Commands & Environment Notes (Windows PowerShell)
- Always prefer `npm.cmd` / `npx.cmd` on this Windows machine because PowerShell ExecutionPolicy blocks `npm.ps1`.
- **Install**: `npm.cmd install`
- **Dev server**: `npm.cmd run dev` (or `npx.cmd vite --port 5173 --strictPort`)
- **Typecheck + Production Build**: `npm.cmd run build` (runs `tsc -b && vite build`)
- **Preview Build**: `npm.cmd run preview`

## 3. Repository Structure
- `src/types.ts` — Shared TypeScript interfaces (`Question`, `ChapterId`, `ExamConfig`, `ExamAttempt`, `Flashcard`, `CongressSummary`, `CommunityState`, `StudentProfile`, etc.).
- `src/App.tsx` — Top-level state container, `localStorage` persistence effects, `BroadcastChannel` sync, and tab routing (`dashboard`, `exam`, `practice`, `flashcards`, `bank`, `community`, `history`).
- `src/data/`:
  - `chapters.ts` — Chapter metadata (`chuong-0` to `chuong-3`).
  - `questions.ts` — Core curated MCQs (`CORE_QUESTIONS`, currently 64 items including Đại hội XIV).
  - `docQuestions.ts` — 175 verified MCQs extracted from `doc/tn c1.pdf`, `doc/tn c2.pdf`, `doc/tn c3.pdf`, `doc/leak4.pdf`.
  - `flashcards.ts` — 28 flashcards (`FLASHCARDS`) and 15 congress table entries (`CONGRESS_SUMMARIES` from 1930 through Đại hội XIV).
  - `quickFacts.ts` — 192 quick Q&A recall items (`QUICK_FACTS`) extracted from `doc/200 cau.pdf`.
  - `communitySeed.ts` — Initial community chat messages, reviews, comments, and reports.
- `src/components/`:
  - `Navbar.tsx` — Responsive top navigation (single-row at `lg+`, compact labels below `2xl` to prevent horizontal overflow at `1280px`) and light/dark theme toggle.
  - `Dashboard.tsx` — Stats KPIs, chapter mastery cards, community rating summary, and quick-start CTA (`60 câu • 50p`).
  - `ExamView.tsx` — Exam configurator (default NEU final format: **60 questions / 50 minutes**), live timer simulator with keyboard shortcuts (`A–D`/`1–4`, `←`/`→`, `F`), result grader (10-point scale), post-exam quick star rating, and answer review with inline feedback.
  - `PracticeView.tsx` — Filterable chapter/mistake/bookmark practice mode with instant feedback and `QuestionFeedbackPanel`.
  - `FlashcardsView.tsx` — 3D flip flashcards, **Bảng Đại hội I–XIV**, and **200 câu đã thi** quick-recall mode.
  - `BankImporterView.tsx` — Question bank explorer, manual add form, and Smart Text / JSON / CSV importer & JSON exporter.
  - `CommunityView.tsx` — Multi-channel study group chat (with question attachment & reactions), 5-star review system with histogram, and Question Feedback Center.
  - `QuestionFeedbackPanel.tsx` & `StarRating.tsx` — Reusable per-question discussion/report panel and star rating widget.
  - `HistoryView.tsx` — Saved exam attempts list and detailed answer inspection.
  - `AdminView.tsx` — Admin analytics dashboard accessed via dedicated private route `#/admin` or `?admin=1` (hidden from public student Navbar; includes visits, sessions, exam start/complete funnel, 7-day trend chart, academic chapter/missed-question stats, moderation queue, live activity log, optional PIN lock, demo preview toggle, and JSON report export).
- `src/utils/`:
  - `analytics.ts` — Session/device/referrer detection and `BroadcastChannel` (`neu_lsd_analytics_sync_v1`) telemetry store.
  - `storage.ts` — Versioned `localStorage` helpers (`neu_lsd_*_v1`).
  - `communityStorage.ts` — Profile & community storage + `BroadcastChannel` channel name.
  - `importer.ts` — Parsers (`parseSmartTextQuestions`, `parseJsonQuestions`, `parseCsvQuestions`, `exportQuestionsToJson`).
- `doc/` — Raw reference materials (PDF, DOCX, PPTX). Treat as read-only source documents; do not edit them directly.

## 4. Coding Conventions & Invariants
1. **Strict TypeScript**: `tsconfig.app.json` enforces `strict: true`, `noUnusedLocals: true`, and `noUnusedParameters: true`. Always run `npm.cmd run build` after changes to verify `tsc -b` passes cleanly.
2. **Question Data Contract**:
   - Every `Question` must have `options` as an exact 4-element tuple `[string, string, string, string]` and `correctIndex` in `0 | 1 | 2 | 3`.
   - Do not include `A. ` / `B. ` prefixes inside `options` strings because the UI prepends option letters and supports option shuffling.
3. **NEU Exam Standard**:
   - The default final exam preset is **60 questions in 50 minutes**.
   - Congress coverage spans **Hội nghị thành lập (1930) through Đại hội XIV (01/2026)**.
4. **Responsive Navbar**:
   - Keep `whitespace-nowrap` and compact labels below `2xl` in `Navbar.tsx` so all 7 tabs and the theme toggle fit on one row at `1280×800` with zero horizontal overflow.
5. **Dark Mode**:
   - Tailwind v4 uses `@custom-variant dark (&:where(.dark, .dark *));` in `src/index.css`. Provide `dark:` utility variants for any new UI surfaces.
6. **Honesty in Persistence**:
   - Community chat, reviews, and reports currently run client-side (`localStorage` + `BroadcastChannel`). Never claim remote/cloud multi-device sync unless a real backend is added.
