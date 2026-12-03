# NEU • Lịch Sử Đảng CSVN — Website Luyện Thi Cuối Kỳ (LLNL1107)

Website ôn tập và thi thử cuối kỳ môn **Lịch sử Đảng Cộng sản Việt Nam (học phần LLNL1107)** dành cho sinh viên **Đại học Kinh tế Quốc dân (NEU)**.

## Tính năng chính

- **Tổng quan & Lộ trình ôn tập (`Dashboard`)**
  - Theo dõi số câu đã làm, tỉ lệ chính xác, số câu trong sổ tay câu sai, điểm thi thử cao nhất và độ thành thạo theo từng chương (Chương mở đầu, Chương 1: 1930–1945, Chương 2: 1945–1975, Chương 3: 1975–nay).
  - Nút bắt đầu nhanh **Thi thử chuẩn NEU (60 câu • 50 phút)**.
- **Phòng thi thử chuẩn NEU (`ExamView`)**
  - Cấu hình chuẩn thi máy cuối kỳ NEU (**60 câu • 50 phút**), kèm các chế độ luyện tập (`40 câu • 35 phút`, `20 câu • 15 phút`) và tùy chỉnh phạm vi chương, nguồn đề, xáo trộn câu hỏi/đáp án.
  - Đồng hồ đếm ngược, bảng điều hướng câu hỏi, cắm cờ xem lại, phím tắt (`A–D` / `1–4` chọn đáp án, `←` / `→` chuyển câu, `F` cắm cờ).
  - Chấm điểm thang 10, thống kê kết quả theo từng chương và lọc xem lại chi tiết kèm giải thích.
- **Ôn tập theo Chương & Sổ tay câu sai (`PracticeView`)**
  - Lọc theo chương, nguồn đề, từ khóa, câu chưa làm, câu đã đánh dấu hoặc **Sổ tay câu sai**.
  - Hiển thị phản hồi đúng/sai tức thì kèm giải thích chi tiết.
- **Flashcards, Bảng Đại hội I–XIV & 200 câu đã thi (`FlashcardsView`)**
  - **28 thẻ Flashcard** 3D phân loại theo Đại hội Đảng, Hội nghị Trung ương, Văn kiện & Tác phẩm, Mốc lịch sử (hỗ trợ phím `Space` để lật).
  - **Bảng tổng hợp Đại hội I–XIV**: tóm tắt thời gian, địa điểm, người đứng đầu/Tổng Bí thư và nội dung trọng tâm từ Hội nghị thành lập Đảng (1930) đến **Đại hội XIV (01/2026)**.
  - **192 câu hỏi–đáp nhanh** trích xuất từ bộ 200 câu đã thi (`doc/200 cau.pdf`), có tìm kiếm, lọc theo chương và chế độ ẩn đáp án để tự nhẩm.
- **Ngân hàng câu hỏi & Import bộ đề (`BankImporterView`)**
  - Tích hợp sẵn **239 câu trắc nghiệm** (64 câu cốt lõi biên soạn theo giáo trình mới + 175 câu trích xuất từ `doc/tn c1.pdf`, `doc/tn c2.pdf`, `doc/tn c3.pdf`, `doc/leak4.pdf`).
  - Hỗ trợ nhập thêm câu hỏi từ **văn bản Word/PDF** (tự nhận diện `Câu 1:`, `A. B. C. D.`, `*A.` hoặc `Đáp án: A`, `Giải thích: ...`), **JSON**, **CSV**, thêm thủ công từng câu và xuất toàn bộ ra JSON.
- **Cộng đồng, Feedback câu hỏi & Đánh giá sao (`CommunityView` & `QuestionFeedbackPanel`)**
  - Thảo luận và báo lỗi trực tiếp dưới từng câu hỏi (*Sai đáp án*, *Đề chưa rõ*, *Lỗi chính tả*, *Thiếu giải thích*), tổng hợp tại **Trung tâm Feedback**.
  - **Nhóm chat 5 kênh** theo chuyên đề (`#chung-on-thi`, `#chuong-1`, `#chuong-2`, `#chuong-3`, `#chia-se-tai-lieu`), hỗ trợ trả lời trích dẫn, thả reaction và đính kèm câu hỏi từ ngân hàng đề.
  - **Đánh giá sao (1–5 ★)** kèm biểu đồ phân bố đánh giá và nhận xét sau mỗi bài thi.
  - Dữ liệu cá nhân và cộng đồng được lưu qua `localStorage` và đồng bộ tức thời giữa các tab trình duyệt bằng `BroadcastChannel`.
