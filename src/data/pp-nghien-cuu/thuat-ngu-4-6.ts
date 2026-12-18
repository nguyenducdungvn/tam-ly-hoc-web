// Thuật ngữ Anh–Việt của Học phần 4, chủ đề 4–6 (các thuật ngữ in đậm kèm tiếng Anh trong bài).
// bai là slug bài trong src/content/pp-nghien-cuu/. Kiểu khai báo cục bộ; src/data/thuat-ngu.ts gộp danh sách này vào bảng thuật ngữ chung.
export interface TermPP {
  vi: string;
  en: string;
  def: string;
  course: 'pp-nghien-cuu';
  bai: string;
}

const b4 = '04-thuc-nghiem';
const b5 = '05-dao-duc-nghien-cuu-voi-con-nguoi';
const b6 = '06-tai-lap-khoa-hoc-mo-va-doc-bai-bao';
const k = 'pp-nghien-cuu' as const;

export const terms: TermPP[] = [
  // Bài 4
  { vi: 'biến độc lập', en: 'independent variable', def: 'Yếu tố nhà nghiên cứu chủ động thay đổi trong thực nghiệm.', course: k, bai: b4 },
  { vi: 'biến phụ thuộc', en: 'dependent variable', def: 'Kết quả được đo để xem có thay đổi theo biến độc lập không.', course: k, bai: b4 },
  { vi: 'biến nhiễu', en: 'confounding variable', def: 'Yếu tố khác thay đổi cùng biến độc lập và cũng có thể ảnh hưởng kết quả, khiến khó biết đâu là nguyên nhân.', course: k, bai: b4 },
  { vi: 'phân nhóm ngẫu nhiên', en: 'random assignment', def: 'Chia người tham gia vào các nhóm bằng bốc thăm, để các đặc điểm có xu hướng chia đều; khác với mẫu ngẫu nhiên (cách lấy người từ tổng thể).', course: k, bai: b4 },
  { vi: 'nhóm thực nghiệm', en: 'experimental group', def: 'Nhóm nhận điều đang được thử trong thực nghiệm.', course: k, bai: b4 },
  { vi: 'nhóm đối chứng', en: 'control group', def: 'Nhóm để so sánh, làm việc giống nhóm thực nghiệm nhất có thể, chỉ trừ thành phần đang được thử.', course: k, bai: b4 },
  { vi: 'giả dược', en: 'placebo', def: 'Thứ trông giống điều trị thật nhưng không có thành phần đang được thử, dùng cho nhóm đối chứng.', course: k, bai: b4 },
  { vi: 'hiệu ứng giả dược', en: 'placebo effect', def: 'Thay đổi có được nhờ niềm tin và bối cảnh điều trị, không nhờ thành phần đang được thử.', course: k, bai: b4 },
  { vi: 'hiệu ứng kỳ vọng của người thực nghiệm', en: 'experimenter expectancy effect', def: 'Điều người làm nghiên cứu mong đợi vô tình ảnh hưởng đến cách đối xử, quan sát, ghi chép và qua đó đến kết quả.', course: k, bai: b4 },
  { vi: 'mù đơn', en: 'single-blind', def: 'Người tham gia không biết mình ở nhóm thực nghiệm hay nhóm đối chứng.', course: k, bai: b4 },
  { vi: 'mù đôi', en: 'double-blind', def: 'Cả người tham gia và người trực tiếp làm việc, đo đạc với họ đều không biết ai ở nhóm nào cho đến khi xong.', course: k, bai: b4 },
  { vi: 'hiệu ứng Hawthorne', en: 'Hawthorne effect', def: 'Ý cho rằng người ta làm tốt hơn vì biết mình đang được nghiên cứu; ví dụ kinh điển ở nhà máy Hawthorne không được dữ liệu gốc ủng hộ rõ.', course: k, bai: b4 },
  { vi: 'thử nghiệm ngẫu nhiên có đối chứng', en: 'randomized controlled trial', def: 'Thực nghiệm có phân nhóm ngẫu nhiên và nhóm đối chứng, lý tưởng là có làm mù; thường dùng trong y học.', course: k, bai: b4 },
  { vi: 'bán thực nghiệm', en: 'quasi-experiment', def: 'Thiết kế có thay đổi chủ động nhưng không phân nhóm ngẫu nhiên, ví dụ so hai lớp học có sẵn.', course: k, bai: b4 },
  { vi: 'hiệu lực nội', en: 'internal validity', def: 'Mức có thể tin rằng, trong chính nghiên cứu, biến độc lập gây ra thay đổi ở biến phụ thuộc.', course: k, bai: b4 },
  { vi: 'hiệu lực ngoại', en: 'external validity', def: 'Mức kết quả còn đúng với người khác, nơi khác, hoàn cảnh khác.', course: k, bai: b4 },

  // Bài 5
  { vi: 'đạo đức nghiên cứu', en: 'research ethics', def: 'Nguyên tắc và quy định bảo vệ quyền, sức khỏe, phẩm giá của người tham gia nghiên cứu.', course: k, bai: b5 },
  { vi: 'sự vâng lời', en: 'obedience', def: 'Làm theo mệnh lệnh của người có quyền; chủ đề thí nghiệm của Milgram (1963).', course: k, bai: b5 },
  { vi: 'thí nghiệm nhà tù Stanford', en: 'Stanford Prison Experiment', def: 'Thí nghiệm đóng vai cai ngục và tù nhân ở Đại học Stanford; phân tích tư liệu lưu trữ cho thấy không thể dùng nó làm bằng chứng con người tự trở nên tàn ác.', course: k, bai: b5 },
  { vi: 'Báo cáo Belmont', en: 'Belmont Report', def: 'Văn bản năm 1979 của Mỹ nêu ba nguyên tắc đạo đức nghiên cứu: tôn trọng con người, hành thiện, công bằng.', course: k, bai: b5 },
  { vi: 'tôn trọng con người', en: 'respect for persons', def: 'Nguyên tắc Belmont: mỗi người tự quyết định có tham gia hay không; người ít khả năng tự bảo vệ được bảo vệ thêm.', course: k, bai: b5 },
  { vi: 'hành thiện', en: 'beneficence', def: 'Nguyên tắc Belmont: không gây hại, làm lợi nhiều nhất và hại ít nhất có thể.', course: k, bai: b5 },
  { vi: 'công bằng', en: 'justice', def: 'Nguyên tắc Belmont: gánh nặng và lợi ích của nghiên cứu được chia công bằng, không dồn rủi ro lên nhóm yếu thế.', course: k, bai: b5 },
  { vi: 'đồng ý tham gia có hiểu biết', en: 'informed consent', def: 'Đồng ý tự nguyện sau khi được nói rõ và hiểu mục đích, việc phải làm, rủi ro, quyền từ chối và rút lui.', course: k, bai: b5 },
  { vi: 'cân nhắc rủi ro và lợi ích', en: 'risk–benefit assessment', def: 'Đặt rủi ro cho người tham gia bên cạnh lợi ích mong đợi để quyết định nghiên cứu có nên làm và làm thế nào.', course: k, bai: b5 },
  { vi: 'Tuyên bố Helsinki', en: 'Declaration of Helsinki', def: 'Nguyên tắc đạo đức nghiên cứu y học trên người của Hiệp hội Y khoa Thế giới, thông qua năm 1964, sửa đổi gần nhất công bố 2024.', course: k, bai: b5 },
  { vi: 'nhóm dễ bị tổn thương', en: 'vulnerable groups', def: 'Những người khó tự bảo vệ quyền lợi khi tham gia nghiên cứu, cần được bảo vệ thêm.', course: k, bai: b5 },
  { vi: 'quyền rút lui', en: 'right to withdraw', def: 'Quyền của người tham gia được dừng tham gia bất cứ lúc nào.', course: k, bai: b5 },
  { vi: 'bảo mật', en: 'confidentiality', def: 'Người làm nghiên cứu biết thông tin của người tham gia nhưng cam kết không tiết lộ.', course: k, bai: b5 },
  { vi: 'lừa dối trong nghiên cứu', en: 'deception in research', def: 'Không nói thật với người tham gia về mục đích hay một phần quy trình; theo APA chỉ được dùng khi thật cần và phải giải thích sau.', course: k, bai: b5 },
  { vi: 'giải thích sau nghiên cứu', en: 'debriefing', def: 'Bước nói lại cho người tham gia mục đích thật, sửa hiểu lầm, xử lý nếu họ bị ảnh hưởng.', course: k, bai: b5 },
  { vi: 'hội đồng đạo đức', en: 'ethics committee', def: 'Hội đồng xem xét các khía cạnh đạo đức của một nghiên cứu trước và trong khi làm.', course: k, bai: b5 },
  { vi: 'nghiên cứu y sinh học', en: 'biomedical research', def: 'Nghiên cứu về sức khỏe, bệnh tật, cơ thể con người; ở Việt Nam có Hội đồng đạo đức theo Thông tư 43/2024/TT-BYT.', course: k, bai: b5 },
  { vi: 'ẩn danh', en: 'anonymity', def: 'Không ai, kể cả người làm khảo sát, biết câu trả lời nào là của ai.', course: k, bai: b5 },

  // Bài 6
  { vi: 'tái lặp trực tiếp', en: 'direct replication', def: 'Làm lại một nghiên cứu càng giống bản gốc càng tốt để xem kết quả có xuất hiện lại không.', course: k, bai: b6 },
  { vi: 'tái lặp về khái niệm', en: 'conceptual replication', def: 'Kiểm tra cùng một ý tưởng bằng cách làm khác (mẫu, cách đo khác).', course: k, bai: b6 },
  { vi: 'khủng hoảng tái lặp', en: 'replication crisis', def: 'Giai đoạn nhiều kết quả tâm lý học không xuất hiện lại khi được làm lại, dẫn đến các cải cách khoa học mở.', course: k, bai: b6 },
  { vi: 'khu vườn nhiều lối rẽ', en: 'garden of forking paths', def: 'Hình ảnh cho rất nhiều lựa chọn khi phân tích; chọn sau khi xem dữ liệu dễ dẫn đến kết quả dương tính giả.', course: k, bai: b6 },
  { vi: 'dương tính giả', en: 'false positive', def: 'Nghiên cứu báo có hiệu ứng trong khi thực ra không có.', course: k, bai: b6 },
  { vi: 'săn kết quả có ý nghĩa', en: 'p-hacking', def: 'Thử nhiều cách thu thập, phân tích cho đến khi kết quả vượt ngưỡng "có ý nghĩa thống kê" rồi chỉ báo cáo cách đó.', course: k, bai: b6 },
  { vi: 'cỡ mẫu', en: 'sample size', def: 'Số người (hoặc đơn vị) tham gia một nghiên cứu.', course: k, bai: b6 },
  { vi: 'lực thống kê', en: 'statistical power', def: 'Khả năng một nghiên cứu phát hiện được một hiệu ứng có thật; thấp khi mẫu nhỏ.', course: k, bai: b6 },
  { vi: 'độ lớn hiệu ứng', en: 'effect size', def: 'Mức khác biệt hay mức liên hệ lớn cỡ nào, không chỉ là có hay không.', course: k, bai: b6 },
  { vi: 'thiên lệch xuất bản', en: 'publication bias', def: 'Nghiên cứu có kết quả "có ý nghĩa" dễ được đăng hơn nghiên cứu không tìm ra gì, làm bức tranh chung lạc quan hơn thực tế.', course: k, bai: b6 },
  { vi: 'khoa học mở', en: 'open science', def: 'Phong trào làm nghiên cứu minh bạch ở mọi bước: tiền đăng ký, chia sẻ dữ liệu, báo cáo cả kết quả không có gì.', course: k, bai: b6 },
  { vi: 'tiền đăng ký', en: 'preregistration', def: 'Viết và lưu câu hỏi, giả thuyết, kế hoạch phân tích trước khi thấy kết quả.', course: k, bai: b6 },
  { vi: 'báo cáo đăng ký trước', en: 'registered report', def: 'Hình thức tạp chí xem xét và chấp nhận kế hoạch nghiên cứu trước khi có kết quả.', course: k, bai: b6 },
  { vi: 'tóm tắt', en: 'abstract', def: 'Đoạn ngắn đầu bài báo khoa học nêu câu hỏi, cách làm, kết quả chính.', course: k, bai: b6 },
  { vi: 'thông cáo báo chí', en: 'press release', def: 'Bản tin do trường, viện hay công ty soạn để giới thiệu một nghiên cứu với báo chí.', course: k, bai: b6 },
];
