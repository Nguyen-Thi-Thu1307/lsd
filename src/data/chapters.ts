import { ChapterMeta } from '../types';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chuong-0',
    shortTitle: 'Chương mở đầu',
    title: 'Đối tượng, chức năng, nhiệm vụ & phương pháp nghiên cứu',
    period: 'Nhập môn',
    description:
      'Khái niệm cơ bản về Lịch sử Đảng Cộng sản Việt Nam, đối tượng nghiên cứu, chức năng nhận thức – giáo dục – dự báo và phương pháp luận sử học.',
    examWeight: '~5–10% đề thi',
    keyTopics: [
      'Đối tượng nghiên cứu của Lịch sử Đảng',
      'Chức năng nhận thức, giáo dục, dự báo & phê phán',
      'Phương pháp lịch sử và phương pháp logic',
      'Ý nghĩa học tập môn học đối với sinh viên NEU',
    ],
    accentColor: 'amber',
  },
  {
    id: 'chuong-1',
    shortTitle: 'Chương 1',
    title: 'Đảng ra đời và lãnh đạo đấu tranh giành chính quyền',
    period: '1930 – 1945',
    description:
      'Từ bối cảnh xã hội Việt Nam thuộc địa nửa phong kiến, quá trình tìm đường cứu nước của Nguyễn Ái Quốc, thành lập Đảng (1930) đến Cách mạng Tháng Tám (1945).',
    examWeight: '~30% đề thi',
    keyTopics: [
      'Nguyễn Ái Quốc chuẩn bị về tư tưởng, chính trị, tổ chức',
      'Cương lĩnh chính trị đầu tiên (2/1930) & Luận cương (10/1930)',
      'Cao trào 1930–1931 & Phong trào dân chủ 1936–1939',
      'Chuyển hướng chiến lược 1939–1941 (HNTW 6, 7, 8) & CMT8/1945',
    ],
    accentColor: 'red',
  },
  {
    id: 'chuong-2',
    shortTitle: 'Chương 2',
    title: 'Đảng lãnh đạo hai cuộc kháng chiến, thống nhất đất nước',
    period: '1945 – 1975',
    description:
      'Xây dựng và bảo vệ chính quyền non trẻ (1945–1946), kháng chiến chống thực dân Pháp (1946–1954) và kháng chiến chống đế quốc Mỹ (1954–1975).',
    examWeight: '~30–35% đề thi',
    keyTopics: [
      'Chỉ thị Kháng chiến kiến quốc (25/11/1945) & sách lược 1945–1946',
      'Đường lối kháng chiến toàn dân, toàn diện, lâu dài, tự lực cánh sinh',
      'Đại hội II (1951) & Chiến thắng Điện Biên Phủ (1954)',
      'HNTW 15 (1959), Đại hội III (1960), Mậu Thân 1968, Paris 1973, 30/4/1975',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'chuong-3',
    shortTitle: 'Chương 3',
    title: 'Đảng lãnh đạo quá độ lên CNXH và công cuộc Đổi mới',
    period: '1975 – nay',
    description:
      'Giai đoạn 1975–1986 tìm tòi đổi mới tư duy, bước ngoặt Đại hội VI (1986) đến các kỳ Đại hội VII–XIV xây dựng đất nước và bước vào kỷ nguyên vươn mình của dân tộc.',
    examWeight: '~30% đề thi',
    keyTopics: [
      'Đại hội IV (1976), Đại hội V (1982), Khoán 100 & HNTW 8 khóa V',
      'Đại hội VI (12/1986): Khởi xướng công cuộc Đổi mới toàn diện',
      'Cương lĩnh 1991 (Đại hội VII) & Bổ sung phát triển 2011 (Đại hội XI)',
      'KTTT định hướng XHCN (ĐH IX), Mục tiêu 2045 (ĐH XIII) & Kỷ nguyên vươn mình (ĐH XIV)',
    ],
    accentColor: 'blue',
  },
];

export const CHAPTER_MAP = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
) as Record<ChapterMeta['id'], ChapterMeta>;
