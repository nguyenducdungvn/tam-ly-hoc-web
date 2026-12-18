// Thuật ngữ Anh–Việt của Học phần 2, chủ đề 4–6 (các thuật ngữ in đậm kèm tiếng Anh trong bài).
// bai là slug bài trong src/content/phat-trien/. Kiểu khai báo cục bộ; src/data/thuat-ngu.ts gộp danh sách này vào bảng thuật ngữ chung.
export interface Term {
  vi: string;
  en: string;
  def: string;
  course: 'phat-trien';
  bai: string;
}

const b4 = '04-tuoi-vi-thanh-nien';
const b5 = '05-tuoi-truong-thanh';
const b6 = '06-tuoi-gia-va-cuoi-doi';
const k = 'phat-trien' as const;

export const terms: Term[] = [
  // Bài 4
  { vi: 'vị thành niên', en: 'adolescence', def: 'Theo WHO là người từ 10 đến 19 tuổi; là quy ước, khác mốc "trẻ em" (dưới 16 tuổi) của luật Việt Nam.', course: k, bai: b4 },
  { vi: 'dậy thì', en: 'puberty', def: 'Quá trình thay đổi cơ thể để trưởng thành về sinh dục; bắt đầu sớm muộn khác nhau ở từng người.', course: k, bai: b4 },
  { vi: 'giai đoạn nhạy cảm', en: 'sensitive period', def: 'Quãng thời gian một hệ thống phát triển đặc biệt nhạy với một loại trải nghiệm; tuổi vị thành niên được bàn như giai đoạn nhạy với bối cảnh xã hội.', course: k, bai: b4 },
  { vi: 'ảnh hưởng của bạn đồng trang lứa', en: 'peer influence', def: 'Tác động của bạn bè cùng lứa lên suy nghĩ và hành vi; có thể theo chiều tốt hoặc xấu.', course: k, bai: b4 },
  { vi: 'bản sắc', en: 'identity', def: 'Cảm nhận tương đối thống nhất về "mình là ai, coi trọng điều gì, muốn đi về đâu".', course: k, bai: b4 },
  { vi: 'bản sắc và mơ hồ vai trò', en: 'identity vs. role confusion', def: 'Căng thẳng tâm lý xã hội nổi bật của tuổi vị thành niên trong mô hình Erikson.', course: k, bai: b4 },
  { vi: 'trạng thái bản sắc', en: 'identity status', def: 'Cách Marcia mô tả bản sắc theo hai chiều khám phá và cam kết, cho ra bốn trạng thái.', course: k, bai: b4 },
  { vi: 'khám phá', en: 'exploration', def: 'Trong mô hình Marcia: việc thực sự tìm hiểu, cân nhắc các lựa chọn về nghề nghiệp, niềm tin, giá trị.', course: k, bai: b4 },
  { vi: 'cam kết', en: 'commitment', def: 'Trong mô hình Marcia: việc gắn bó với một lựa chọn cụ thể.', course: k, bai: b4 },
  { vi: 'trì hoãn', en: 'moratorium', def: 'Trạng thái bản sắc đang khám phá tích cực nhưng chưa cam kết.', course: k, bai: b4 },
  { vi: 'đạt bản sắc', en: 'identity achievement', def: 'Trạng thái bản sắc đã khám phá rồi mới cam kết.', course: k, bai: b4 },
  { vi: 'bản sắc khuếch tán', en: 'identity diffusion', def: 'Trạng thái bản sắc chưa khám phá và cũng chưa cam kết.', course: k, bai: b4 },
  { vi: 'tiếp nhận sẵn', en: 'foreclosure', def: 'Trạng thái bản sắc đã cam kết nhưng không qua khám phá, thường nhận lựa chọn từ người khác; không tự động là xấu.', course: k, bai: b4 },
  { vi: 'thuyết tự quyết', en: 'self-determination theory', def: 'Lý thuyết của Ryan và Deci: con người có ba nhu cầu tâm lý cơ bản là tự chủ, năng lực và gắn kết.', course: k, bai: b4 },
  { vi: 'tự chủ', en: 'autonomy', def: 'Cảm thấy hành động của mình xuất phát từ chính mình; không đồng nghĩa với tách rời hay "không cần ai".', course: k, bai: b4 },
  { vi: 'năng lực', en: 'competence', def: 'Trong thuyết tự quyết: cảm thấy mình làm được việc.', course: k, bai: b4 },
  { vi: 'gắn kết', en: 'relatedness', def: 'Trong thuyết tự quyết: cảm thấy được kết nối, được quan tâm.', course: k, bai: b4 },
  { vi: 'hỗ trợ tự chủ', en: 'autonomy support', def: 'Cách người lớn tạo điều kiện để người trẻ tự quyết trong giới hạn: giải thích lý do, lắng nghe, cho lựa chọn thật.', course: k, bai: b4 },
  { vi: 'sức khỏe tinh thần', en: 'well-being', def: 'Trạng thái cảm thấy ổn, hài lòng và vận hành tốt trong cuộc sống.', course: k, bai: b4 },

  // Bài 5
  { vi: 'trưởng thành mới nổi', en: 'emerging adulthood', def: 'Khái niệm của Arnett cho quãng cuối tuổi teen đến khoảng hai mươi mấy ở các xã hội công nghiệp; còn tranh luận về tính phổ quát.', course: k, bai: b5 },
  { vi: 'gần gũi và cô lập', en: 'intimacy vs. isolation', def: 'Căng thẳng tâm lý xã hội của tuổi trẻ trong mô hình Erikson: xây quan hệ thân thiết mà không đánh mất mình.', course: k, bai: b5 },
  { vi: 'gắn bó trong tình yêu người lớn', en: 'adult romantic attachment', def: 'Ý tưởng của Hazan và Shaver: tình yêu lãng mạn ở người lớn có thể hiểu như một quá trình gắn bó; còn được bàn luận.', course: k, bai: b5 },
  { vi: 'phân tích tổng hợp', en: 'meta-analysis', def: 'Nghiên cứu gộp kết quả của nhiều nghiên cứu khác để có bức tranh chung.', course: k, bai: b5 },
  { vi: 'nét nhân cách', en: 'personality traits', def: 'Những khuynh hướng suy nghĩ, cảm xúc, hành vi tương đối bền của một người.', course: k, bai: b5 },
  { vi: 'thay đổi ở mức trung bình', en: 'mean-level change', def: 'Thay đổi của điểm trung bình cả nhóm theo thời gian; không có nghĩa ai cũng thay đổi giống nhau.', course: k, bai: b5 },
  { vi: 'trí tuệ linh hoạt', en: 'fluid intelligence', def: 'Khả năng suy luận, giải quyết vấn đề mới, ít dựa vào kiến thức đã học.', course: k, bai: b5 },
  { vi: 'trí tuệ kết tinh', en: 'crystallized intelligence', def: 'Vốn hiểu biết, từ ngữ, kỹ năng và kinh nghiệm tích lũy qua học tập và đời sống.', course: k, bai: b5 },
  { vi: 'sáng tạo và trì trệ', en: 'generativity vs. stagnation', def: 'Căng thẳng tâm lý xã hội của tuổi trung niên trong mô hình Erikson; "sáng tạo" là chăm lo cho thế hệ sau.', course: k, bai: b5 },
  { vi: 'thế hệ kẹp giữa', en: 'sandwich generation', def: 'Người trung niên cùng lúc chăm lo cho con và cho cha mẹ đã cao tuổi.', course: k, bai: b5 },

  // Bài 6
  { vi: 'người cao tuổi', en: 'older person', def: 'Theo Luật Người cao tuổi 2009 của Việt Nam: công dân từ đủ 60 tuổi trở lên.', course: k, bai: b6 },
  { vi: 'lão hóa nhận thức bình thường', en: 'normal cognitive aging', def: 'Những thay đổi nhận thức theo tuổi không do bệnh; một số chức năng giảm, một số được giữ khá tốt.', course: k, bai: b6 },
  { vi: 'tốc độ xử lý', en: 'processing speed', def: 'Mức nhanh chậm khi tiếp nhận và phản ứng với thông tin.', course: k, bai: b6 },
  { vi: 'trí nhớ làm việc', en: 'working memory', def: 'Khả năng giữ và xử lý vài thông tin cùng lúc trong đầu.', course: k, bai: b6 },
  { vi: 'trí nhớ sự kiện', en: 'episodic memory', def: 'Trí nhớ về những việc cụ thể đã xảy ra, lúc nào, ở đâu.', course: k, bai: b6 },
  { vi: 'trí nhớ ngữ nghĩa', en: 'semantic memory', def: 'Vốn hiểu biết chung, từ ngữ, ý nghĩa của sự vật.', course: k, bai: b6 },
  { vi: 'sa sút trí tuệ', en: 'dementia', def: 'Hội chứng suy giảm nhận thức; theo WHO phổ biến hơn sau 65 tuổi nhưng không phải hệ quả tất yếu của lão hóa.', course: k, bai: b6 },
  { vi: 'thuyết chọn lọc cảm xúc – xã hội', en: 'socioemotional selectivity theory', def: 'Khi thấy thời gian phía trước có hạn, người ta ưu tiên mục tiêu và quan hệ giàu ý nghĩa cảm xúc.', course: k, bai: b6 },
  { vi: 'hiệu ứng tích cực', en: 'positivity effect', def: 'Xu hướng người cao tuổi chú ý và ghi nhớ thông tin tích cực nhiều hơn so với người trẻ.', course: k, bai: b6 },
  { vi: 'chọn lọc – tối ưu – bù trừ (SOC)', en: 'selective optimization with compensation', def: 'Mô hình của Baltes và Baltes về cách thích nghi với mất mát: chọn việc quan trọng, luyện để làm tốt, tìm cách bù khả năng đã giảm.', course: k, bai: b6 },
  { vi: 'chọn lọc', en: 'selection', def: 'Trong mô hình SOC: tập trung vào mục tiêu quan trọng nhất, bỏ bớt việc ít quan trọng.', course: k, bai: b6 },
  { vi: 'tối ưu', en: 'optimization', def: 'Trong mô hình SOC: đầu tư thời gian, công sức để làm tốt việc đã chọn.', course: k, bai: b6 },
  { vi: 'bù trừ', en: 'compensation', def: 'Trong mô hình SOC: dùng cách khác, công cụ khác để bù cho khả năng đã giảm.', course: k, bai: b6 },
  { vi: 'định kiến theo tuổi', en: 'ageism', def: 'Khuôn mẫu, định kiến và phân biệt đối xử với người khác hoặc chính mình dựa trên tuổi (WHO).', course: k, bai: b6 },
  { vi: 'toàn vẹn và tuyệt vọng', en: 'integrity vs. despair', def: 'Căng thẳng tâm lý xã hội cuối đời trong mô hình Erikson: thấy cuộc đời có ý nghĩa và chấp nhận được, hay chủ yếu tiếc nuối.', course: k, bai: b6 },
  { vi: 'nhìn lại cuộc đời', en: 'life review', def: 'Quá trình người cao tuổi nhìn lại cuộc đời mình; Butler (1963) coi là tự nhiên và có thể có ích.', course: k, bai: b6 },
  { vi: 'hồi tưởng', en: 'reminiscence', def: 'Nhớ lại và kể lại chuyện đã qua; có nhiều chức năng, không phải lúc nào cũng dễ chịu.', course: k, bai: b6 },
  { vi: 'mô hình hai quá trình', en: 'dual process model', def: 'Mô hình của Stroebe và Schut: người mất người thân dao động giữa hướng về mất mát và hướng về khôi phục.', course: k, bai: b6 },
  { vi: 'hướng về mất mát', en: 'loss orientation', def: 'Trong mô hình hai quá trình: nhớ thương, khóc, nghĩ về người đã mất.', course: k, bai: b6 },
  { vi: 'hướng về khôi phục', en: 'restoration orientation', def: 'Trong mô hình hai quá trình: lo việc mới phát sinh, xây lại nếp sống, tạm nghỉ khỏi nỗi buồn.', course: k, bai: b6 },
  { vi: 'khả năng phục hồi', en: 'resilience', def: 'Khả năng giữ được hoạt động tương đối ổn định hoặc lấy lại cân bằng sau biến cố, mất mát.', course: k, bai: b6 },
];