- **Trang Admin & Thống kê tiếp cận (`AdminView`, truy cập riêng qua `#/admin`)**
  - Ẩn hoàn toàn khỏi thanh điều hướng công khai của người dùng; quản trị viên truy cập trực tiếp qua đường dẫn riêng **`#/admin`** (hoặc `?admin=1`) và có thể cài đặt thêm **mã PIN bảo vệ**.
  - Theo dõi lượt truy cập, số phiên học, số lượt mở đề & hoàn thành bài thi, điểm trung bình, lượt ôn câu hỏi, phễu chuyển đổi người dùng, xu hướng 7 ngày, thiết bị/nguồn truy cập, phân tích học thuật theo chương, hàng đợi kiểm duyệt, nhật ký hoạt động và xuất báo cáo JSON.

## Công nghệ sử dụng

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (icons)
- Lưu trữ cục bộ (`localStorage`) & đồng bộ đa tab (`BroadcastChannel`)

## Cấu trúc thư mục

```text
d:\lsd
├── doc/                         # Tài liệu gốc (PDF, DOCX, PPTX) dùng để tham khảo & trích xuất đề
├── src/
│   ├── components/
│   │   ├── AdminView.tsx        # Trang Admin: thống kê truy cập, phễu tiếp cận, kiểm duyệt & PIN
│   │   ├── BankImporterView.tsx # Quản lý ngân hàng & Import Text/JSON/CSV
│   │   ├── CommunityView.tsx    # Nhóm chat, Đánh giá sao, Trung tâm Feedback
│   │   ├── Dashboard.tsx        # Trang tổng quan & lộ trình chương
│   │   ├── ExamView.tsx         # Phòng thi thử bấm giờ & chấm điểm
│   │   ├── FlashcardsView.tsx   # Flashcards 3D, Bảng Đại hội I–XIV, 200 câu đã thi
│   │   ├── HistoryView.tsx      # Lịch sử các lần thi thử
│   │   ├── Navbar.tsx           # Thanh điều hướng & chuyển giao diện Sáng/Tối
│   │   ├── PracticeView.tsx     # Ôn tập theo chương & sổ tay câu sai
│   │   ├── QuestionFeedbackPanel.tsx # Thảo luận & báo lỗi từng câu hỏi
│   │   └── StarRating.tsx       # Component đánh giá 1–5 sao
│   ├── data/
│   │   ├── chapters.ts          # Cấu trúc 4 chương chuẩn
│   │   ├── communitySeed.ts     # Dữ liệu mẫu khởi tạo cho chat, feedback, đánh giá
│   │   ├── docQuestions.ts      # 175 câu trắc nghiệm trích xuất từ doc/
│   │   ├── flashcards.ts        # 28 flashcards & Bảng Đại hội I–XIV
│   │   ├── questions.ts         # 64 câu trắc nghiệm cốt lõi (gồm Đại hội XIV)
│   │   └── quickFacts.ts        # 192 câu hỏi-đáp nhanh từ doc/200 cau.pdf
│   ├── utils/
│   │   ├── analytics.ts         # Ghi nhận telemetry truy cập, làm bài & đồng bộ đa tab
│   │   ├── communityStorage.ts  # Lưu & đồng bộ BroadcastChannel cộng đồng
│   │   ├── importer.ts          # Parser Smart Text, JSON, CSV & Export JSON
│   │   └── storage.ts           # Lưu câu hỏi tự nhập, lịch sử thi, tiến độ, theme
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Cài đặt & Chạy dự án

Yêu cầu: **Node.js** (khuyến nghị v20+ hoặc v24+).

```powershell
# 1. Cài đặt dependencies
npm.cmd install

# 2. Chạy môi trường phát triển (mặc định http://localhost:5173)
npm.cmd run dev

# 3. Kiểm tra TypeScript và build bản production (thư mục dist/)
npm.cmd run build

# 4. Xem trước bản production
npm.cmd run preview
```

*(Trên Windows PowerShell, nếu chính sách ExecutionPolicy chặn `npm.ps1`, hãy dùng `npm.cmd` và `npx.cmd` như trên).*
