import { ChapterId } from '../types';

export interface QuickFact {
  id: string;
  number: number;
  chapter: ChapterId;
  prompt: string;
  answer: string;
}

// Bộ 200 câu hỏi-đáp nhanh trích xuất từ doc/200 cau.pdf
export const QUICK_FACTS: QuickFact[] = [
  {
    "id": "qf-1",
    "number": 1,
    "chapter": "chuong-0",
    "prompt": "Nhiệm vụ quan trọng nhất của môn LSĐ",
    "answer": "Làm sáng tỏ điều kiện lịch sử, quá trình ra đời tất yếu của Đảng Cộng sản Việt Nam - bộ tham mưu chiến đấu của giai cấp công nhân và dân tộc Việt Nam"
  },
  {
    "id": "qf-2",
    "number": 2,
    "chapter": "chuong-1",
    "prompt": "Chủ nghĩa Mác - Lenin ra đời năm nào",
    "answer": "2/1848"
  },
  {
    "id": "qf-3",
    "number": 3,
    "chapter": "chuong-1",
    "prompt": "trước Pháp vào, VN có 2 giai cấp",
    "answer": "nông dân + địa chủ"
  },
  {
    "id": "qf-4",
    "number": 4,
    "chapter": "chuong-1",
    "prompt": "Pháp nổ súng lần đầu tại Đà Nẵng năm?",
    "answer": "1/9/1858 Liên quân Pháp - Tây Ban Nha"
  },
  {
    "id": "qf-5",
    "number": 5,
    "chapter": "chuong-1",
    "prompt": "hiệp ước chia nước ta",
    "answer": "bắc kì, trung kì ,nam kì: Hiệp ước Harmand 1883"
  },
  {
    "id": "qf-6",
    "number": 6,
    "chapter": "chuong-1",
    "prompt": "Patơnốt (Patenôtre) - triều Nguyễn ký đầu hàng Pháp",
    "answer": "1884"
  },
  {
    "id": "qf-7",
    "number": 7,
    "chapter": "chuong-1",
    "prompt": "Xã hội Việt Nam dưới thời thực dân Pháp thống trị có tính chất gì?",
    "answer": "thuộc địa nửa phong kiến"
  },
  {
    "id": "qf-8",
    "number": 8,
    "chapter": "chuong-1",
    "prompt": "Xã hội Việt Nam dưới ách thống trị của thực dân Pháp có mấy mâu thuẫn vừa cơ bản vừa chủ yếu?",
    "answer": "2"
  },
  {
    "id": "qf-9",
    "number": 9,
    "chapter": "chuong-1",
    "prompt": "Cuộc khai thác thuộc địa lần thứ 1 của Pháp tại VN?",
    "answer": "1897-1914"
  },
  {
    "id": "qf-10",
    "number": 10,
    "chapter": "chuong-1",
    "prompt": "Giai cấp công nhân ra đời năm nào",
    "answer": "1897-1914 ( Cuộc khai thác thuộc địa lần 1)"
  },
  {
    "id": "qf-11",
    "number": 11,
    "chapter": "chuong-1",
    "prompt": "Giai cấp nào sau đây là lực lượng tiên quyết và triệt để nhất trong cuộc đấu tranh chống TD Pháp áp bức bóc lột nhân dân ta kiên quyết và triệt để nhất",
    "answer": "Công nhân"
  },
  {
    "id": "qf-12",
    "number": 12,
    "chapter": "chuong-1",
    "prompt": "Giai cấp công nhân có mấy đặc điểm riêng?",
    "answer": "3"
  },
  {
    "id": "qf-13",
    "number": 13,
    "chapter": "chuong-1",
    "prompt": "Giai cấp ra đời sau giai cấp công nhân",
    "answer": "tư sản"
  },
  {
    "id": "qf-14",
    "number": 14,
    "chapter": "chuong-1",
    "prompt": "Nhận thức mang tính giác ngộ đầu tiên của Nguyễn Tất Thành trong quá trình tìm đường cứu nước là gì?",
    "answer": "Ở đâu bọn đế quốc thực dân cũng tàn bạo độc ác, ở đâu người lao động cũng bị bóc lột dã man"
  },
  {
    "id": "qf-15",
    "number": 15,
    "chapter": "chuong-1",
    "prompt": "Nhận định CMT10 Nga đã mở ra thời đại mới \"thời đại cách mạng chống đế quốc, thời đại giải phóng dân tộc\" là của ai?",
    "answer": "Hồ Chí Minh"
  },
  {
    "id": "qf-16",
    "number": 16,
    "chapter": "chuong-1",
    "prompt": "Quốc tế III hoạt động trong tgian nào?",
    "answer": "(1919 - 1943)"
  },
  {
    "id": "qf-17",
    "number": 17,
    "chapter": "chuong-1",
    "prompt": "Cuộc khai thác thuộc địa lần thứ 2 của Pháp tại VN?",
    "answer": "1919-1929"
  },
  {
    "id": "qf-18",
    "number": 18,
    "chapter": "chuong-1",
    "prompt": "Bác Hồ đã gia nhập Đảng nào của Pháp",
    "answer": "Đảng xã hội Pháp 1919"
  },
  {
    "id": "qf-19",
    "number": 19,
    "chapter": "chuong-1",
    "prompt": "Ai là người ký vào bản sách An Nam?",
    "answer": "18/6/1919: Nguyễn Ái Quốc ký; bản yêu sách gồm 8 điểm"
  },
  {
    "id": "qf-20",
    "number": 20,
    "chapter": "chuong-1",
    "prompt": "Sơ thảo luận cương của Lê nin",
    "answer": "7/1920"
  },
  {
    "id": "qf-21",
    "number": 21,
    "chapter": "chuong-1",
    "prompt": "Sơ thảo luận cương Lenin có bao nhiêu luận điểm?",
    "answer": "Bản Sơ thảo gồm 12 luận điểm"
  },
  {
    "id": "qf-22",
    "number": 22,
    "chapter": "chuong-1",
    "prompt": "\" giây phút Bác khóc..\"",
    "answer": "sơ thảo luận cương"
  },
  {
    "id": "qf-23",
    "number": 23,
    "chapter": "chuong-1",
    "prompt": "Tác Phẩm Đường Kách mệnh của Nguyễn Ái quốc nêu lên bao nhiêu điều về tư cách người cách mệnh",
    "answer": "Trong tác phẩm, Người đã nêu lên 23 điểm thuộc \"tư cách một người cách mệnh\""
  },
  {
    "id": "qf-24",
    "number": 24,
    "chapter": "chuong-1",
    "prompt": "Pháp cấm truyền bá tư tưởng vô sản vào năm nào?",
    "answer": "Khoảng 1927"
  },
  {
    "id": "qf-25",
    "number": 25,
    "chapter": "chuong-1",
    "prompt": "\"Thanh trừ trí phú địa hào đào tận gốc trốc tận rễ\" là chủ trương trong những năm 1930-1931 của tổ chức nào",
    "answer": "Xứ ủy Trung Kỳ"
  },
  {
    "id": "qf-26",
    "number": 26,
    "chapter": "chuong-1",
    "prompt": "Sự kiện thành lập đảng 1930 có nhiệm vụ gì?",
    "answer": "Đánh dấu sự thống nhất các tổ chức cộng sản ở Việt Nam,"
  },
  {
    "id": "qf-27",
    "number": 27,
    "chapter": "chuong-1",
    "prompt": "\"Đảng Cộng sản Việt Nam tổ chức ra để lãnh đạo quần chúng lao khổ làm giai cấp tranh đấu, để tiêu trừ tư bản đế quốc chủ nghĩa, làm cho thực hiện xã hội cộng sản\"",
    "answer": "Cương lĩnh đầu tiên (1930)"
  },
  {
    "id": "qf-28",
    "number": 28,
    "chapter": "chuong-1",
    "prompt": "có bn nhiệm vụ nêu ra trong cương lĩnh đầu tiên?",
    "answer": "3"
  },
  {
    "id": "qf-29",
    "number": 29,
    "chapter": "chuong-1",
    "prompt": "\"làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản\"nằm trong văn bản nào",
    "answer": "Chánh cương vắn tắt"
  },
  {
    "id": "qf-30",
    "number": 30,
    "chapter": "chuong-1",
    "prompt": "Cuộc tổng bãi công của công nhân khu Bến Thủy - Vinh 8/1930 đánh dấu một thời kỳ như thế nào",
    "answer": "một thời kỳ mới, thời kỳ đấu tranh kịch liệt đã đến"
  },
  {
    "id": "qf-31",
    "number": 31,
    "chapter": "chuong-1",
    "prompt": "Sự kiên nào đánh dấu \" một thời ký mới, thời kỳ đấu tranh kịch liệt đã đến\"",
    "answer": "Khu công nghiệp Bến Thủy - Vinh ( 8/1930)"
  },
  {
    "id": "qf-32",
    "number": 32,
    "chapter": "chuong-1",
    "prompt": "luận cương ctri(10/1930) khác cương lĩnh chính trị(2/1930) ở điểm nào",
    "answer": "Nhiệm vụ cách mạng: đánh đổ phong kiến và đế quốc; động lực cách mạng: công nhân và nông dân"
  },
  {
    "id": "qf-33",
    "number": 33,
    "chapter": "chuong-1",
    "prompt": "Khi đánh giá về chánh cương vắn tắt và sách lược vắn do hội nghị hợp nhất vào tháng 2/1930 thông qua, hội nghị lần thứ nhất ban chấp hành TW đảng 10/1930 \"Chánh cương vắn tắt và Sách lược vắn tắt phạm sai lầm...\"",
    "answer": "Rất nguy hiểm"
  },
  {
    "id": "qf-34",
    "number": 34,
    "chapter": "chuong-1",
    "prompt": "Luận cương chính trị của đảng CS Đông Dương đc thông qua vào thời gian nào",
    "answer": "10/1930"
  },
  {
    "id": "qf-35",
    "number": 35,
    "chapter": "chuong-1",
    "prompt": "BCH TW quyết định đổi tên Đảng CSVN thành ĐCS Đông Dương trong hội nghị nào",
    "answer": "Hội nghị lần thứ 1 ( 14-30/10/1930) tại Hương Cảng, Trung Quốc"
  },
  {
    "id": "qf-36",
    "number": 36,
    "chapter": "chuong-1",
    "prompt": "Hội nghị lần thứ 1 ( T10/1930) bầu ai làm TBT",
    "answer": "Trần Phú"
  },
  {
    "id": "qf-37",
    "number": 37,
    "chapter": "chuong-1",
    "prompt": "TBT đầu tiên",
    "answer": "Trần Phú ( Trần Phú > Lê Hồng Phong > Hà Huy Tập > Nguyễn Văn Cừ > Trường Chinh > Lê Duẩn > Nguyễn Văn Linh > Đỗ Mười > Lê Khả Phiêu > Nông Đức Mạnh > Nguyễn Phú Trọng)"
  },
  {
    "id": "qf-38",
    "number": 38,
    "chapter": "chuong-1",
    "prompt": "Hội nghị TW 10/1930 đã quyết định thủ tiêu VB nào?",
    "answer": "Chánh cương vắn tắt và Sách lược vắn tắt ( maybe)"
  },
  {
    "id": "qf-39",
    "number": 39,
    "chapter": "chuong-1",
    "prompt": "Phương pháp cách mạng của luận cương chính trị (10/1930)",
    "answer": "\"võ trang bạo động\""
  },
  {
    "id": "qf-40",
    "number": 40,
    "chapter": "chuong-1",
    "prompt": "Pháp buộc dân cày ra \"đầu thú\"",
    "answer": "1-1931"
  },
  {
    "id": "qf-41",
    "number": 41,
    "chapter": "chuong-1",
    "prompt": "Câu nói cuối cùng của TBT Trần Phú",
    "answer": "\"hãy giữ vững chí khí chiến đấu!\" (6/9/1931)"
  },
  {
    "id": "qf-42",
    "number": 42,
    "chapter": "chuong-1",
    "prompt": "chương trình hành động",
    "answer": "15-6-1932"
  },
  {
    "id": "qf-43",
    "number": 43,
    "chapter": "chuong-1",
    "prompt": "Đại Hội 1 (1935) có bao nhiêu bài học kinh nghiệm? Nhiệm vụ trọng tâm?",
    "answer": "3"
  },
  {
    "id": "qf-44",
    "number": 44,
    "chapter": "chuong-1",
    "prompt": "Ý nghĩa phong trào 36-39",
    "answer": "là cuộc diễn tập của Đảng và quần chúng chuẩn bị cho Cách mạng tháng Tám năm 1945."
  },
  {
    "id": "qf-45",
    "number": 45,
    "chapter": "chuong-1",
    "prompt": "Chung quanh vấn đề chiến sách mới năm bao nhiêu?",
    "answer": "10/1936"
  },
  {
    "id": "qf-46",
    "number": 46,
    "chapter": "chuong-1",
    "prompt": "Toàn quyền Đông Dương ra nghị đị cấm tuyên truyền cộng sản, đặt ĐCS Đông Dương ra ngoài vòng pháp luật, giải tán các hội đoàn, đóng cửa các tờ báo và nhà xuất bản, cấm hội họp và tụ tập đông người... Vào thời gian nào",
    "answer": "9/1939"
  },
  {
    "id": "qf-47",
    "number": 47,
    "chapter": "chuong-1",
    "prompt": "Mặt trận thống nhất dân tộc phản đế Đông Dương",
    "answer": "11-1939"
  },
  {
    "id": "qf-48",
    "number": 48,
    "chapter": "chuong-1",
    "prompt": "Bác Hồ dự đoán Việt Nam độc lập trong tác phẩm nào?",
    "answer": "Lịch sử nước ta 1941"
  },
  {
    "id": "qf-49",
    "number": 49,
    "chapter": "chuong-1",
    "prompt": "sự ra đời của Mặt trận Việt Minh",
    "answer": "Hội nghị Trung ương Đảng lần thứ VIII (5/1941)"
  },
  {
    "id": "qf-50",
    "number": 50,
    "chapter": "chuong-1",
    "prompt": "Tại đại hội TW lần thứ 8 (5/1941), Đảng ta đã quyết định tạm gác khẩu hiệu \"đánh đổ địa chủ, chia ruộng đất cho dân cày\" và thay bằng khẩu hiệu gì",
    "answer": "tịch thu ruộng đất của bọn đế quốc và Việt gian chia cho dân cày nghèo, chia lại ruộng công, giảm tô, giảm tức."
  },
  {
    "id": "qf-51",
    "number": 51,
    "chapter": "chuong-1",
    "prompt": "Nhận định \" Cuộc cách mạng ở Đông Dương hiện tại không phải là 1 cuộc cách mạng dân quyền, cuộc cách mạng giải quyết 1 vấn đề cần kíp \"dân tộc giải phóng\" được Đảng ta đưa ra ở hội nghị Trung Ương nào?",
    "answer": "Hội nghị Trung ương 8 (tháng 5-1941)"
  },
  {
    "id": "qf-52",
    "number": 52,
    "chapter": "chuong-1",
    "prompt": "Nguyễn Ái Quốc trên đường đi công tác Trung Quốc bị quân Trung Hoa dân quốc bắt giữ trong thời gian nào",
    "answer": "8/1942 - 9/1943"
  },
  {
    "id": "qf-53",
    "number": 53,
    "chapter": "chuong-1",
    "prompt": "Tổng bộ Việt Minh ra sửa soạn khởi nghĩa năm?",
    "answer": "1943"
  },
  {
    "id": "qf-54",
    "number": 54,
    "chapter": "chuong-1",
    "prompt": "Hội Văn hóa cứu quốc Việt Nam ra đời năm nào",
    "answer": "Cuối năm 1944"
  },
  {
    "id": "qf-55",
    "number": 55,
    "chapter": "chuong-2",
    "prompt": "Chỉ thị \" Nhật-Pháp bắn nhau và hành động của chúng ta\" của ban thường vụ TW Đảng (12/3/1945) đã xác định nhiệm vụ trọng tâm của cách mạng trong giai đoạn sau 9/3/1945 là gi?",
    "answer": "Phát động một cao trào kháng Nhật cứu nước mạnh mẽ để làm tiền đề cho cuộc tổng khởi nghĩa"
  },
  {
    "id": "qf-56",
    "number": 56,
    "chapter": "chuong-2",
    "prompt": "Lệnh tổng khởi nghĩa toàn quốc ( Quân lệnh số 1)",
    "answer": "13-8-1945"
  },
  {
    "id": "qf-57",
    "number": 57,
    "chapter": "chuong-1",
    "prompt": "Khởi nghĩa Tân trào",
    "answer": "14-15/8/1945"
  },
  {
    "id": "qf-58",
    "number": 58,
    "chapter": "chuong-1",
    "prompt": "Ngày 14-15/8/1945 hội nghị toàn quốc của Đảng họp ở Tân Trào, hội nghị xác định 3 nguyên tắc chỉ đạo khởi nghĩa là gì",
    "answer": "Tập trung thống nhất và kịp thời"
  },
  {
    "id": "qf-59",
    "number": 59,
    "chapter": "chuong-1",
    "prompt": "Bản Tuyên ngôn độc ập lập được Bác Viết ở đâu?",
    "answer": "Gác nhà số 48, phố Hàng Ngang, Hà Nội"
  },
  {
    "id": "qf-60",
    "number": 60,
    "chapter": "chuong-2",
    "prompt": "\" .. là hoa, là quả, là đổ máu và hi sinh..\"",
    "answer": "Tuyên ngôn độc lập (2/9/1945)"
  },
  {
    "id": "qf-61",
    "number": 61,
    "chapter": "chuong-2",
    "prompt": "Đảng ta đã phát động phong trào gì để ủng hộ nhân lực cho Nam bộ kháng chiến chống pháp từ ngày 23/9/1945",
    "answer": "Phong trào \"Nam tiến\""
  },
  {
    "id": "qf-62",
    "number": 62,
    "chapter": "chuong-2",
    "prompt": "Chỉ thị kháng chiến kiến quốc năm bao nhiêu?",
    "answer": "25/11/1945"
  },
  {
    "id": "qf-63",
    "number": 63,
    "chapter": "chuong-2",
    "prompt": "Những khó khăn thách thức lớn đối với cách mạng VN sau CM T8/1945 là gì",
    "answer": "Hơn 90% dân số k biết chữ, các thế lực đế quốc, phản động bao vây chống phá, kinh tế kiệt quệ và nạn đói hoành hành"
  },
  {
    "id": "qf-64",
    "number": 64,
    "chapter": "chuong-1",
    "prompt": "Chủ trương của Đảng ta trong việc đối phó với quân Tưởng sau CM T8 là",
    "answer": "Nhượng bộ cho quân Tưởng một số quyền lợi về chính trị và kinh tế"
  },
  {
    "id": "qf-65",
    "number": 65,
    "chapter": "chuong-2",
    "prompt": "Phong trào mà Đảng ta đã vận động nhân dân chống nạn mù chữ diễn ra sau CM T8/1945",
    "answer": "Bình dân học vụ"
  },
  {
    "id": "qf-66",
    "number": 66,
    "chapter": "chuong-1",
    "prompt": "Khẩu hiệu trong thời kì Pháp quay lại xâm lược lần 2?",
    "answer": "\"Dân tộc trên hết, Tổ quốc trên hết\""
  },
  {
    "id": "qf-67",
    "number": 67,
    "chapter": "chuong-2",
    "prompt": "Lực lượng quân sự được thành lập những ngày đầu kháng chiến",
    "answer": "1946-1947"
  },
  {
    "id": "qf-68",
    "number": 68,
    "chapter": "chuong-2",
    "prompt": "Ý nghĩa chính trị của cuộc tổng tuyển cử 6/1/1946 và việc bầu cử hội đồng nhân dân các cấp",
    "answer": "Tạo cơ sở pháp lí vững chắc cho quần chúng cách mạng, nâng cao uy tín của nước Việt Nam Dân chủ Cộng hòa và Khơi dậy và phát huy tinh thần yêu nước, tinh thần làm chủ đất nước, giáng một đòn vào âm mưu xuyên tạc, chia rẽ của kẻ thù đối với chế độ mới."
  },
  {
    "id": "qf-69",
    "number": 69,
    "chapter": "chuong-2",
    "prompt": "Chủ tịch Hồ Chí Minh thay mặt Chính phủ ta ký với đại diện Chính phủ Pháp bản Hiệp định sơ bộ",
    "answer": "6-3-1946"
  },
  {
    "id": "qf-70",
    "number": 70,
    "chapter": "chuong-2",
    "prompt": "Chỉ thị Hoà để tiến",
    "answer": "9-3-1946"
  },
  {
    "id": "qf-71",
    "number": 71,
    "chapter": "chuong-2",
    "prompt": "Lời kêu gọi toàn quốc kháng chiến ra đời năm bao nhiêu?",
    "answer": "19/12/1946"
  },
  {
    "id": "qf-72",
    "number": 72,
    "chapter": "chuong-2",
    "prompt": "Tổng khởi nghĩa chống Pháp 60 ngày đêm",
    "answer": "1946 từ 20 giờ ngày 19 tháng 12"
  },
  {
    "id": "qf-73",
    "number": 73,
    "chapter": "chuong-2",
    "prompt": "Vì sao cuộc kháng chiến chống Pháp của nhân dân ta diễn ra trước tiên ở các đô thị",
    "answer": "Để giam chân quân Pháp ở các đô thị, bảo vệ cơ quan đầu não và rút dần lực lượng lên Việt Bắc"
  },
  {
    "id": "qf-74",
    "number": 74,
    "chapter": "chuong-2",
    "prompt": "Chiến dịch Việt Bắc Thu - Đông",
    "answer": "1947"
  },
  {
    "id": "qf-75",
    "number": 76,
    "chapter": "chuong-2",
    "prompt": "ý nghĩa của việt Bắc thu đông",
    "answer": "Đập tan âm mưu đen tối của địch. Bảo vệ được cơ quan đầu não. Căn cứ địa Việt Bắc được giữ vững và mở rộng. Ta giành được thế chủ động và đẩy địch vào thế bị động."
  },
  {
    "id": "qf-76",
    "number": 77,
    "chapter": "chuong-2",
    "prompt": "Pháp buộc phải chuyển qua chiến lược đánh lâu dài từ khi nào",
    "answer": "Sau thất bại của cuộc tiến công lên Việt Bắc 1947"
  },
  {
    "id": "qf-77",
    "number": 78,
    "chapter": "chuong-2",
    "prompt": "Khi thực dân Pháp tiến công lên Việt bắc Thu Đông năm 1947, Đảng ta đã có chỉ thị gì?",
    "answer": "\"Phải phá tan cuộc tiến công mùa đông của giặc Pháp\""
  },
  {
    "id": "qf-78",
    "number": 80,
    "chapter": "chuong-1",
    "prompt": "Quân hàm Võ Nguyên Giáp được phong thời gian nào",
    "answer": "20-1-1948"
  },
  {
    "id": "qf-79",
    "number": 82,
    "chapter": "chuong-2",
    "prompt": "Ý nghĩa quan trọng nhất của chiến thắng Biên giới thu - đông năm 6/1950 là gì?",
    "answer": "thế chủ động để thắng lợi"
  },
  {
    "id": "qf-80",
    "number": 83,
    "chapter": "chuong-2",
    "prompt": "Chiến dịch Biên giới Thu Đông ( chiến dich LHP 2)",
    "answer": "6-1950"
  },
  {
    "id": "qf-81",
    "number": 84,
    "chapter": "chuong-2",
    "prompt": "Tính chất cách mạng",
    "answer": "dân tộc dân chủ nhân dân, 1 phần thuộc địa, nửa phong kiến: qua Đh 2 tháng 2/1951"
  },
  {
    "id": "qf-82",
    "number": 85,
    "chapter": "chuong-2",
    "prompt": "Đại Hội 2 có bao nhiêu bài học kinh nghiệm? Nhiệm vụ trọng tâm?",
    "answer": "3"
  },
  {
    "id": "qf-83",
    "number": 86,
    "chapter": "chuong-1",
    "prompt": "Tổng bí thư Đại hội Đảng Cộng sản Việt Nam lần thứ II là ai?",
    "answer": "Trường Chinh"
  },
  {
    "id": "qf-84",
    "number": 88,
    "chapter": "chuong-1",
    "prompt": "Chính sách cải cách ruộng đất ra đời năm bao nhiêu?",
    "answer": "19/12/1953"
  },
  {
    "id": "qf-85",
    "number": 89,
    "chapter": "chuong-2",
    "prompt": "kháng chiến chông Mỹ, cứu nước",
    "answer": "(1954-1975)"
  },
  {
    "id": "qf-86",
    "number": 90,
    "chapter": "chuong-1",
    "prompt": "VN trải qua bao nhiêu năm chiến đấu chống đế quốc Mỹ xâm lược?",
    "answer": "21 năm"
  },
  {
    "id": "qf-87",
    "number": 91,
    "chapter": "chuong-2",
    "prompt": "Nhiệm vụ cách mạng Việt Nam dưới sự lãnh đạo của Đảng 1954 - 1975 là gì?",
    "answer": "xây dựng CNXH ở miền Bắc. háng chiến chống đế quốc Mĩ xâm lược, giải phóng miền Nam, thống nhất đất nước"
  },
  {
    "id": "qf-88",
    "number": 92,
    "chapter": "chuong-2",
    "prompt": "Chiến tranh đơn phương",
    "answer": "1954-1960"
  },
  {
    "id": "qf-89",
    "number": 93,
    "chapter": "chuong-2",
    "prompt": "Chiến tranh đơn phương chấm dứt với sự kiện nào?",
    "answer": "phong trào Đồng Khởi"
  },
  {
    "id": "qf-90",
    "number": 95,
    "chapter": "chuong-2",
    "prompt": "Điện Biên Phủ có mấy đợt",
    "answer": "3"
  },
  {
    "id": "qf-91",
    "number": 96,
    "chapter": "chuong-2",
    "prompt": "Tháng 7/1954 Hội nghị Hội nghị lần thứ 6 Ban Chấp hành Trung ương Đảng (Khoá II) xác định đối tượng là kẻ thù chính và trực tiếp và nhân dân Đông Dương?",
    "answer": "Đế quốc Mỹ"
  },
  {
    "id": "qf-92",
    "number": 97,
    "chapter": "chuong-2",
    "prompt": "tổng thống Vn cộng hoà đầu tiên là ai?",
    "answer": "Ngô Đình Diệm (7/7/1954)"
  },
  {
    "id": "qf-93",
    "number": 98,
    "chapter": "chuong-2",
    "prompt": "Ai dẫu đầu đoàn đại biểu Hiệp định Giơ-ne-vơ (24/7/1954)",
    "answer": "Phạm Văn Đồng"
  },
  {
    "id": "qf-94",
    "number": 99,
    "chapter": "chuong-2",
    "prompt": "Nghị quyết Bộ Chính trị, tháng 9/1954 nêu mấy nhiệm vũ cụ thể trước mắt của CM miền Nam?",
    "answer": "3"
  },
  {
    "id": "qf-95",
    "number": 100,
    "chapter": "chuong-2",
    "prompt": "Phong trào Đồng Khởi diễn ra vào thời gian nào?",
    "answer": "1959-1960"
  },
  {
    "id": "qf-96",
    "number": 101,
    "chapter": "chuong-2",
    "prompt": "Phong trào Đồng Khởi",
    "answer": "những năm 60 thế kỉ XX - ra đời sau Hn 15 ĐH 2 ( Cuối 59 đầu 60)"
  },
  {
    "id": "qf-97",
    "number": 102,
    "chapter": "chuong-2",
    "prompt": "Hội nghị TW lần thứ 16 của Đảng nêu lên mấy nguyên tắc xây dựng hợp tác xã?",
    "answer": "3 ( 4/1959)"
  },
  {
    "id": "qf-98",
    "number": 103,
    "chapter": "chuong-2",
    "prompt": "Chiến tranh đặc biệt",
    "answer": "1961-1965"
  },
  {
    "id": "qf-99",
    "number": 104,
    "chapter": "chuong-2",
    "prompt": "Đặc điểm của chiến tranh đặc biệt",
    "answer": "Vũ khí Mỹ + Cố vấn Mỹ + Lính ngụy"
  },
  {
    "id": "qf-100",
    "number": 105,
    "chapter": "chuong-2",
    "prompt": "Trọng tâm của chiến tranh đặc biệt",
    "answer": "dùng người Việt Nam đánh người Việt Nam"
  },
  {
    "id": "qf-101",
    "number": 106,
    "chapter": "chuong-2",
    "prompt": "Đường lối đưa miền Bắc đi lên chủ nghĩa xã hội và tiến hành CM dân tộc dân chủ ở miền Nam được đề ra ở đại hội mấy",
    "answer": "Đại hội Đảng lần thứ 3 (1960)"
  },
  {
    "id": "qf-102",
    "number": 107,
    "chapter": "chuong-1",
    "prompt": "Đại hội toàn quốc lần thứ III của Đảng đã xác định đường lối chung của cách mạng Việt Nam trong giai đoạn mới là?",
    "answer": "Thực hiện cách mạng XHCN ở miền Bắc và tiến hạnh CM DTDC ở miền Nam."
  },
  {
    "id": "qf-103",
    "number": 108,
    "chapter": "chuong-2",
    "prompt": "Đại Hội 3 có bao nhiêu bài học kinh nghiệm? Nhiệm vụ trọng tâm?",
    "answer": "2"
  },
  {
    "id": "qf-104",
    "number": 109,
    "chapter": "chuong-2",
    "prompt": "Cuộc khủng hoảng nội các chính quyền Sài Gòn diễn ra trong thời gian nào",
    "answer": "1963 – 1965"
  },
  {
    "id": "qf-105",
    "number": 110,
    "chapter": "chuong-2",
    "prompt": "Chiến tranh phá hoại miền Bắc lần 1 của Mĩ",
    "answer": "1964 - 1965."
  },
  {
    "id": "qf-106",
    "number": 111,
    "chapter": "chuong-1",
    "prompt": "Mỹ phá hoại miền Bắc bao nhiêu lần",
    "answer": "2"
  },
  {
    "id": "qf-107",
    "number": 112,
    "chapter": "chuong-2",
    "prompt": "Chiến tranh cục bộ",
    "answer": "1965 – 1968"
  },
  {
    "id": "qf-108",
    "number": 113,
    "chapter": "chuong-2",
    "prompt": "Lực lượng nào trong chiến tranh cục bộ không ngừng gia tăng về số lượng và vũ khí",
    "answer": "quân viễn chinh Mỹ"
  },
  {
    "id": "qf-109",
    "number": 114,
    "chapter": "chuong-1",
    "prompt": "đường lối kc tgian 65-68 của 2 miền",
    "answer": "- Bắc tập trung vào tăng cường sức mạnh quân đội, Nam tập trung vào đẩy mạnh phong trào giải phóng dân tộc, tăng cường hoạt động tình báo và đấu tranh chính trị"
  },
  {
    "id": "qf-110",
    "number": 115,
    "chapter": "chuong-1",
    "prompt": "Không có gì quý hơn độc lập, tự do",
    "answer": "Lời kêu gọi của Chủ tịch Hồ Chí Minh ngày 17-7-1966"
  },
  {
    "id": "qf-111",
    "number": 116,
    "chapter": "chuong-2",
    "prompt": "Chúng ta muốn hoà bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa\"",
    "answer": "\"Lời kêu gọi toàn quốc kháng chiến\" của Chủ tịch Hồ Chí Minh"
  },
  {
    "id": "qf-112",
    "number": 117,
    "chapter": "chuong-1",
    "prompt": "Câu nói",
    "answer": "\"Không có gì quý hơn độc lập, tự do\" là của Hồ Chí Minh: 17/7/1966"
  },
  {
    "id": "qf-113",
    "number": 118,
    "chapter": "chuong-2",
    "prompt": "Chiến dịch Mậu Thân diễn ra thời gian nào",
    "answer": "1968"
  },
  {
    "id": "qf-114",
    "number": 119,
    "chapter": "chuong-2",
    "prompt": "Vn hóa ctranh",
    "answer": "1969-1972"
  },
  {
    "id": "qf-115",
    "number": 120,
    "chapter": "chuong-2",
    "prompt": "Việt nam hóa chiến tranh kết thúc bằng chiến dịch nào",
    "answer": "kết thúc bằng chiến dịch Hồ Chí Minh"
  },
  {
    "id": "qf-116",
    "number": 121,
    "chapter": "chuong-2",
    "prompt": "Chiến tranh phá hoại miền Bắc lần 2 cảu Mĩ",
    "answer": "1972 – 1973."
  },
  {
    "id": "qf-117",
    "number": 122,
    "chapter": "chuong-2",
    "prompt": "Mỹ thả bom B52 phá hoại miền Bắc 12 ngày đêm vào thời gian nào?",
    "answer": "18 - 30/12/1972"
  },
  {
    "id": "qf-118",
    "number": 123,
    "chapter": "chuong-2",
    "prompt": "Hiệp đinh Paris ký ngày?",
    "answer": "27/1/1973"
  },
  {
    "id": "qf-119",
    "number": 124,
    "chapter": "chuong-2",
    "prompt": "Hiệp định ngoại giao bàn về kết thúc cuộc chiến tranh Việt Nam được đàm phán trong thời gian lâu nhất lịch sử Việt Nam thời kỳ hiện đại là hiệp định nào",
    "answer": "Hiệp định Pari"
  },
  {
    "id": "qf-120",
    "number": 125,
    "chapter": "chuong-2",
    "prompt": "Việt nam và vương quốc hà lan thành lập mqh trong năm nào?",
    "answer": "9/4/1973"
  },
  {
    "id": "qf-121",
    "number": 126,
    "chapter": "chuong-3",
    "prompt": "Chính quyền nào đã xé bỏ hiệp định Giơ ne vơ, cự tuyệt tổng tuyển cử thống nhất đất nước ( 25/4/1976 )",
    "answer": "Chính quyền Ngô Đình Diệm"
  },
  {
    "id": "qf-122",
    "number": 127,
    "chapter": "chuong-3",
    "prompt": "CÔNG NGHIỆP nặng trên cơ sở phát triển hợp lí nông nghiệp và công nghiệp nhẹ",
    "answer": "ĐH 4 (1976)"
  },
  {
    "id": "qf-123",
    "number": 128,
    "chapter": "chuong-3",
    "prompt": "Đảng đổi tên từ Đảng lao động sang Đảng CSVN vào Đại hội nào?",
    "answer": "Đại hội lần thứ IV (1976)"
  },
  {
    "id": "qf-124",
    "number": 129,
    "chapter": "chuong-3",
    "prompt": "Đại hội 4 (1976) đã xác định đường lối chung của cách mạng XHCN trong giai đoạn mới của nước ta là tiến hành cuộc cách mạng nào sau đây?",
    "answer": "chọn phương án không đúng: Cách mạng tư sản dân"
  },
  {
    "id": "qf-125",
    "number": 130,
    "chapter": "chuong-3",
    "prompt": "Nước cộng hòa xã hội chủ nghĩa VN gia nhập liên hợp quốc thời gian nào",
    "answer": "20/9/1977"
  },
  {
    "id": "qf-126",
    "number": 131,
    "chapter": "chuong-3",
    "prompt": "Chủ trương đổi mới công tác kế hoạch hóa và cải tiến chính sách kinh tế... làm cho sản xuất \"bung ra\" được nêu lên tại hội nghị nào của khóa IV?",
    "answer": "Hội nghị Trung ương 6 khoá IV (tháng 8-1979)"
  },
  {
    "id": "qf-127",
    "number": 132,
    "chapter": "chuong-3",
    "prompt": "Chỉ thị số 100 - CT/TW ( khoản 100)",
    "answer": "13/1/1981: khoán sản phẩm đến nhóm và người lao động trong các HTX nông nghiệp"
  },
  {
    "id": "qf-128",
    "number": 133,
    "chapter": "chuong-3",
    "prompt": "xây dựng cơ sở vật chất - kỹ thuật của chủ nghĩa xã hội, chủ yếu nhằm thúc đẩy sản xuất nông nghiệp, hàng tiêu dùng và xuất khẩu.",
    "answer": "ĐH 5 ( 1982)"
  },
  {
    "id": "qf-129",
    "number": 134,
    "chapter": "chuong-3",
    "prompt": "Đai hội 5 của Đảng (1982) đã có những điều chỉnh như thế nào về nội dung, bước đi, cách làm của công nghiệp hóa XHCN trong chặng đường đầu tiên, hãy chọn phương án không đúng",
    "answer": "Ưu tiên phát triển công nghiệp nặng một cách hợp lý"
  },
  {
    "id": "qf-130",
    "number": 135,
    "chapter": "chuong-3",
    "prompt": "TW chủ trương xóa bỏ cơ chế tập trung quan liêu hành chính bao cấp, lấy giá - lương - tiền là khâu đột phá để chuyển sang cơ chế hạch toán, kinh doanh xã hội CN ở Hội nghị nào?",
    "answer": "Hội nghị TW 8 (6/1985) khóa V"
  },
  {
    "id": "qf-131",
    "number": 136,
    "chapter": "chuong-3",
    "prompt": "Đổi mới tư duy kinh tế?",
    "answer": "Đại hội VI (1986)"
  },
  {
    "id": "qf-132",
    "number": 137,
    "chapter": "chuong-1",
    "prompt": "\"Nền kinh tế nhiều thành phần là 1 đặc trưng...\" được phát biểu từ Đại hội nào?",
    "answer": "Đại hội đại biểu toàn quốc lần thứ VI"
  },
  {
    "id": "qf-133",
    "number": 138,
    "chapter": "chuong-3",
    "prompt": "Bài học kinh nghiệm về đổi mới nếu ra tại ĐH VI",
    "answer": "4"
  },
  {
    "id": "qf-134",
    "number": 139,
    "chapter": "chuong-1",
    "prompt": "Phương châm CNH của Đại hội V với VI khác nhau ở",
    "answer": "chữ \" đồng thời\" và \"cơ sở\""
  },
  {
    "id": "qf-135",
    "number": 140,
    "chapter": "chuong-1",
    "prompt": "Thực hiện chính sách 4 giảm",
    "answer": "Giảm bội chi ngân sách, giảm nhịp độ tăng giá, giảm lạm phát, giảm khó khăn về đời sống nhân dân\" được đề ra trong đại hội mấy: Hội nghị TW 2 ( 4/1987) khóa VI"
  },
  {
    "id": "qf-136",
    "number": 141,
    "chapter": "chuong-3",
    "prompt": "Trung quốc chiếm đảo gạc ma",
    "answer": "3/1988"
  },
  {
    "id": "qf-137",
    "number": 142,
    "chapter": "chuong-3",
    "prompt": "VN bình thường hóa quan hệ với TQ năm nào?",
    "answer": "1991"
  },
  {
    "id": "qf-138",
    "number": 143,
    "chapter": "chuong-3",
    "prompt": "Cương lĩnh xây đất nước trong thời kỳ quá độ lên CNXH lần đầu tiên ra đời năm?",
    "answer": "Cương lĩnh năm 1991 _ Được Đai hội VII ( 24-27/6/1991)"
  },
  {
    "id": "qf-139",
    "number": 144,
    "chapter": "chuong-3",
    "prompt": "chủ đề...kỉ cương, đổi mới",
    "answer": "ĐH 7 ( 1991)"
  },
  {
    "id": "qf-140",
    "number": 145,
    "chapter": "chuong-3",
    "prompt": "VN làm bạn....",
    "answer": "ĐH 7 (1991)"
  },
  {
    "id": "qf-141",
    "number": 146,
    "chapter": "chuong-3",
    "prompt": "Lần đầu tiên CN mác + tư tưởng HCM",
    "answer": "ĐH 7 (1991)"
  },
  {
    "id": "qf-142",
    "number": 147,
    "chapter": "chuong-3",
    "prompt": "Đại hội 7 của Đảng năm 1991 đã nêu lên mấy bài học kinh nghiệm bước đầu về đổi mới",
    "answer": "5 bài học kinh nghiệm"
  },
  {
    "id": "qf-143",
    "number": 148,
    "chapter": "chuong-3",
    "prompt": "Việt Nam bình thường hóa quan hệ với Trung Quốc vào thời gian nào",
    "answer": "1991"
  },
  {
    "id": "qf-144",
    "number": 149,
    "chapter": "chuong-1",
    "prompt": "Chủ trương \"... mở rộng đa dạng hóa, đa phương hóa quan hệ đối ngoại\" được Đảng ta đưa ra vào hội nghị nào sau đây",
    "answer": "Hội nghị lần thứ 3 ban chấp hành trung ương khóa VII (2/1992)"
  },
  {
    "id": "qf-145",
    "number": 150,
    "chapter": "chuong-3",
    "prompt": "Bốn thách thức lớn của nước ta lần đầu tiên được Đảng ta khẳng định tại Hội nghị nào sau đây?",
    "answer": "Hội nghị Đại biểu toàn quốc của Đảng giữa nhiệm kỳ khoá VII (20 - 25/1/1994)"
  },
  {
    "id": "qf-146",
    "number": 4,
    "chapter": "chuong-3",
    "prompt": "âm mưu và hành động \"diễn biến hòa bình\" của các thế lực thù địch.",
    "answer": "(20 - 25/1/1994)"
  },
  {
    "id": "qf-147",
    "number": 153,
    "chapter": "chuong-1",
    "prompt": "Việt Nam thiết lập quan hệ ngoại giao với Hoa Kỳ năm?",
    "answer": "11/7/1995"
  },
  {
    "id": "qf-148",
    "number": 154,
    "chapter": "chuong-3",
    "prompt": "Việt Nam tham dự ASEAN năm nào?",
    "answer": "28/7/1995"
  },
  {
    "id": "qf-149",
    "number": 155,
    "chapter": "chuong-3",
    "prompt": "Đại hội đại biểu toàn quốc lần thứ VIII (6/1996) đã nêu ra mấy bài học chủ yếu?",
    "answer": "6"
  },
  {
    "id": "qf-150",
    "number": 156,
    "chapter": "chuong-1",
    "prompt": "Đại hội lần thứ VIII đã tổng kết mấy bài học quan trọng liên quan trực tiếp đến hệ thống chính trị?",
    "answer": "2"
  },
  {
    "id": "qf-151",
    "number": 157,
    "chapter": "chuong-3",
    "prompt": "Tổng kết 10 năm đổi mới (1986-1996) đại hội 8 (1996) đã nêu ra mấy bài học kinh nghiệm",
    "answer": "6 bài học kinh nghiệm"
  },
  {
    "id": "qf-152",
    "number": 158,
    "chapter": "chuong-3",
    "prompt": "Động lực công nghiệp hóa hiện địa hóa trong quan điểm chỉ đạo của Đảng ở đại hội VIII ( 6/1996) là gì?",
    "answer": "Khoa học và công nghệ"
  },
  {
    "id": "qf-153",
    "number": 159,
    "chapter": "chuong-1",
    "prompt": "Hội nghi Trung ương lần thứ 7 và thứ 8 đã nhận định gì?",
    "answer": "họn Mỹ và tay sai đã hất cẳng Pháp ở miền Nam, công khai chống phá Hiệp định Gioveno."
  },
  {
    "id": "qf-154",
    "number": 160,
    "chapter": "chuong-1",
    "prompt": "Nghị quyết trung ương V khóa 8 7/1998 đã nêu mấy nhiệm vụ cụ thể xây dựng phát triển văn hóa",
    "answer": "10"
  },
  {
    "id": "qf-155",
    "number": 161,
    "chapter": "chuong-1",
    "prompt": "Nghị quyết Trung ương 5 khóa VIII (7/1998) nêu ra mấy quan điểm cơ bản chỉ đạo quá trình phát triển văn hóa trong thời kỳ đẩy mạnh CNH-HĐH đất nước?",
    "answer": "5"
  },
  {
    "id": "qf-156",
    "number": 162,
    "chapter": "chuong-3",
    "prompt": "Tiếp tục phát huy CN mác + tthcm",
    "answer": "ĐH 9 (2001)"
  },
  {
    "id": "qf-157",
    "number": 163,
    "chapter": "chuong-3",
    "prompt": "VN sẵn sàng làm bạn...",
    "answer": "ĐH9 ( 2001)"
  },
  {
    "id": "qf-158",
    "number": 164,
    "chapter": "chuong-1",
    "prompt": "Động lực chủ yếu để phát triển đất nước được Đại hội IX của Đảng xác định là gì?",
    "answer": "Động lực chủ yếu để phát triển đất nước là đại đoàn kết toàn dân trên cơ sở liên minh giữa công nhân với nông dân và trí thức do Đảng lãnh đạo."
  },
  {
    "id": "qf-159",
    "number": 165,
    "chapter": "chuong-1",
    "prompt": "Động lực chủ yếu phát triển đất nước của Đại Hội IX",
    "answer": "Động lực chủ yếu để phát triển đất nước là đại đoàn kết toàn dân"
  },
  {
    "id": "qf-160",
    "number": 166,
    "chapter": "chuong-3",
    "prompt": "Đại hội toàn quốc lần thứ IX của Đảng (4/2001) đã nêu ra mấy bài học kinh nghiệm",
    "answer": "4"
  },
  {
    "id": "qf-161",
    "number": 167,
    "chapter": "chuong-1",
    "prompt": "Đại hội IX đã khẳng định bước phát triển quan trọng trong nhận thức và tư duy lý luận của Đảng ta là gì?",
    "answer": "Đảng và nhân dân ta quyết tâm xây dụng đất nước Việt Nam theo con đường xã hội chủ nghĩa trên nền tảng chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh"
  },
  {
    "id": "qf-162",
    "number": 168,
    "chapter": "chuong-3",
    "prompt": "chọn đảng viên làm kte tư nhân",
    "answer": "ĐH 10 ( 18- 25/4/2006)"
  },
  {
    "id": "qf-163",
    "number": 169,
    "chapter": "chuong-3",
    "prompt": "ĐH X nêu lên",
    "answer": "5 bài học lớn"
  },
  {
    "id": "qf-164",
    "number": 170,
    "chapter": "chuong-1",
    "prompt": "Vai trò của Đảng cộng sản Việt Nam là\" đội tiên phong của giai cấp công nhân, đồng thời là đội tiên phong của nhân dân lao động và của dân tộc Việt Nam; đại biểu trung thành lợi ích của giai cấp công nhân, nhân dân lao động và của dân tộc\" được khẳng định tại đại hội lần thừ mấy của Đảng",
    "answer": "Đại hội X"
  },
  {
    "id": "qf-165",
    "number": 171,
    "chapter": "chuong-3",
    "prompt": "Việt Nam gia nhập WTO năm?",
    "answer": "7/11/2006: lễ kết nạp VN gia nhập _ 11/1/2007: VN trở thành thành viên thứ 150"
  },
  {
    "id": "qf-166",
    "number": 172,
    "chapter": "chuong-3",
    "prompt": "Việt Nam gia nhập WTO năm bao nhiêu",
    "answer": "2007"
  },
  {
    "id": "qf-167",
    "number": 173,
    "chapter": "chuong-1",
    "prompt": "Đảng chủ trương \" Cải cách chính sách tiền lương, bảo hiểm xã hội và trợn cấp ưu đãi người có công giai đoạn 2008 - 2012\" ỏ Hội nghị?",
    "answer": "Hội nghị TW 6 (T1/2008) khóa X"
  },
  {
    "id": "qf-168",
    "number": 174,
    "chapter": "chuong-1",
    "prompt": "Mở rộng địa giới hành chính thủ đô Hà nội là chủ trương của Đảng được đưa ra từ thời điểm nào",
    "answer": "29-5-2008, tại kỳ họp thứ ba, Quốc hội khóa XII đã thông qua Nghị quyết số 15/2008/QH12"
  },
  {
    "id": "qf-169",
    "number": 175,
    "chapter": "chuong-1",
    "prompt": "Địa giới hành chính TP HN",
    "answer": "2008"
  },
  {
    "id": "qf-170",
    "number": 176,
    "chapter": "chuong-1",
    "prompt": "Đến năm 2010, VN hợp tác với bnh nước trên thế giới",
    "answer": "230"
  },
  {
    "id": "qf-171",
    "number": 177,
    "chapter": "chuong-1",
    "prompt": "Năm 2010, Việt Nam có quan hệ đầu tư với bao nhiêu nước và vùng lãnh thổ?",
    "answer": "230"
  },
  {
    "id": "qf-172",
    "number": 178,
    "chapter": "chuong-3",
    "prompt": "VN là bạn, là đối tác tin cây,...",
    "answer": "2011"
  },
  {
    "id": "qf-173",
    "number": 179,
    "chapter": "chuong-1",
    "prompt": "Năm 2012, có bao nhiêu nước công nhận nền kinh tế chính trị của VN?",
    "answer": "36 nước (69/139/140)"
  },
  {
    "id": "qf-174",
    "number": 180,
    "chapter": "chuong-1",
    "prompt": "Việt Nam ký hiệp định đối tác chiến lược lĩnh vực với Hà Lan năm?",
    "answer": "2015"
  },
  {
    "id": "qf-175",
    "number": 181,
    "chapter": "chuong-1",
    "prompt": "Năm 2015 Việt Nam thiết lập quan hệ đối tác chiến lược với ... nước, đối tác toàn diện với ... nước",
    "answer": "15 nước - 10 nước"
  },
  {
    "id": "qf-176",
    "number": 182,
    "chapter": "chuong-1",
    "prompt": "2015, VN có quan hệ đối tác chiến lược vs bn nước",
    "answer": "4 đối tác chiến lược toàn diện, 15 đối tác chiến lược (tính cả bốn đối tác chiến lược toàn diện) và 12 đối tác toàn diện"
  },
  {
    "id": "qf-177",
    "number": 183,
    "chapter": "chuong-3",
    "prompt": "Các chỉ thị 05 của Bộ Chính trị (5-2016), Nghị quyết Trung ương 4 (10-2016), Trung ương 6 (10-2017) đã nêu mấy quan điểm, chủ trương, giải pháp tiếp tục hòan thiện hệ thống chính trị?",
    "answer": "5"
  },
  {
    "id": "qf-178",
    "number": 184,
    "chapter": "chuong-3",
    "prompt": "30/10/2016, Nghị quyết số 64 NQ/TW chỉ rõ bao nhiêu biểu hiện \" tự diễn biến, tự chuyển hóa\"",
    "answer": "27"
  },
  {
    "id": "qf-179",
    "number": 185,
    "chapter": "chuong-3",
    "prompt": "Thực hiện hiệu quả tiến trình hội nhập kinh tế quốc tế, giữ vững ổn định chính trị xã hội trong bối cảnh nước ta tham gia các hiệp định thương mại thế hệ mới là chủ trường của Đảng ta thời điểm nào",
    "answer": "2016"
  },
  {
    "id": "qf-180",
    "number": 186,
    "chapter": "chuong-3",
    "prompt": "Lực lượng đi đầu trong hội nhập kinh tế quốc tế mà Đảng xác định trong thời điểm 2016 là?",
    "answer": "Hội nhập kinh tế quốc tế là sự nghiệp của toàn dân; doanh nhân, doanh nghiệp, đội ngũ trí thức là lực lượng đi đầu"
  },
  {
    "id": "qf-181",
    "number": 187,
    "chapter": "chuong-1",
    "prompt": "Chủ trương tiếp tục hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa được Hội nghị TW 5 khóa 12 (5/2017) xác định là một nhiệm vụ",
    "answer": "chiến lược"
  },
  {
    "id": "qf-182",
    "number": 188,
    "chapter": "chuong-1",
    "prompt": "\" Lịch sử Đảng là một pho lịch sử bằng vàng \"",
    "answer": "Hồ Chí Minh"
  },
  {
    "id": "qf-183",
    "number": 189,
    "chapter": "chuong-1",
    "prompt": "ĐCSVN có bao nhiêu tên?",
    "answer": "3 (sai mịa r, nó phải là 4)"
  },
  {
    "id": "qf-184",
    "number": 190,
    "chapter": "chuong-1",
    "prompt": "Liên bang Đông Dương thuộc Pháp bao gồm",
    "answer": "Bắc Kỳ, Trung Kì, Nam Kì, Ai Lao, Cao Miên"
  },
  {
    "id": "qf-185",
    "number": 191,
    "chapter": "chuong-3",
    "prompt": "3 đột phá chiến lược",
    "answer": "Hoàn thiện thể chế, Đổi mới toàn diện, Nguồn nhân lực, Hạ tầng"
  },
  {
    "id": "qf-186",
    "number": 192,
    "chapter": "chuong-2",
    "prompt": "Kế hoạch Nava",
    "answer": "chuyển bại thành thắng trong vòng 18 thág"
  },
  {
    "id": "qf-187",
    "number": 193,
    "chapter": "chuong-1",
    "prompt": "VN và Hà Lan có mối quan hệ hợp tác lĩnh vực nào?",
    "answer": "biến đổi khí hậu, quản lý nước, nông nghiệp, năng lượng..."
  },
  {
    "id": "qf-188",
    "number": 194,
    "chapter": "chuong-3",
    "prompt": "ND nghị quyết 20",
    "answer": "một số nhiệm vụ, giải pháp triển khai sắp xếp tổ chức bộ máy của các bộ, cơ quan ngang bộ, cơ quan thuộc Chính phủ"
  },
  {
    "id": "qf-189",
    "number": 196,
    "chapter": "chuong-0",
    "prompt": "Nhiệm vụ đầu tiên của môn học LSD?",
    "answer": "Nhiệm vụ trình bày có hệ thống cương lĩnh, đường lối của Đảng ( nhiệm vụ 3)"
  },
  {
    "id": "qf-190",
    "number": 197,
    "chapter": "chuong-1",
    "prompt": "Nguyên tắc tổ chức cơ bản của ĐCS VN là gì",
    "answer": "Tập trung dân chủ"
  },
  {
    "id": "qf-191",
    "number": 198,
    "chapter": "chuong-2",
    "prompt": "Thắng lợi của cuộc kháng chiến chống TD Pháp đã ghi nhận sự phát triển và thành công trong lãnh đạo, chỉ đạo chiến tranh giải phóng dân tộc của đảng lao động VN và để lại bao nhiêu bài học, kinh nghiệm quý báu",
    "answer": "4"
  },
  {
    "id": "qf-192",
    "number": 199,
    "chapter": "chuong-1",
    "prompt": "Nội dung nào sau đây không thuộc nhiệm vụ của khoa học LSD",
    "answer": "Trình bày có hệ thống Cương lĩnh, đường lối của Đảng"
  }
];
