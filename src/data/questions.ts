import { Question } from '../types';

export const CORE_QUESTIONS: Question[] = [
  // ==================== CHƯƠNG MỞ ĐẦU (6 câu) ====================
  {
    id: 'c0-1',
    chapter: 'chuong-0',
    question:
      'Đối tượng nghiên cứu của môn học Lịch sử Đảng Cộng sản Việt Nam là gì?',
    options: [
      'Các sự kiện lịch sử thế giới và phong trào công nhân quốc tế',
      'Sự ra đời, phát triển và hoạt động lãnh đạo của Đảng qua các thời kỳ lịch sử',
      'Toàn bộ tiến trình lịch sử dân tộc Việt Nam từ thời dựng nước đến nay',
      'Lịch sử các tổ chức chính trị - xã hội ở Việt Nam',
    ],
    correctIndex: 1,
    explanation:
      'Theo giáo trình Bộ GD&ĐT (2021), đối tượng nghiên cứu của khoa học Lịch sử Đảng Cộng sản Việt Nam là sự ra đời, phát triển và hoạt động lãnh đạo của Đảng qua các thời kỳ lịch sử (bao gồm Cương lĩnh, đường lối, chủ trương, chính sách và quá trình chỉ đạo thực tiễn).',
    difficulty: 'easy',
    tags: ['Đối tượng nghiên cứu', 'Chương mở đầu'],
    source: 'core',
  },
  {
    id: 'c0-2',
    chapter: 'chuong-0',
    question:
      'Khoa học Lịch sử Đảng Cộng sản Việt Nam có những chức năng cơ bản nào sau đây?',
    options: [
      'Chức năng nhận thức, chức năng giáo dục, chức năng dự báo và phê phán',
      'Chức năng lập pháp, hành pháp và tư pháp',
      'Chức năng kinh tế, chức năng văn hóa và chức năng đối ngoại',
      'Chức năng thống kê, lưu trữ và bảo tàng học',
    ],
    correctIndex: 0,
    explanation:
      'Lịch sử Đảng Cộng sản Việt Nam có 3 nhóm chức năng cơ bản: (1) Chức năng nhận thức, (2) Chức năng giáo dục, (3) Chức năng dự báo và phê phán.',
    difficulty: 'easy',
    tags: ['Chức năng', 'Chương mở đầu'],
    source: 'core',
  },
  {
    id: 'c0-3',
    chapter: 'chuong-0',
    question:
      'Hai phương pháp nghiên cứu đặc trưng và cơ bản nhất của khoa học Lịch sử Đảng là gì?',
    options: [
      'Phương pháp thực nghiệm và phương pháp mô phỏng',
      'Phương pháp lịch sử và phương pháp logic',
      'Phương pháp phỏng vấn sâu và phương pháp điều tra xã hội học',
      'Phương pháp toán học và phương pháp kinh tế lượng',
    ],
    correctIndex: 1,
    explanation:
      'Trên nền tảng phương pháp luận duy vật biện chứng và duy vật lịch sử, khoa học Lịch sử Đảng sử dụng kết hợp chặt chẽ phương pháp lịch sử (trình bày sự kiện theo tiến trình thời gian) và phương pháp logic (rút ra bản chất, quy luật vận động).',
    difficulty: 'easy',
    tags: ['Phương pháp luận', 'Chương mở đầu'],
    source: 'core',
  },
  {
    id: 'c0-4',
    chapter: 'chuong-0',
    question:
      'Một trong những nhiệm vụ trọng tâm của khoa học Lịch sử Đảng Cộng sản Việt Nam là gì?',
    options: [
      'Chỉ tập trung mô tả tiểu sử cá nhân các nhà lãnh đạo qua các thời kỳ',
      'Trình bày có hệ thống Cương lĩnh, đường lối của Đảng; tái hiện tiến trình lãnh đạo, đấu tranh và tổng kết kinh nghiệm lịch sử',
      'Thay thế hoàn toàn các môn kinh tế học và luật học trong trường đại học',
      'Chỉ nghiên cứu giai đoạn trước khi Đảng giành được chính quyền năm 1945',
    ],
    correctIndex: 1,
    explanation:
      'Nhiệm vụ của khoa học Lịch sử Đảng gồm: trình bày có hệ thống Cương lĩnh, đường lối; tái hiện tiến trình lịch sử lãnh đạo, đấu tranh; tổng kết lịch sử của Đảng để rút ra bài học kinh nghiệm; và làm rõ vai trò, sức chiến đấu của hệ thống tổ chức Đảng.',
    difficulty: 'medium',
    tags: ['Nhiệm vụ', 'Chương mở đầu'],
    source: 'core',
  },
  {
    id: 'c0-5',
    chapter: 'chuong-0',
    question:
      'Chủ tịch Hồ Chí Minh từng nhấn mạnh: "Đảng ta là một Đảng cầm quyền..." trong văn kiện nào?',
    options: [
      'Bản án chế độ thực dân Pháp (1925)',
      'Đường Kách mệnh (1927)',
      'Di chúc của Chủ tịch Hồ Chí Minh (1969)',
      'Tuyên ngôn Độc lập (1945)',
    ],
    correctIndex: 2,
    explanation:
      'Trong Di chúc (1969), Chủ tịch Hồ Chí Minh viết: "Đảng ta là một Đảng cầm quyền. Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư".',
    difficulty: 'medium',
    tags: ['Tư tưởng HCM', 'Đảng cầm quyền'],
    source: 'core',
  },
  {
    id: 'c0-6',
    chapter: 'chuong-0',
    question:
      'Phương pháp làm việc nhóm, gắn lý luận với thực tiễn trong học tập môn Lịch sử Đảng giúp sinh viên kinh tế rèn luyện phẩm chất nào là chủ yếu?',
    options: [
      'Chỉ ghi nhớ máy móc các con số năm tháng',
      'Tư duy lịch sử, bản lĩnh chính trị và vận dụng đường lối vào thực tiễn phát triển kinh tế - xã hội',
      'Kỹ năng lập trình phần mềm kế toán',
      'Kỹ năng phân tích chứng khoán ngắn hạn',
    ],
    correctIndex: 1,
    explanation:
      'Học tập Lịch sử Đảng giúp sinh viên hiểu rõ quy luật phát triển của cách mạng Việt Nam, nâng cao bản lĩnh chính trị, tư duy phản biện và khả năng vận dụng đường lối đổi mới vào thực tiễn công tác chuyên môn.',
    difficulty: 'easy',
    tags: ['Ý nghĩa học tập'],
    source: 'core',
  },

  // ==================== CHƯƠNG 1: 1930 – 1945 (18 câu) ====================
  {
    id: 'c1-1',
    chapter: 'chuong-1',
    question:
      'Thực dân Pháp nổ súng xâm lược Việt Nam lần đầu tiên tại bán đảo Sơn Trà (Đà Nẵng) vào thời gian nào?',
    options: [
      'Ngày 01/09/1858',
      'Ngày 05/06/1862',
      'Ngày 06/06/1884',
      'Ngày 17/02/1859',
    ],
    correctIndex: 0,
    explanation:
      'Ngày 01/09/1858, liên quân Pháp - Tây Ban Nha nổ súng tấn công vào bán đảo Sơn Trà (Đà Nẵng), mở đầu quá trình xâm lược Việt Nam.',
    difficulty: 'easy',
    tags: ['Bối cảnh lịch sử'],
    source: 'core',
  },
  {
    id: 'c1-2',
    chapter: 'chuong-1',
    question:
      'Dưới chính sách cai trị của thực dân Pháp, xã hội Việt Nam cuối thế kỷ XIX - đầu thế kỷ XX có hai mâu thuẫn cơ bản nào?',
    options: [
      'Mâu thuẫn giữa tư sản với vô sản và giữa nông dân với công nhân',
      'Mâu thuẫn giữa toàn thể dân tộc Việt Nam với đế quốc xâm lược Pháp và giữa nhân dân (chủ yếu là nông dân) với giai cấp địa chủ phong kiến',
      'Mâu thuẫn giữa triều đình nhà Nguyễn với tư sản dân tộc',
      'Mâu thuẫn giữa tiểu tư sản thành thị với phú nông',
    ],
    correctIndex: 1,
    explanation:
      'Chính sách cai trị của thực dân Pháp biến Việt Nam thành xã hội thuộc địa nửa phong kiến với 2 mâu thuẫn cơ bản: (1) Dân tộc Việt Nam với thực dân Pháp xâm lược (mâu thuẫn chủ yếu nhất); (2) Nông dân với địa chủ phong kiến.',
    difficulty: 'easy',
    tags: ['Xã hội Việt Nam', 'Mâu thuẫn cơ bản'],
    source: 'core',
  },
  {
    id: 'c1-3',
    chapter: 'chuong-1',
    question:
      'Sự kiện nào đánh dấu Nguyễn Ái Quốc tìm thấy con đường cứu nước đúng đắn cho dân tộc Việt Nam — con đường cách mạng vô sản?',
    options: [
      'Gửi Yêu sách của nhân dân An Nam tới Hội nghị Véc-xây (1919)',
      'Đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin (7/1920)',
      'Xuất bản cuốn Bản án chế độ thực dân Pháp (1925)',
      'Thành lập Hội Việt Nam Cách mạng Thanh niên (6/1925)',
    ],
    correctIndex: 1,
    explanation:
      'Tháng 7/1920, khi đọc Luận cương của Lênin đăng trên báo L’Humanité, Nguyễn Ái Quốc đã tìm thấy con đường giải phóng dân tộc gắn liền với chủ nghĩa xã hội — con đường cách mạng vô sản.',
    difficulty: 'easy',
    tags: ['Nguyễn Ái Quốc', 'Tìm đường cứu nước'],
    source: 'core',
  },
  {
    id: 'c1-4',
    chapter: 'chuong-1',
    question:
      'Tác phẩm nào của Nguyễn Ái Quốc được xuất bản năm 1927, tập hợp các bài giảng huấn luyện cán bộ tại Quảng Châu?',
    options: [
      'Bản án chế độ thực dân Pháp',
      'Đường Kách mệnh',
      'Nhật ký trong tù',
      'Sửa đổi lối làm việc',
    ],
    correctIndex: 1,
    explanation:
      'Năm 1927, các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện chính trị của Hội Việt Nam Cách mạng Thanh niên ở Quảng Châu được in thành cuốn "Đường Kách mệnh", chuẩn bị trực tiếp về tư tưởng, chính trị cho việc thành lập Đảng.',
    difficulty: 'easy',
    tags: ['Văn kiện', 'Nguyễn Ái Quốc'],
    source: 'core',
  },
  {
    id: 'c1-5',
    chapter: 'chuong-1',
    question:
      'Ba tổ chức cộng sản lần lượt ra đời ở Việt Nam trong năm 1929 là những tổ chức nào?',
    options: [
      'Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn',
      'Tân Việt Cách mạng Đảng, Việt Nam Quốc dân Đảng, Đông Dương Cộng sản Đảng',
      'Hội Việt Nam Cách mạng Thanh niên, An Nam Cộng sản Đảng, Mặt trận Việt Minh',
      'Đông Dương Cộng sản Đảng, Đảng Lao động Việt Nam, An Nam Cộng sản Đảng',
    ],
    correctIndex: 0,
    explanation:
      'Năm 1929 chứng kiến sự ra đời liên tiếp của 3 tổ chức cộng sản: Đông Dương Cộng sản Đảng (6/1929), An Nam Cộng sản Đảng (8/1929) và Đông Dương Cộng sản Liên đoàn (9/1929).',
    difficulty: 'easy',
    tags: ['Tổ chức cộng sản 1929'],
    source: 'core',
  },
  {
    id: 'c1-6',
    chapter: 'chuong-1',
    question:
      'Hội nghị hợp nhất các tổ chức cộng sản thành lập Đảng Cộng sản Việt Nam (đầu năm 1930) diễn ra ở đâu?',
    options: [
      'Quảng Châu (Trung Quốc)',
      'Pác Bó (Cao Bằng)',
      'Cửu Long (Hương Cảng, Trung Quốc)',
      'Ma Cao (Trung Quốc)',
    ],
    correctIndex: 2,
    explanation:
      'Hội nghị hợp nhất diễn ra từ ngày 6/1 đến 7/2/1930 tại bán đảo Cửu Long (Hương Cảng, Trung Quốc) dưới sự chủ trì của Nguyễn Ái Quốc.',
    difficulty: 'easy',
    tags: ['Thành lập Đảng', '1930'],
    source: 'core',
  },
  {
    id: 'c1-7',
    chapter: 'chuong-1',
    question:
      'Trong Cương lĩnh chính trị đầu tiên của Đảng (2/1930), nhiệm vụ chiến lược của cách mạng Việt Nam được xác định là gì?',
    options: [
      'Làm cách mạng tư sản dân quyền và cách mạng xã hội chủ nghĩa cùng một lúc',
      'Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản',
      'Chỉ tiến hành cách mạng ruộng đất cho nông dân',
      'Cải cách ôn hòa trong khuôn khổ chế độ bảo hộ của Pháp',
    ],
    correctIndex: 1,
    explanation:
      'Chánh cương vắn tắt khẳng định: "Chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản".',
    difficulty: 'medium',
    tags: ['Cương lĩnh 1930'],
    source: 'core',
  },
  {
    id: 'c1-8',
    chapter: 'chuong-1',
    question:
      'Đảng Cộng sản Việt Nam ra đời là kết quả của sự kết hợp những yếu tố nào?',
    options: [
      'Chủ nghĩa Mác - Lênin với phong trào công nhân',
      'Chủ nghĩa Mác - Lênin với phong trào công nhân và phong trào yêu nước',
      'Phong trào yêu nước với tư tưởng dân chủ tư sản phương Tây',
      'Phong trào nông dân với tư tưởng Nho giáo cải cách',
    ],
    correctIndex: 1,
    explanation:
      'Đây là điểm sáng tạo đặc sắc của Nguyễn Ái Quốc: Đảng Cộng sản Việt Nam là sản phẩm của sự kết hợp giữa Chủ nghĩa Mác - Lênin với phong trào công nhân và phong trào yêu nước Việt Nam.',
    difficulty: 'easy',
    tags: ['Quy luật ra đời Đảng'],
    source: 'core',
  },
  {
    id: 'c1-9',
    chapter: 'chuong-1',
    question:
      'Ai được bầu làm Tổng Bí thư đầu tiên của Đảng tại Hội nghị Trung ương tháng 10/1930?',
    options: ['Nguyễn Ái Quốc', 'Trần Phú', 'Lê Hồng Phong', 'Hà Huy Tập'],
    correctIndex: 1,
    explanation:
      'Tại Hội nghị Ban Chấp hành Trung ương lần thứ nhất (10/1930) ở Hương Cảng, Đảng đổi tên thành Đảng Cộng sản Đông Dương, thông qua Luận cương chính trị và bầu đồng chí Trần Phú làm Tổng Bí thư đầu tiên.',
    difficulty: 'easy',
    tags: ['HNTW 10/1930', 'Tổng Bí thư'],
    source: 'core',
  },
  {
    id: 'c1-10',
    chapter: 'chuong-1',
    question:
      'Hạn chế lớn nhất của Luận cương chính trị tháng 10/1930 so với Cương lĩnh chính trị đầu tiên (2/1930) là gì?',
    options: [
      'Không đề cập đến vai trò lãnh đạo của giai cấp công nhân',
      'Chưa nêu bật được mâu thuẫn chủ yếu của xã hội thuộc địa, nặng về đấu tranh giai cấp và cách mạng ruộng đất, chưa thấy khả năng liên minh với các giai cấp khác ngoài công - nông',
      'Không xác định mục tiêu tiến lên chủ nghĩa xã hội',
      'Chủ trương thỏa hiệp với đế quốc Pháp',
    ],
    correctIndex: 1,
    explanation:
      'Luận cương 10/1930 nhấn mạnh một chiều đấu tranh giai cấp và cách mạng ruộng đất, chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và chưa đánh giá đúng mặt tích cực của tiểu tư sản, tư sản dân tộc, trung tiểu địa chủ yêu nước.',
    difficulty: 'medium',
    tags: ['Luận cương 10/1930', 'So sánh'],
    source: 'core',
  },
  {
    id: 'c1-11',
    chapter: 'chuong-1',
    question:
      'Đỉnh cao của phong trào cách mạng 1930–1931 ở Việt Nam là sự kiện nào?',
    options: [
      'Cuộc khởi nghĩa Yên Bái',
      'Xô viết Nghệ - Tĩnh',
      'Phong trào Đông Dương Đại hội',
      'Khởi nghĩa Nam Kỳ',
    ],
    correctIndex: 1,
    explanation:
      'Cao trào cách mạng 1930–1931 đạt đỉnh cao với sự ra đời của chính quyền Xô viết tại nhiều vùng nông thôn ở Nghệ An và Hà Tĩnh (Xô viết Nghệ - Tĩnh).',
    difficulty: 'easy',
    tags: ['Cao trào 1930-1931'],
    source: 'core',
  },
  {
    id: 'c1-12',
    chapter: 'chuong-1',
    question:
      'Đại hội đại biểu toàn quốc lần thứ I của Đảng (3/1935) được tổ chức tại đâu và do ai làm Tổng Bí thư?',
    options: [
      'Ma Cao (Trung Quốc) — Lê Hồng Phong',
      'Hương Cảng (Trung Quốc) — Trần Phú',
      'Bà Điểm (Gia Định) — Nguyễn Văn Cừ',
      'Tân Trào (Tuyên Quang) — Trường Chinh',
    ],
    correctIndex: 0,
    explanation:
      'Đại hội I diễn ra vào tháng 3/1935 tại Ma Cao (Trung Quốc), bầu Ban Chấp hành Trung ương mới do đồng chí Lê Hồng Phong làm Tổng Bí thư (Nguyễn Ái Quốc lúc này chưa dự được).',
    difficulty: 'medium',
    tags: ['Đại hội I'],
    source: 'core',
  },
  {
    id: 'c1-13',
    chapter: 'chuong-1',
    question:
      'Kẻ thù trực tiếp trước mắt của nhân dân Đông Dương được xác định trong giai đoạn Mặt trận Dân chủ 1936–1939 là ai?',
    options: [
      'Toàn thể đế quốc Pháp và địa chủ phong kiến nói chung',
      'Bọn phản động thuộc địa và tay sai',
      'Phát xít Nhật và thực dân Pháp',
      'Đế quốc Mỹ và tay sai',
    ],
    correctIndex: 1,
    explanation:
      'Căn cứ nghị quyết Đại hội VII Quốc tế Cộng sản và tình hình Mặt trận Nhân dân lên cầm quyền ở Pháp, HNTW tháng 7/1936 xác định kẻ thù trước mắt là bọn phản động thuộc địa và tay sai không chịu thi hành chính sách của Mặt trận Nhân dân Pháp.',
    difficulty: 'medium',
    tags: ['Phong trào dân chủ 1936-1939'],
    source: 'core',
  },
  {
    id: 'c1-14',
    chapter: 'chuong-1',
    question:
      'Hội nghị Trung ương nào của Đảng mở đầu cho sự chuyển hướng chỉ đạo chiến lược (đặt nhiệm vụ giải phóng dân tộc lên hàng đầu) khi Chiến tranh thế giới thứ hai bùng nổ?',
    options: [
      'Hội nghị Trung ương tháng 7/1936',
      'Hội nghị Trung ương 6 (11/1939)',
      'Hội nghị Trung ương 8 (5/1941)',
      'Hội nghị toàn quốc Tân Trào (8/1945)',
    ],
    correctIndex: 1,
    explanation:
      'Hội nghị Trung ương 6 (11/1939) tại Bà Điểm (Hóc Môn, Gia Định) do Tổng Bí thư Nguyễn Văn Cừ chủ trì đã mở đầu chủ trương chuyển hướng chỉ đạo chiến lược, đưa nhiệm vụ giải phóng dân tộc lên hàng đầu.',
    difficulty: 'medium',
    tags: ['HNTW 6', 'Chuyển hướng chiến lược'],
    source: 'core',
  },
  {
    id: 'c1-15',
    chapter: 'chuong-1',
    question:
      'Hội nghị Trung ương 8 (5/1941) do Nguyễn Ái Quốc chủ trì tại Pác Bó (Cao Bằng) đã quyết định thành lập mặt trận nào?',
    options: [
      'Mặt trận Dân chủ Đông Dương',
      'Mặt trận Thống nhất dân tộc phản đế Đông Dương',
      'Mặt trận Việt Nam Độc lập Đồng minh (Việt Minh)',
      'Mặt trận Liên Việt',
    ],
    correctIndex: 2,
    explanation:
      'HNTW 8 (5/1941) hoàn chỉnh chuyển hướng chiến lược, chủ trương giải quyết vấn đề dân tộc trong khuôn khổ từng nước Đông Dương và thành lập Mặt trận Việt Nam Độc lập Đồng minh (gọi tắt là Việt Minh, ngày 19/5/1941).',
    difficulty: 'easy',
    tags: ['HNTW 8', 'Việt Minh'],
    source: 'core',
  },
  {
    id: 'c1-16',
    chapter: 'chuong-1',
    question:
      'Ngay sau khi Nhật đảo chính lật đổ Pháp (đêm 9/3/1945), Ban Thường vụ Trung ương Đảng đã ra văn kiện lịch sử nào vào ngày 12/3/1945?',
    options: [
      'Chỉ thị "Kháng chiến kiến quốc"',
      'Chỉ thị "Nhật - Pháp bắn nhau và hành động của chúng ta"',
      'Quân lệnh số 1',
      'Lời kêu gọi toàn quốc kháng chiến',
    ],
    correctIndex: 1,
    explanation:
      'Ngày 12/3/1945, Ban Thường vụ Trung ương Đảng ra Chỉ thị "Nhật - Pháp bắn nhau và hành động của chúng ta", xác định phát xít Nhật là kẻ thù cụ thể, trước mắt và duy nhất, phát động cao trào kháng Nhật cứu nước.',
    difficulty: 'easy',
    tags: ['Chỉ thị 12/3/1945', 'CMT8'],
    source: 'core',
  },
  {
    id: 'c1-17',
    chapter: 'chuong-1',
    question:
      'Ba địa phương giành được chính quyền sớm nhất trên cả nước trong Tổng khởi nghĩa Tháng Tám năm 1945 (vào ngày 18/8/1945) thuộc tỉnh nào sau đây?',
    options: [
      'Hà Nội, Huế, Sài Gòn',
      'Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam',
      'Thái Nguyên, Tuyên Quang, Cao Bằng',
      'Nghệ An, Thanh Hóa, Nam Định',
    ],
    correctIndex: 1,
    explanation:
      'Ngày 18/8/1945, nhân dân 4 tỉnh Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam giành chính quyền ở tỉnh lỵ sớm nhất cả nước (Hà Nội giành chính quyền ngày 19/8, Huế 23/8, Sài Gòn 25/8).',
    difficulty: 'hard',
    tags: ['Tổng khởi nghĩa 1945'],
    source: 'core',
  },
  {
    id: 'c1-18',
    chapter: 'chuong-1',
    question:
      'Nhân tố chủ quan giữ vai trò quyết định nhất đưa Cách mạng Tháng Tám năm 1945 đến thắng lợi nhanh chóng, ít đổ máu là gì?',
    options: [
      'Sự đầu hàng vô điều kiện của phát xít Nhật trước quân Đồng minh',
      'Sự lãnh đạo đúng đắn, sáng tạo và chuẩn bị chu đáo về lực lượng, chớp đúng thời cơ của Đảng đứng đầu là Chủ tịch Hồ Chí Minh',
      'Sự viện trợ vũ khí quy mô lớn của quân Đồng minh',
      'Chính quyền bù nhìn Trần Trọng Kim tự nguyện trao trả chính quyền',
    ],
    correctIndex: 1,
    explanation:
      'Thắng lợi của Cách mạng Tháng Tám là kết quả tổng hợp của nhiều nguyên nhân, trong đó sự lãnh đạo sáng suốt, chuẩn bị lực lượng lâu dài (15 năm) và nghệ thuật chớp thời cơ của Đảng là nhân tố quyết định hàng đầu.',
    difficulty: 'medium',
    tags: ['Ý nghĩa CMT8'],
    source: 'core',
  },

  // ==================== CHƯƠNG 2: 1945 – 1975 (18 câu) ====================
  {
    id: 'c2-1',
    chapter: 'chuong-2',
    question:
      'Sau Cách mạng Tháng Tám 1945, nước Việt Nam Dân chủ Cộng hòa đứng trước những khó khăn lớn nào được ví như tình thế "ngàn cân treo sợi tóc"?',
    options: [
      'Giặc đói, giặc dốt và giặc ngoại xâm cùng lúc đe dọa; ngân quỹ trống rỗng',
      'Chỉ gặp khó khăn về thời tiết thiên tai ở miền Trung',
      'Chỉ phải đối phó với tàn quân Nhật tại phía Bắc',
      'Khủng hoảng thừa hàng hóa công nghiệp',
    ],
    correctIndex: 0,
    explanation:
      'Sau 2/9/1945, chính quyền cách mạng non trẻ phải đối mặt đồng thời với giặc đói, giặc dốt, tài chính kiệt quệ (ngân khố còn hơn 1,2 triệu đồng rách nát) và giặc ngoại xâm (20 vạn quân Tưởng ở phía Bắc, quân Anh - Pháp ở phía Nam, 6 vạn quân Nhật).',
    difficulty: 'easy',
    tags: ['1945-1946', 'Ngàn cân treo sợi tóc'],
    source: 'core',
  },
  {
    id: 'c2-2',
    chapter: 'chuong-2',
    question:
      'Chỉ thị "Kháng chiến kiến quốc" ngày 25/11/1945 của Ban Chấp hành Trung ương Đảng xác định kẻ thù chính của nhân dân ta lúc này là ai?',
    options: [
      'Quân đội Tưởng Giới Thạch',
      'Thực dân Pháp xâm lược',
      'Quân đội Anh',
      'Đế quốc Mỹ',
    ],
    correctIndex: 1,
    explanation:
      'Chỉ thị "Kháng chiến kiến quốc" (25/11/1945) nhận định: Kẻ thù chính của ta lúc này là thực dân Pháp xâm lược, phải tập trung ngọn lửa đấu tranh vào chúng.',
    difficulty: 'easy',
    tags: ['Kháng chiến kiến quốc'],
    source: 'core',
  },
  {
    id: 'c2-3',
    chapter: 'chuong-2',
    question:
      'Vì sao Chính phủ Việt Nam Dân chủ Cộng hòa ký Hiệp định Sơ bộ (6/3/1946) và Tạm ước (14/9/1946) với Pháp?',
    options: [
      'Để đầu hàng và chấp nhận quay lại chế độ thuộc địa của Pháp',
      'Để đuổi 20 vạn quân Tưởng về nước, tránh phải đối phó cùng lúc với nhiều kẻ thù và tranh thủ thời gian hòa bình chuẩn bị lực lượng kháng chiến',
      'Để nhận viện trợ kinh tế từ chính phủ Pháp',
      'Vì quân đội ta đã hoàn toàn mất khả năng chiến đấu',
    ],
    correctIndex: 1,
    explanation:
      'Ký Hiệp định Sơ bộ 6/3/1946 là sách lược "hòa để tiến" mẫu mực: đẩy nhanh 20 vạn quân Tưởng cùng tay sai về nước, tập trung đối phó kẻ thù chính là thực dân Pháp và có thêm thời gian quý báu chuẩn bị cho cuộc kháng chiến lâu dài.',
    difficulty: 'medium',
    tags: ['Hiệp định Sơ bộ', 'Sách lược 1946'],
    source: 'core',
  },
  {
    id: 'c2-4',
    chapter: 'chuong-2',
    question:
      'Đường lối kháng chiến chống thực dân Pháp (1946–1954) của Đảng được khái quát bằng những tính chất cơ bản nào?',
    options: [
      'Đánh nhanh, thắng nhanh, dựa hoàn toàn vào viện trợ bên ngoài',
      'Toàn dân, toàn diện, lâu dài và dựa vào sức mình là chính',
      'Chỉ dựa vào lực lượng bộ đội chủ lực đánh trận địa chiến',
      'Đấu tranh nghị trường kết hợp bãi công ở đô thị',
    ],
    correctIndex: 1,
    explanation:
      'Đường lối kháng chiến chống thực dân Pháp là cuộc kháng chiến "toàn dân, toàn diện, lâu dài và dựa vào sức mình là chính" (tự lực cánh sinh).',
    difficulty: 'easy',
    tags: ['Đường lối kháng chiến'],
    source: 'core',
  },
  {
    id: 'c2-5',
    chapter: 'chuong-2',
    question:
      'Chiến dịch nào trong kháng chiến chống Pháp được xem là chiến dịch tiến công lớn đầu tiên của bộ đội chủ lực ta, mở thông đường liên lạc với các nước XHCN và giành thế chủ động trên chiến trường chính Bắc Bộ?',
    options: [
      'Chiến dịch Việt Bắc Thu - Đông 1947',
      'Chiến dịch Biên giới Thu - Đông 1950',
      'Chiến dịch Hòa Bình 1951–1952',
      'Chiến dịch Thượng Lào 1953',
    ],
    correctIndex: 1,
    explanation:
      'Chiến dịch Biên giới Thu - Đông 1950 (16/9 – 17/10/1950) là chiến dịch tiến công quy mô lớn đầu tiên ta chủ động mở, phá thế bao vây căn cứ địa Việt Bắc và giành quyền chủ động chiến lược trên chiến trường Bắc Bộ.',
    difficulty: 'medium',
    tags: ['Biên giới 1950', 'Kháng chiến chống Pháp'],
    source: 'core',
  },
  {
    id: 'c2-6',
    chapter: 'chuong-2',
    question:
      'Đại hội đại biểu toàn quốc lần thứ II của Đảng (2/1951) quyết định đổi tên Đảng thành gì?',
    options: [
      'Đảng Cộng sản Đông Dương',
      'Đảng Cộng sản Việt Nam',
      'Đảng Lao động Việt Nam',
      'Đảng Xã hội Việt Nam',
    ],
    correctIndex: 2,
    explanation:
      'Tại Đại hội II (2/1951) ở Chiêm Hóa, Tuyên Quang, Đảng quyết định thành lập ở mỗi nước Đông Dương một đảng riêng; ở Việt Nam lấy tên là Đảng Lao động Việt Nam và đưa Đảng ra hoạt động công khai.',
    difficulty: 'easy',
    tags: ['Đại hội II', '1951'],
    source: 'core',
  },
  {
    id: 'c2-7',
    chapter: 'chuong-2',
    question:
      'Chủ trương "tạm cấp ruộng đất", cải cách ruộng đất trong kháng chiến chống Pháp (đặc biệt từ năm 1953) nhằm mục đích chủ yếu nào?',
    options: [
      'Thực hiện khẩu hiệu "Người cày có ruộng", bồi dưỡng sức dân để đẩy mạnh kháng chiến đến thắng lợi',
      'Xây dựng các tập đoàn công nghiệp nặng ở nông thôn',
      'Thu hút đầu tư nước ngoài vào nông nghiệp',
      'Chuyển toàn bộ nông dân ra thành thị',
    ],
    correctIndex: 0,
    explanation:
      'Đẩy mạnh cải cách ruộng đất (Luật Cải cách ruộng đất 12/1953) nhằm xóa bỏ chế độ sở hữu ruộng đất phong kiến, thực hiện "người cày có ruộng", giải phóng sức sản xuất và tạo động lực to lớn cho tiền tuyến Điện Biên Phủ.',
    difficulty: 'medium',
    tags: ['Cải cách ruộng đất', '1953'],
    source: 'core',
  },
  {
    id: 'c2-8',
    chapter: 'chuong-2',
    question:
      'Chiến thắng Điện Biên Phủ (7/5/1954) có ý nghĩa quyết định trực tiếp đến sự kiện ngoại giao nào sau đây?',
    options: [
      'Ký kết Hiệp định Sơ bộ',
      'Ký kết Hiệp định Giơnevơ về chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương (21/7/1954)',
      'Ký kết Hiệp định Paris',
      'Việt Nam gia nhập Liên Hợp Quốc',
    ],
    correctIndex: 1,
    explanation:
      'Thắng lợi Điện Biên Phủ (7/5/1954) đập tan kế hoạch Nava và buộc Chính phủ Pháp phải ký Hiệp định Giơnevơ (21/7/1954), chấm dứt chiến tranh xâm lược Đông Dương.',
    difficulty: 'easy',
    tags: ['Điện Biên Phủ', 'Giơnevơ 1954'],
    source: 'core',
  },
  {
    id: 'c2-9',
    chapter: 'chuong-2',
    question:
      'Hội nghị Trung ương 15 khóa II (1/1959) có ý nghĩa bước ngoặt như thế nào đối với cách mạng miền Nam?',
    options: [
      'Chủ trương chỉ đấu tranh chính trị hòa bình, tuyệt đối không dùng vũ trang',
      'Xác định con đường cơ bản là khởi nghĩa giành chính quyền bằng sức mạnh quần chúng, kết hợp đấu tranh chính trị với đấu tranh vũ trang',
      'Đề ra kế hoạch tổng tiến công và nổi dậy mùa Xuân 1975',
      'Chủ trương tổng tuyển cử tự do cùng chính quyền Ngô Đình Diệm',
    ],
    correctIndex: 1,
    explanation:
      'Trước chính sách khủng bố tàn bạo của Mỹ - Diệm (Luật 10/59), HNTW 15 (1/1959) kịp thời chuyển hướng, khẳng định dùng bạo lực cách mạng kết hợp đấu tranh chính trị và vũ trang, dẫn đến phong trào Đồng khởi (1959–1960).',
    difficulty: 'medium',
    tags: ['HNTW 15', 'Đồng khởi'],
    source: 'core',
  },
  {
    id: 'c2-10',
    chapter: 'chuong-2',
    question:
      'Đại hội đại biểu toàn quốc lần thứ III của Đảng (9/1960) xác định vai trò của cách mạng XHCN ở miền Bắc đối với sự nghiệp cách mạng cả nước như thế nào?',
    options: [
      'Giữ vai trò quyết định trực tiếp đối với việc giải phóng miền Nam',
      'Giữ vai trò quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam và đối với sự nghiệp thống nhất nước nhà',
      'Chỉ là hậu phương tạm thời về lương thực',
      'Hoàn toàn tách biệt với cách mạng miền Nam',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội III (9/1960) xác định: Cách mạng XHCN ở miền Bắc giữ vai trò QUYẾT ĐỊNH NHẤT đối với sự phát triển của toàn bộ cách mạng Việt Nam; còn cách mạng DTDCND ở miền Nam giữ vai trò QUYẾT ĐỊNH TRỰC TIẾP đối với sự nghiệp giải phóng miền Nam.',
    difficulty: 'medium',
    tags: ['Đại hội III', '1960'],
    source: 'core',
  },
  {
    id: 'c2-11',
    chapter: 'chuong-2',
    question:
      'Ở miền Nam Việt Nam, chiến thắng Ấp Bắc (1/1963) chứng minh khả năng quân và dân ta có thể đánh bại chiến lược chiến tranh nào của đế quốc Mỹ?',
    options: [
      'Chiến tranh đơn phương',
      'Chiến tranh đặc biệt',
      'Chiến tranh cục bộ',
      'Việt Nam hóa chiến tranh',
    ],
    correctIndex: 1,
    explanation:
      'Chiến thắng Ấp Bắc (2/1/1963) mở đầu khả năng đánh bại chiến thuật "trực thăng vận", "thiết xa vận" của Mỹ - ngụy, đánh dấu bước phá sản của chiến lược "Chiến tranh đặc biệt" (1961–1965).',
    difficulty: 'medium',
    tags: ['Chiến tranh đặc biệt', 'Ấp Bắc'],
    source: 'core',
  },
  {
    id: 'c2-12',
    chapter: 'chuong-2',
    question:
      'Trước việc Mỹ ồ ạt đưa quân viễn chinh vào miền Nam và leo thang đánh phá miền Bắc năm 1965, Hội nghị Trung ương 11 và 12 (năm 1965) của Đảng đã khẳng định quyết tâm gì?',
    options: [
      'Chuyển sang phòng ngự bị động hoàn toàn',
      'Phát động cuộc kháng chiến chống Mỹ, cứu nước trên phạm vi cả nước; đánh bại chiến lược "Chiến tranh cục bộ"',
      'Ngừng chi viện cho miền Nam để tập trung xây dựng miền Bắc',
      'Nhờ lực lượng quân đội nước ngoài vào trực tiếp chiến đấu thay ta',
    ],
    correctIndex: 1,
    explanation:
      'HNTW 11 (3/1965) và HNTW 12 (12/1965) phân tích sâu sắc tương quan lực lượng, khẳng định "chúng ta có đủ điều kiện đánh thắng giặc Mỹ xâm lược" và phát động chống Mỹ cứu nước trên phạm vi toàn quốc.',
    difficulty: 'medium',
    tags: ['HNTW 11 & 12', '1965'],
    source: 'core',
  },
  {
    id: 'c2-13',
    chapter: 'chuong-2',
    question:
      'Câu nói nổi tiếng "Không có gì quý hơn độc lập, tự do" được Chủ tịch Hồ Chí Minh khẳng định trong văn kiện nào?',
    options: [
      'Tuyên ngôn Độc lập (2/9/1945)',
      'Lời kêu gọi toàn quốc kháng chiến (19/12/1946)',
      'Lời kêu gọi chống Mỹ, cứu nước (17/7/1966)',
      'Di chúc (1969)',
    ],
    correctIndex: 2,
    explanation:
      'Ngày 17/7/1966, khi đế quốc Mỹ mở rộng đánh phá Hà Nội, Hải Phòng, Chủ tịch Hồ Chí Minh ra Lời kêu gọi đồng bào và chiến sĩ cả nước, khẳng định chân lý: "Không có gì quý hơn độc lập, tự do!".',
    difficulty: 'easy',
    tags: ['Hồ Chí Minh', '1966'],
    source: 'core',
  },
  {
    id: 'c2-14',
    chapter: 'chuong-2',
    question:
      'Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân năm 1968 đã tạo ra bước ngoặt chiến lược nào?',
    options: [
      'Giải phóng hoàn toàn miền Nam ngay trong năm 1968',
      'Làm phá sản chiến lược "Chiến tranh cục bộ", buộc Mỹ phải xuống thang chiến tranh, ngừng ném bom miền Bắc và ngồi vào bàn đàm phán tại Paris',
      'Buộc Mỹ rút hết quân trong vòng 30 ngày',
      'Kết thúc hoàn toàn chiến tranh ở Đông Dương',
    ],
    correctIndex: 1,
    explanation:
      'Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 giáng đòn bất ngờ làm lung lay ý chí xâm lược của Mỹ, buộc Tổng thống L. Johnson tuyên bố hạn chế ném bom miền Bắc và chấp nhận đàm phán với ta tại Hội nghị Paris.',
    difficulty: 'medium',
    tags: ['Mậu Thân 1968'],
    source: 'core',
  },
  {
    id: 'c2-15',
    chapter: 'chuong-2',
    question:
      'Thắng lợi quân sự nào cuối năm 1972 được ví như trận "Điện Biên Phủ trên không", trực tiếp buộc Mỹ phải ký Hiệp định Paris?',
    options: [
      'Chiến dịch Đường 9 - Nam Lào (1971)',
      'Cuộc chiến đấu 12 ngày đêm bảo vệ Hà Nội, Hải Phòng đánh bại cuộc tập kích B-52 của Mỹ (18–29/12/1972)',
      'Chiến dịch Quảng Trị (1972)',
      'Chiến dịch Tây Nguyên (3/1975)',
    ],
    correctIndex: 1,
    explanation:
      'Từ 18 đến 29/12/1972, quân dân miền Bắc đập tan cuộc tập kích chiến lược bằng máy bay B-52 vào Hà Nội, Hải Phòng ("Điện Biên Phủ trên không"), buộc Mỹ quay lại bàn đàm phán và ký Hiệp định Paris (27/1/1973).',
    difficulty: 'easy',
    tags: ['Điện Biên Phủ trên không', '1972'],
    source: 'core',
  },
  {
    id: 'c2-16',
    chapter: 'chuong-2',
    question:
      'Theo Hiệp định Paris ký ngày 27/01/1973, thắng lợi chiến lược lớn nhất mà Việt Nam giành được là gì?',
    options: [
      'Mỹ phải rút hết quân viễn chinh và quân chư hầu khỏi miền Nam Việt Nam, cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam',
      'Chính quyền Sài Gòn tự giải tán ngay lập tức',
      'Mỹ bồi thường toàn bộ chi phí chiến tranh và viện trợ không hoàn lại',
      'Thành lập chính phủ liên hiệp 3 thành phần ngay trong tháng 2/1973',
    ],
    correctIndex: 0,
    explanation:
      'Hiệp định Paris tạo ra cục diện "đánh cho Mỹ cút" (quân Mỹ và đồng minh phải rút hết khỏi miền Nam), làm thay đổi căn bản so sánh lực lượng có lợi cho ta để tiến tới "đánh cho ngụy nhào".',
    difficulty: 'medium',
    tags: ['Hiệp định Paris 1973'],
    source: 'core',
  },
  {
    id: 'c2-17',
    chapter: 'chuong-2',
    question:
      'Cuộc Tổng tiến công và nổi dậy mùa Xuân năm 1975 diễn ra qua ba chiến dịch lớn liên tiếp theo đúng thứ tự thời gian nào?',
    options: [
      'Huế - Đà Nẵng → Tây Nguyên → Chiến dịch Hồ Chí Minh',
      'Tây Nguyên → Huế - Đà Nẵng → Chiến dịch Hồ Chí Minh',
      'Chiến dịch Hồ Chí Minh → Tây Nguyên → Huế - Đà Nẵng',
      'Đông Nam Bộ → Tây Nguyên → Huế - Đà Nẵng',
    ],
    correctIndex: 1,
    explanation:
      'Cuộc Tổng tiến công mùa Xuân 1975 gồm 3 đòn chiến lược liên hoàn: Chiến dịch Tây Nguyên (4/3 – 24/3), Chiến dịch Huế - Đà Nẵng (21/3 – 29/3) và Chiến dịch Hồ Chí Minh (26/4 – 30/4/1975).',
    difficulty: 'easy',
    tags: ['Xuân 1975', 'Chiến dịch Hồ Chí Minh'],
    source: 'core',
  },
  {
    id: 'c2-18',
    chapter: 'chuong-2',
    question:
      'Phương châm tác chiến chỉ đạo Chiến dịch Hồ Chí Minh lịch sử tháng 4/1975 của Bộ Chính trị là gì?',
    options: [
      'Chậm chắc, đánh từng bước một',
      'Thần tốc, táo bạo, bất ngờ, chắc thắng',
      'Đánh chắc, tiến chắc',
      'Kiên quyết giữ vững thế phòng ngự',
    ],
    correctIndex: 1,
    explanation:
      'Ngày 7/4/1975, Đại tướng Võ Nguyên Giáp truyền đạt mệnh lệnh nổi tiếng của Bộ Chính trị: "Thần tốc, thần tốc hơn nữa; táo bạo, táo bạo hơn nữa..." với phương châm "Thần tốc, táo bạo, bất ngờ, chắc thắng".',
    difficulty: 'easy',
    tags: ['Chiến dịch Hồ Chí Minh'],
    source: 'core',
  },

  // ==================== CHƯƠNG 3: 1975 – NAY (18 câu) ====================
  {
    id: 'c3-1',
    chapter: 'chuong-3',
    question:
      'Sự kiện nào đánh dấu sự hoàn thành thống nhất nước nhà về mặt nhà nước sau năm 1975?',
    options: [
      'Đại hội đại biểu toàn quốc lần thứ IV (12/1976)',
      'Tổng tuyển cử bầu Quốc hội chung của nước Việt Nam thống nhất (25/4/1976) và kỳ họp thứ nhất Quốc hội khóa VI (6–7/1976)',
      'Hội nghị Hiệp thương chính trị giữa hai miền tại Hà Nội (1977)',
      'Ký kết Hiến pháp năm 1980',
    ],
    correctIndex: 1,
    explanation:
      'Ngày 25/4/1976, cuộc Tổng tuyển cử bầu Quốc hội chung cả nước diễn ra thắng lợi; kỳ họp thứ nhất Quốc hội khóa VI (24/6 – 3/7/1976) quyết định đặt tên nước là Cộng hòa Xã hội Chủ nghĩa Việt Nam, thủ đô là Hà Nội.',
    difficulty: 'medium',
    tags: ['Thống nhất đất nước', '1976'],
    source: 'core',
  },
  {
    id: 'c3-2',
    chapter: 'chuong-3',
    question:
      'Đại hội đại biểu toàn quốc lần thứ IV của Đảng (12/1976) đã quyết định đổi tên Đảng Lao động Việt Nam thành tên gọi nào?',
    options: [
      'Đảng Cộng sản Đông Dương',
      'Đảng Cộng sản Việt Nam',
      'Đảng Xã hội Chủ nghĩa Việt Nam',
      'Đảng Nhân dân Cách mạng Việt Nam',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội IV (12/1976) đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam và bầu đồng chí Lê Duẩn làm Tổng Bí thư.',
    difficulty: 'easy',
    tags: ['Đại hội IV', '1976'],
    source: 'core',
  },
  {
    id: 'c3-3',
    chapter: 'chuong-3',
    question:
      'Hội nghị Trung ương nào được coi là "bước đột phá đầu tiên" trong quá trình tìm tòi đổi mới kinh tế của Đảng trước năm 1986 với chủ trương làm cho sản xuất "bung ra"?',
    options: [
      'Hội nghị Trung ương 6 khóa IV (8/1979)',
      'Hội nghị Trung ương 8 khóa V (6/1985)',
      'Hội nghị Bộ Chính trị khóa V (8/1986)',
      'Hội nghị Trung ương 2 khóa VI (4/1987)',
    ],
    correctIndex: 0,
    explanation:
      'HNTW 6 khóa IV (8/1979) đề ra nhiều chủ trương khắc phục khuyết điểm trong quản lý kinh tế, khuyến khích sản xuất nông nghiệp và công nghiệp tiêu dùng, được gọi là bước đột phá đầu tiên làm cho sản xuất "bung ra".',
    difficulty: 'medium',
    tags: ['Đột phá trước Đổi mới', 'HNTW 6 khóa IV'],
    source: 'core',
  },
  {
    id: 'c3-4',
    chapter: 'chuong-3',
    question:
      'Chỉ thị 100-CT/TW (1/1981) của Ban Bí thư có nội dung chủ yếu gì?',
    options: [
      'Xóa bỏ hoàn toàn hợp tác xã nông nghiệp',
      'Thực hiện khoán sản phẩm đến nhóm và người lao động trong hợp tác xã nông nghiệp',
      'Cải cách giá - lương - tiền trên phạm vi toàn quốc',
      'Mở cửa khu kinh tế đặc biệt cho đầu tư nước ngoài',
    ],
    correctIndex: 1,
    explanation:
      'Chỉ thị 100-CT/TW (13/1/1981) về "khoán sản phẩm đến nhóm và người lao động" đã tạo động lực lớn cho nông dân, giúp sản lượng lương thực giai đoạn 1981–1985 tăng mạnh.',
    difficulty: 'easy',
    tags: ['Khoán 100', '1981'],
    source: 'core',
  },
  {
    id: 'c3-5',
    chapter: 'chuong-3',
    question:
      'Đại hội đại biểu toàn quốc lần thứ V của Đảng (3/1982) xác định ngành kinh tế nào là "mặt trận hàng đầu"?',
    options: [
      'Công nghiệp nặng',
      'Nông nghiệp',
      'Ngoại thương và du lịch',
      'Công nghiệp khai khoáng',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội V (3/1982) nhận định nước ta đang ở "chặng đường đầu tiên" của thời kỳ quá độ và xác định coi nông nghiệp là mặt trận hàng đầu, đưa nông nghiệp một bước lên sản xuất lớn XHCN.',
    difficulty: 'easy',
    tags: ['Đại hội V', 'Nông nghiệp'],
    source: 'core',
  },
  {
    id: 'c3-6',
    chapter: 'chuong-3',
    question:
      'Hội nghị Trung ương 8 khóa V (6/1985) — bước đột phá thứ hai trước Đổi mới — tập trung giải quyết vấn đề cốt lõi nào?',
    options: [
      'Xóa bỏ cơ chế tập trung quan liêu hành chính bao cấp, thực hiện cơ chế một giá và chuyển sang hạch toán kinh doanh XHCN (giá - lương - tiền)',
      'Ban hành Luật Đầu tư nước ngoài tại Việt Nam',
      'Gia nhập ASEAN và WTO',
      'Cổ phần hóa toàn bộ doanh nghiệp nhà nước',
    ],
    correctIndex: 0,
    explanation:
      'HNTW 8 khóa V (6/1985) dứt khoát chủ trương xóa bỏ cơ chế tập trung quan liêu bao cấp, giải quyết vấn đề giá - lương - tiền, thừa nhận quy luật của sản xuất hàng hóa.',
    difficulty: 'medium',
    tags: ['HNTW 8 khóa V', 'Giá lương tiền'],
    source: 'core',
  },
  {
    id: 'c3-7',
    chapter: 'chuong-3',
    question:
      'Đại hội đại biểu toàn quốc lần thứ VI (12/1986) — Đại hội khởi xướng công cuộc Đổi mới — đã bầu ai làm Tổng Bí thư?',
    options: [
      'Trường Chinh',
      'Nguyễn Văn Linh',
      'Đỗ Mười',
      'Phạm Văn Đồng',
    ],
    correctIndex: 1,
    explanation:
      'Tại Đại hội VI (12/1986), đồng chí Nguyễn Văn Linh được bầu làm Tổng Bí thư của Đảng, trực tiếp lãnh đạo công cuộc đổi mới toàn diện đất nước.',
    difficulty: 'easy',
    tags: ['Đại hội VI', 'Đổi mới 1986'],
    source: 'core',
  },
  {
    id: 'c3-8',
    chapter: 'chuong-3',
    question:
      'Ba chương trình kinh tế lớn được Đại hội VI (12/1986) đề ra nhằm ổn định tình hình kinh tế - xã hội là gì?',
    options: [
      'Công nghiệp nặng, Giao thông vận tải, Quốc phòng',
      'Lương thực - thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu',
      'Nông nghiệp, Du lịch, Công nghệ thông tin',
      'Kinh tế biển, Kinh tế số, Kinh tế xanh',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội VI chuyển hướng bố trí cơ cấu kinh tế, tập trung thực hiện 3 chương trình mục tiêu lớn: Lương thực - thực phẩm, Hàng tiêu dùng và Hàng xuất khẩu.',
    difficulty: 'easy',
    tags: ['Đại hội VI', '3 chương trình kinh tế'],
    source: 'core',
  },
  {
    id: 'c3-9',
    chapter: 'chuong-3',
    question:
      'Nghị quyết 10-NQ/TW của Bộ Chính trị (4/1988, thường gọi là "Khoán 10") tạo ra bước ngoặt gì cho nông nghiệp Việt Nam?',
    options: [
      'Biến Việt Nam từ nước thiếu ăn, phải nhập khẩu lương thực thành nước tự túc và bắt đầu xuất khẩu gạo từ năm 1989',
      'Thu hồi toàn bộ ruộng đất của nông dân về cho nhà nước',
      'Chỉ cho phép trồng cây công nghiệp dài ngày',
      'Chấm dứt hoàn toàn sản xuất lúa gạo ở đồng bằng sông Cửu Long',
    ],
    correctIndex: 0,
    explanation:
      'Nghị quyết 10 (4/1988) thừa nhận hộ gia đình xã viên là đơn vị kinh tế tự chủ, giao quyền sử dụng ruộng đất ổn định lâu dài. Kết quả chỉ một năm sau (1989), Việt Nam không chỉ đủ ăn mà còn xuất khẩu 1,4 triệu tấn gạo.',
    difficulty: 'medium',
    tags: ['Khoán 10', '1988'],
    source: 'core',
  },
  {
    id: 'c3-10',
    chapter: 'chuong-3',
    question:
      'Đại hội nào của Đảng lần đầu tiên khẳng định lấy Chủ nghĩa Mác - Lênin và Tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động?',
    options: [
      'Đại hội VI (1986)',
      'Đại hội VII (1991)',
      'Đại hội VIII (1996)',
      'Đại hội IX (2001)',
    ],
    correctIndex: 1,
    explanation:
      'Tại Đại hội VII (6/1991), trong Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (Cương lĩnh 1991), Đảng lần đầu tiên chính thức ghi nhận Tư tưởng Hồ Chí Minh cùng với Chủ nghĩa Mác - Lênin làm nền tảng tư tưởng.',
    difficulty: 'medium',
    tags: ['Đại hội VII', 'Cương lĩnh 1991'],
    source: 'core',
  },
  {
    id: 'c3-11',
    chapter: 'chuong-3',
    question:
      'Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1/1994) đã chỉ ra 4 nguy cơ lớn đối với cách mạng Việt Nam, đó là những nguy cơ nào?',
    options: [
      'Tụt hậu xa hơn về kinh tế; chệch hướng XHCN; nạn tham nhũng và tệ quan liêu; "diễn biến hòa bình" của các thế lực thù địch',
      'Thiên tai, dịch bệnh, biến đổi khí hậu và già hóa dân số',
      'Khủng hoảng thừa, giảm phát, thất nghiệp và đình công',
      'Chiến tranh lạnh, chạy đua vũ trang, khủng bố và ly khai',
    ],
    correctIndex: 0,
    explanation:
      'Hội nghị giữa nhiệm kỳ khóa VII (1/1994) chỉ ra 4 nguy cơ tồn tại song hành với thời cơ: tụt hậu xa hơn về kinh tế, chệch hướng XHCN, tham nhũng quan liêu, và âm mưu "diễn biến hòa bình".',
    difficulty: 'medium',
    tags: ['4 nguy cơ', 'Khóa VII'],
    source: 'core',
  },
  {
    id: 'c3-12',
    chapter: 'chuong-3',
    question:
      'Đại hội VIII của Đảng (6/1996) đánh dấu bước chuyển lịch sử nào của đất nước?',
    options: [
      'Bắt đầu thời kỳ quá độ lên CNXH trên cả nước',
      'Đưa nước ta ra khỏi khủng hoảng kinh tế - xã hội, chuyển sang thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa',
      'Chính thức gia nhập Tổ chức Thương mại Thế giới (WTO)',
      'Khởi xướng đường lối Đổi mới toàn diện',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội VIII (6/1996) tổng kết 10 năm Đổi mới, khẳng định đất nước đã ra khỏi khủng hoảng KT-XH và bước vào thời kỳ mới: đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước.',
    difficulty: 'easy',
    tags: ['Đại hội VIII', 'CNH-HĐH'],
    source: 'core',
  },
  {
    id: 'c3-13',
    chapter: 'chuong-3',
    question:
      'Mô hình kinh tế tổng quát của nước ta trong thời kỳ quá độ lên CNXH là "kinh tế thị trường định hướng xã hội chủ nghĩa" được chính thức xác định tại Đại hội nào?',
    options: [
      'Đại hội VI (1986)',
      'Đại hội VII (1991)',
      'Đại hội IX (2001)',
      'Đại hội XI (2011)',
    ],
    correctIndex: 2,
    explanation:
      'Tại Đại hội IX (4/2001), Đảng chính thức khẳng định: Đảng và nhân dân ta quyết tâm xây dựng đất nước theo con đường XHCN với mô hình kinh tế tổng quát là "kinh tế thị trường định hướng xã hội chủ nghĩa".',
    difficulty: 'medium',
    tags: ['Đại hội IX', 'KTTT định hướng XHCN'],
    source: 'core',
  },
  {
    id: 'c3-14',
    chapter: 'chuong-3',
    question:
      'Điểm mới nổi bật về công tác xây dựng Đảng và thành phần kinh tế được thông qua tại Đại hội X (4/2006) là gì?',
    options: [
      'Cho phép đảng viên làm kinh tế tư nhân (không giới hạn quy mô nếu chấp hành đúng pháp luật và Điều lệ Đảng)',
      'Xóa bỏ hoàn toàn khu vực kinh tế có vốn đầu tư nước ngoài (FDI)',
      'Chỉ phát triển kinh tế tập thể và hợp tác xã',
      'Không còn coi kinh tế nhà nước giữ vai trò chủ đạo',
    ],
    correctIndex: 0,
    explanation:
      'Đại hội X (4/2006) đánh dấu bước phát triển mới về nhận thức kinh tế nhiều thành phần khi chính thức cho phép đảng viên làm kinh tế tư nhân.',
    difficulty: 'medium',
    tags: ['Đại hội X', 'Kinh tế tư nhân'],
    source: 'core',
  },
  {
    id: 'c3-15',
    chapter: 'chuong-3',
    question:
      'Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (bổ sung, phát triển năm 2011) được thông qua tại Đại hội XI xác định xã hội XHCN mà nhân dân ta xây dựng có mấy đặc trưng?',
    options: [
      '6 đặc trưng',
      '7 đặc trưng',
      '8 đặc trưng',
      '10 đặc trưng',
    ],
    correctIndex: 2,
    explanation:
      'Cương lĩnh 1991 nêu 6 đặc trưng; đến Cương lĩnh bổ sung, phát triển năm 2011 (Đại hội XI) đã khái quát thành 8 đặc trưng của xã hội XHCN ở Việt Nam (bổ sung đặc trưng "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh" và "Có Nhà nước pháp quyền XHCN...").',
    difficulty: 'medium',
    tags: ['Đại hội XI', 'Cương lĩnh 2011'],
    source: 'core',
  },
  {
    id: 'c3-16',
    chapter: 'chuong-3',
    question:
      'Ba đột phá chiến lược được xác định từ Đại hội XI (2011) và tiếp tục hoàn thiện tại Đại hội XII, XIII gồm những nội dung nào?',
    options: [
      'Hoàn thiện thể chế kinh tế thị trường định hướng XHCN; Phát triển nguồn nhân lực (nhất là nhân lực chất lượng cao); Xây dựng hệ thống kết cấu hạ tầng đồng bộ',
      'Đột phá về thuế khóa, đột phá về ngân hàng và đột phá về xuất khẩu thô',
      'Phát triển công nghiệp nặng, quân sự và khai khoáng',
      'Mở rộng diện tích đất nông nghiệp, giảm đô thị hóa và hạn chế FDI',
    ],
    correctIndex: 0,
    explanation:
      'Ba đột phá chiến lược xuyên suốt các kỳ Đại hội XI, XII, XIII là: (1) Hoàn thiện thể chế phát triển (trọng tâm là thể chế KTTT định hướng XHCN), (2) Phát triển nguồn nhân lực chất lượng cao, (3) Xây dựng hệ thống kết cấu hạ tầng đồng bộ, hiện đại.',
    difficulty: 'easy',
    tags: ['3 đột phá chiến lược', 'Đại hội XI-XIII'],
    source: 'core',
  },
  {
    id: 'c3-17',
    chapter: 'chuong-3',
    question:
      'Theo Nghị quyết Đại hội XIII (1/2021), mục tiêu phát triển Việt Nam đến năm 2045 (kỷ niệm 100 năm thành lập nước) là gì?',
    options: [
      'Trở thành nước đang phát triển có công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp',
      'Trở thành nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao',
      'Trở thành nước phát triển, thu nhập cao',
      'Hoàn thành cơ bản mục tiêu xóa đói giảm nghèo',
    ],
    correctIndex: 2,
    explanation:
      'Đại hội XIII xác định 3 mốc chiến lược: 2025 (vượt mức thu nhập trung bình thấp), 2030 (công nghiệp hiện đại, thu nhập trung bình cao), và 2045 (trở thành nước phát triển, thu nhập cao).',
    difficulty: 'easy',
    tags: ['Đại hội XIII', 'Mục tiêu 2045'],
    source: 'core',
  },
  {
    id: 'c3-18',
    chapter: 'chuong-3',
    question:
      'Trong các bài học lớn của cách mạng Việt Nam được Đảng tổng kết từ thực tiễn lãnh đạo, bài học nào được đặt lên hàng đầu xuyên suốt từ khi thành lập Đảng đến công cuộc Đổi mới?',
    options: [
      'Nắm vững ngọn cờ độc lập dân tộc và chủ nghĩa xã hội',
      'Chỉ tập trung phát triển kinh tế đối ngoại',
      'Ưu tiên tuyệt đối công nghiệp nặng trước nông nghiệp',
      'Đóng cửa tự cung tự cấp về mọi mặt',
    ],
    correctIndex: 0,
    explanation:
      'Nắm vững ngọn cờ độc lập dân tộc và chủ nghĩa xã hội là bài học hàng đầu, là sợi chỉ đỏ xuyên suốt toàn bộ tiến trình cách mạng Việt Nam dưới sự lãnh đạo của Đảng.',
    difficulty: 'easy',
    tags: ['Bài học kinh nghiệm'],
    source: 'core',
  },
  {
    id: 'c3-19',
    chapter: 'chuong-3',
    question:
      'Đại hội đại biểu toàn quốc lần thứ XIV của Đảng (01/2026) tại Hà Nội xác lập bước ngoặt lịch sử mở ra kỷ nguyên phát triển mới nào và do ai làm Tổng Bí thư?',
    options: [
      'Kỷ nguyên công nghiệp hóa truyền thống — Tổng Bí thư Nguyễn Phú Trọng',
      'Kỷ nguyên vươn mình của dân tộc Việt Nam — Tổng Bí thư Tô Lâm',
      'Kỷ nguyên hội nhập khu vực Đông Nam Á — Tổng Bí thư Nông Đức Mạnh',
      'Kỷ nguyên kinh tế kế hoạch hóa tập trung — Tổng Bí thư Đỗ Mười',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội XIV (01/2026) tại Hà Nội bầu đồng chí Tô Lâm làm Tổng Bí thư, xác lập bước ngoặt lịch sử mở ra "Kỷ nguyên vươn mình của dân tộc Việt Nam" và tổng kết 40 năm Đổi mới (1986–2026).',
    difficulty: 'easy',
    tags: ['Đại hội XIV', 'Tô Lâm', 'Kỷ nguyên vươn mình'],
    source: 'core',
  },
  {
    id: 'c3-20',
    chapter: 'chuong-3',
    question:
      'Phương châm hành động của Đại hội đại biểu toàn quốc lần thứ XIV (01/2026) là gì?',
    options: [
      'Đoàn kết - Dân chủ - Kỷ cương - Sáng tạo - Phát triển',
      'Đoàn kết - Trí tuệ - Dân chủ - Đổi mới - Bền vững',
      'Đoàn kết - Tự chủ - Kỷ cương - Đột phá - Phát triển',
      'Đổi mới - Hội nhập - Ổn định - Phát triển nhanh',
    ],
    correctIndex: 2,
    explanation:
      'Đại hội XIV (01/2026) nêu rõ phương châm: "Đoàn kết - Tự chủ - Kỷ cương - Đột phá - Phát triển", đòi hỏi quyết tâm chính trị rất cao và năng lực thi hành thực tế.',
    difficulty: 'medium',
    tags: ['Đại hội XIV', 'Phương châm'],
    source: 'core',
  },
  {
    id: 'c3-21',
    chapter: 'chuong-3',
    question:
      'Gắn với tinh thần Đại hội XIV và tổng kết 40 năm Đổi mới (1986–2026), cuộc cách mạng tinh gọn bộ máy hệ thống chính trị "hiệu năng, hiệu lực, hiệu quả" được triển khai theo nghị quyết trọng tâm nào?',
    options: [
      'Nghị quyết 10-NQ/TW (Khoán 10)',
      'Nghị quyết 18-NQ/TW',
      'Chỉ thị 100-CT/TW',
      'Nghị quyết Trung ương 8 khóa V',
    ],
    correctIndex: 1,
    explanation:
      'Tiến hành cuộc cách mạng tinh gọn tổ chức bộ máy của hệ thống chính trị hoạt động hiệu năng, hiệu lực, hiệu quả theo tinh thần Nghị quyết 18-NQ/TW là một điểm nhấn lớn gắn với Đại hội XIV.',
    difficulty: 'medium',
    tags: ['Đại hội XIV', 'Tinh gọn bộ máy', 'NQ18-NQ/TW'],
    source: 'core',
  },
  {
    id: 'c3-22',
    chapter: 'chuong-3',
    question:
      'Về định hướng phát triển kinh tế và mô hình tăng trưởng, Đại hội XIV (01/2026) đề ra những giải pháp chiến lược đột phá nào?',
    options: [
      'Duy trì tăng trưởng thấp ổn định và ưu tiên kinh tế tự cung tự cấp',
      'Đột phá thể chế giải phóng mọi nguồn lực; đổi mới mô hình phát triển dựa trên khoa học - công nghệ, chuyển đổi số, tự chủ chiến lược và thúc đẩy tăng trưởng 2 con số',
      'Chỉ tập trung vào xuất khẩu tài nguyên thô và lao động giá rẻ',
      'Tái lập cơ chế bao cấp qua giá và tem phiếu',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội XIV đề ra các giải pháp chiến lược thúc đẩy tăng trưởng 2 con số; đổi mới mô hình phát triển dựa trên KH-CN, chuyển đổi số và tự chủ chiến lược; đột phá thể chế nhằm giải phóng mọi nguồn lực quốc gia.',
    difficulty: 'easy',
    tags: ['Đại hội XIV', 'Tăng trưởng 2 con số', 'Chuyển đổi số'],
    source: 'core',
  },
];
