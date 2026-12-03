import { CommunityState } from '../types';

export const AVATAR_COLORS = [
  'bg-red-700',
  'bg-amber-600',
  'bg-emerald-700',
  'bg-blue-700',
  'bg-purple-700',
  'bg-rose-700',
];

export const INITIAL_COMMUNITY_STATE: CommunityState = {
  messages: [
    {
      id: 'msg-seed-1',
      channel: 'chung-on-thi',
      authorId: 'seed-minhanh',
      authorName: 'Minh Anh',
      authorCohort: 'K65 • Kinh tế Quốc tế',
      authorColor: 'bg-red-700',
      content:
        'Mọi người ôn thi máy 60 câu 50 phút nhớ tập bấm giờ ở tab Thi thử nhé, mình làm thử 3 đề liền thấy tốc độ cải thiện hẳn luôn!',
      createdAt: '2026-12-03T19:15:00+07:00',
      reactions: { '👍': ['seed-duchuy', 'seed-thao'], '🔥': ['seed-nam'] },
    },
    {
      id: 'msg-seed-2',
      channel: 'chung-on-thi',
      authorId: 'seed-duchuy',
      authorName: 'Đức Huy',
      authorCohort: 'K65 • Tài chính Ngân hàng',
      authorColor: 'bg-blue-700',
      content:
        'Chuẩn đó, trung bình 50 giây/câu nên mấy câu mốc Đại hội I–XIV phải phản xạ nhanh. Xem bảng tổng hợp Đại hội bên mục Flashcards cực kỳ cứu cánh.',
      createdAt: '2026-12-03T19:22:00+07:00',
      replyTo: {
        id: 'msg-seed-1',
        authorName: 'Minh Anh',
        preview: 'Mọi người ôn thi máy 60 câu 50 phút nhớ tập bấm giờ...',
      },
      reactions: { '💡': ['seed-minhanh'] },
    },
    {
      id: 'msg-seed-3',
      channel: 'chuong-1',
      authorId: 'seed-thao',
      authorName: 'Phương Thảo',
      authorCohort: 'K66 • Marketing',
      authorColor: 'bg-emerald-700',
      content:
        'Câu này hay bị nhầm giữa Cương lĩnh tháng 2/1930 với Luận cương tháng 10/1930 nè mọi người ơi, nhớ để ý phần lực lượng cách mạng nhé.',
      createdAt: '2026-12-03T20:05:00+07:00',
      attachedQuestionId: 'c1-10',
      reactions: { '👍': ['seed-minhanh', 'seed-nam'] },
    },
    {
      id: 'msg-seed-4',
      channel: 'chuong-2',
      authorId: 'seed-nam',
      authorName: 'Hoàng Nam',
      authorCohort: 'K65 • Logistics & QLCCU',
      authorColor: 'bg-amber-600',
      content:
        'Mẹo nhớ 2 vai trò ở Đại hội III (1960): Miền Bắc = "QUYẾT ĐỊNH NHẤT", Miền Nam = "QUYẾT ĐỊNH TRỰC TIẾP". Đề NEU rất hay đảo 2 cụm từ này để bẫy!',
      createdAt: '2026-12-03T20:40:00+07:00',
      attachedQuestionId: 'c2-10',
      reactions: { '🔥': ['seed-minhanh', 'seed-thao'], '💡': ['seed-duchuy'] },
    },
    {
      id: 'msg-seed-5',
      channel: 'chuong-3',
      authorId: 'seed-minhanh',
      authorName: 'Minh Anh',
      authorCohort: 'K65 • Kinh tế Quốc tế',
      authorColor: 'bg-red-700',
      content:
        'Phân biệt kỹ Khoán 100 (Chỉ thị 100 - 1981) và Khoán 10 (NQ 10 - 1988) nha, 1989 mình bắt đầu xuất khẩu gạo nhờ Khoán 10.',
      createdAt: '2026-12-03T21:10:00+07:00',
      attachedQuestionId: 'c3-9',
      reactions: { '👍': ['seed-duchuy'] },
    },
    {
      id: 'msg-seed-6',
      channel: 'chia-se-tai-lieu',
      authorId: 'seed-duchuy',
      authorName: 'Đức Huy',
      authorCohort: 'K65 • Tài chính Ngân hàng',
      authorColor: 'bg-blue-700',
      content:
        'Trong mục "Ngân hàng & Import" đã có sẵn bộ Đề Leak kỳ trước (30 câu) và bộ Chương 1–3 rồi, ai có đề lớp mình nữa có thể dán text import vào luyện chung luôn.',
      createdAt: '2026-12-03T21:30:00+07:00',
      reactions: { '❤️': ['seed-thao', 'seed-minhanh'] },
    },
  ],
  comments: [
    {
      id: 'cmt-seed-1',
      questionId: 'c1-10',
      authorId: 'seed-thao',
      authorName: 'Phương Thảo',
      authorCohort: 'K66 • Marketing',
      authorColor: 'bg-emerald-700',
      content:
        'Nhớ mẹo: Cương lĩnh 2/1930 của Nguyễn Ái Quốc thì đúng đắn, đặt giải phóng dân tộc lên hàng đầu; còn Luận cương 10/1930 của Trần Phú thì nặng về đấu tranh giai cấp và cách mạng ruộng đất.',
      createdAt: '2026-12-03T19:50:00+07:00',
      upvotes: ['seed-minhanh', 'seed-duchuy'],
    },
    {
      id: 'cmt-seed-2',
      questionId: 'c2-10',
      authorId: 'seed-nam',
      authorName: 'Hoàng Nam',
      authorCohort: 'K65 • Logistics & QLCCU',
      authorColor: 'bg-amber-600',
      content:
        'Miền Bắc = Quyết định NHẤT; Miền Nam = Quyết định TRỰC TIẾP. Mình bị lừa câu này 2 lần mới nhớ kỹ!',
      createdAt: '2026-12-03T20:15:00+07:00',
      upvotes: ['seed-minhanh'],
    },
    {
      id: 'cmt-seed-3',
      questionId: 'doc-1',
      authorId: 'seed-duchuy',
      authorName: 'Đức Huy',
      authorCohort: 'K65 • Tài chính Ngân hàng',
      authorColor: 'bg-blue-700',
      content:
        'Chú ý mốc 12/1927 ở Bắc Kỳ của Nguyễn Thái Học, nhiều đề hay bẫy thành 1929 hoặc Nam Kỳ.',
      createdAt: '2026-12-03T20:55:00+07:00',
      upvotes: ['seed-thao'],
    },
  ],
  reports: [
    {
      id: 'rep-seed-1',
      questionId: 'doc-1',
      questionText:
        'Việt Nam Quốc dân Đảng do ai thành lập và thành lập lúc nào ở đâu?',
      chapter: 'chuong-1',
      authorId: 'seed-minhanh',
      authorName: 'Minh Anh',
      reason: 'need-explanation',
      details:
        'Hiện giải thích chỉ ghi "Xem tại giáo trình/48", đề xuất bổ sung thêm chi tiết: ngày 25/12/1927 tại số nhà 22 phố Trúc Bạch (Hà Nội) để dễ nhớ hơn.',
      status: 'reviewed',
      createdAt: '2026-12-03T18:30:00+07:00',
    },
  ],
  reviews: [
    {
      id: 'rev-seed-1',
      target: 'Đề thi thử 60 câu • 50 phút',
      authorId: 'seed-minhanh',
      authorName: 'Minh Anh',
      authorCohort: 'K65 • Kinh tế Quốc tế',
      rating: 5,
      title: 'Rất sát cấu trúc thi máy NEU!',
      comment:
        'Bộ 235 câu kết hợp với đồng hồ 50 phút và bảng điều hướng câu hỏi giống hệt giao diện thi phòng máy ở tòa A2. Nhờ phần sổ tay câu sai mà mình sửa được mấy câu hay nhầm.',
      tags: ['Sát đề thi NEU', 'Giao diện mượt'],
      helpfulIds: ['seed-duchuy', 'seed-thao'],
      createdAt: '2026-12-03T18:00:00+07:00',
    },
    {
      id: 'rev-seed-2',
      target: 'Bảng Đại hội I–XIV & Flashcards',
      authorId: 'seed-duchuy',
      authorName: 'Đức Huy',
      authorCohort: 'K65 • Tài chính Ngân hàng',
      rating: 5,
      title: 'Bảng tổng hợp Đại hội quá đỉnh',
      comment:
        'Trước toàn nhầm Đại hội VII với VIII, IX với X. Xem bảng tóm tắt kèm tab 200 câu đã thi có chế độ ẩn đáp án để tự nhẩm cực kỳ hiệu quả.',
      tags: ['Flashcard hữu ích', 'Dễ ghi nhớ'],
      helpfulIds: ['seed-nam'],
      createdAt: '2026-12-03T19:40:00+07:00',
    },
    {
      id: 'rev-seed-3',
      target: 'Bộ đề Chương 1–3 & Đề Leak',
      authorId: 'seed-thao',
      authorName: 'Phương Thảo',
      authorCohort: 'K66 • Marketing',
      rating: 4,
      title: 'Ngân hàng câu hỏi phong phú, mong có thêm giải thích cho vài câu bộ leak',
      comment:
        '235 câu trắc nghiệm đủ để luyện cày đề trước kỳ thi. Một số câu trong bộ Chương 1–3 đang ghi tham chiếu trang giáo trình, có phần thảo luận của mọi người bên dưới bổ sung nên rất dễ hiểu.',
      tags: ['Nhiều câu hay', 'Cộng đồng hỗ trợ tốt'],
      helpfulIds: ['seed-minhanh'],
      createdAt: '2026-12-03T20:30:00+07:00',
    },
  ],
  helpfulQuestionIds: [],
};
