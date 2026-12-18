// Thuật ngữ Anh–Việt của Học phần 6 (Tư duy phản biện và đạo đức trong tâm lý học), chủ đề 4–6.
// Định dạng như src/data/thong-ke/thuat-ngu-4-6.ts nhưng course = 'tu-duy-dao-duc'.
// Kiểu khai báo cục bộ, tương thích với Term trong src/data/thuat-ngu.ts.
// Mỗi thuật ngữ xuất hiện in đậm kèm tiếng Anh trong bài tương ứng (slug trong src/content/tu-duy-dao-duc/).
// Dùng lại đúng tên Việt và tên Anh đã có ở Học phần 4 cho: công bằng (justice), bảo mật (confidentiality)
// (để trang /thuat-ngu/ gộp thành một mục). "Năng lực" (competence) đã dùng ở Học phần 2 với nghĩa khác (thuyết tự quyết),
// nên ở đây dùng thuật ngữ riêng "phạm vi năng lực" (boundaries of competence).
export interface TermTD {
  vi: string;
  en: string;
  def: string;
  course: 'tu-duy-dao-duc';
  bai: string;
}

const b4 = '04-tin-sai-lech-va-mang-xa-hoi';
const b5 = '05-dao-duc-nghe-tam-ly';
const b6 = '06-dao-duc-khi-dung-tam-ly-hoc-trong-doi-song';
const k = 'tu-duy-dao-duc' as const;

export const terms: TermTD[] = [
  // Bài 4
  { vi: 'tin sai lệch', en: 'misinformation', def: 'Thông tin không đúng hoặc gây hiểu lầm, dù người truyền đi có biết hay không.', course: k, bai: b4 },
  { vi: 'tin sai có chủ đích', en: 'disinformation', def: 'Thông tin sai được tạo ra hoặc lan truyền một cách cố ý, để lừa, kiếm tiền hay gây ảnh hưởng.', course: k, bai: b4 },
  { vi: 'ảo tưởng sự thật', en: 'illusory truth effect', def: 'Hiện tượng một câu được lặp lại nhiều lần dễ được đánh giá là đúng hơn, dù không có thêm bằng chứng.', course: k, bai: b4 },
  { vi: 'ảnh hưởng kéo dài của tin sai', en: 'continued influence effect', def: 'Tin sai vẫn tiếp tục ảnh hưởng đến cách người ta suy nghĩ và lý giải sự việc sau khi đã được đính chính.', course: k, bai: b4 },
  { vi: 'tiêm chủng tâm lý', en: 'psychological inoculation', def: 'Cách báo trước cho người ta về các thủ thuật thao túng thường gặp để họ nhận ra thủ thuật tốt hơn khi gặp tin sai.', course: k, bai: b4 },
  { vi: 'nhắc chú ý độ chính xác', en: 'accuracy prompt', def: 'Lời nhắc khiến người ta nghĩ về việc một tin có chính xác không; làm giảm việc chia sẻ tin sai.', course: k, bai: b4 },
  { vi: 'đọc dọc', en: 'vertical reading', def: 'Đánh giá một trang web bằng cách đọc kỹ chính trang đó từ trên xuống.', course: k, bai: b4 },
  { vi: 'đọc ngang', en: 'lateral reading', def: 'Rời trang đang đọc, mở thêm nguồn khác để xem nơi khác nói gì về người hay tổ chức đứng sau trang, trước khi tin nội dung.', course: k, bai: b4 },
  { vi: 'video giả mạo bằng AI', en: 'deepfake', def: 'Video (hoặc ảnh, âm thanh) do trí tuệ nhân tạo tạo ra, cho thấy một người nói hay làm điều họ chưa từng nói, chưa từng làm.', course: k, bai: b4 },

  // Bài 5
  { vi: 'đạo đức nghề nghiệp', en: 'professional ethics', def: 'Những nguyên tắc mà người làm một nghề tự ràng buộc mình khi làm việc với người khác.', course: k, bai: b5 },
  { vi: 'làm lợi và tránh hại', en: 'beneficence and nonmaleficence', def: 'Nguyên tắc chung A của APA: cố gắng mang lại điều tốt và cẩn thận để không gây hại cho người mình làm việc cùng.', course: k, bai: b5 },
  { vi: 'trung thực và trách nhiệm', en: 'fidelity and responsibility', def: 'Nguyên tắc chung B của APA: giữ lời hứa, xây dựng quan hệ tin cậy, hiểu rõ trách nhiệm nghề nghiệp và hợp tác khi cần.', course: k, bai: b5 },
  { vi: 'chính trực', en: 'integrity', def: 'Nguyên tắc chung C của APA: chính xác, trung thực, thẳng thắn; không lừa dối, không hứa quá điều mình làm được.', course: k, bai: b5 },
  { vi: 'công bằng', en: 'justice', def: 'Nguyên tắc chung D của APA: mọi người đều được hưởng lợi từ tâm lý học và được đối xử với chất lượng như nhau; không để định kiến dẫn đến cách làm thiếu công bằng.', course: k, bai: b5 },
  { vi: 'tôn trọng quyền và phẩm giá con người', en: "respect for people's rights and dignity", def: 'Nguyên tắc chung E của APA: tôn trọng giá trị, quyền riêng tư, quyền giữ bí mật và quyền tự quyết của mỗi người; cẩn thận hơn với người khó tự bảo vệ.', course: k, bai: b5 },
  { vi: 'bảo mật', en: 'confidentiality', def: 'Người làm nghề biết thông tin riêng của người mình giúp nhưng cam kết không tiết lộ; có giới hạn, được nói rõ từ đầu.', course: k, bai: b5 },
  { vi: 'phạm vi năng lực', en: 'boundaries of competence', def: 'Giới hạn những việc người làm nghề đã được đào tạo, giám sát và có kinh nghiệm để làm; người làm nghề chỉ làm việc trong giới hạn này.', course: k, bai: b5 },
  { vi: 'chuyển gửi', en: 'referral', def: 'Giới thiệu một người đến chuyên gia phù hợp khi vấn đề vượt ngoài phạm vi năng lực của mình.', course: k, bai: b5 },
  { vi: 'quan hệ kép', en: 'multiple relationships', def: 'Khi người làm nghề vừa có vai trò chuyên môn vừa có vai trò khác (người nhà, bạn bè, đối tác) với cùng một người hay người thân của họ.', course: k, bai: b5 },

  // Bài 6
  { vi: 'thuyết phục', en: 'persuasion', def: 'Cố gắng thay đổi suy nghĩ hay hành động của người khác bằng lý lẽ, bằng chứng và thông tin thật, trong khi người kia vẫn tự quyết.', course: k, bai: b6 },
  { vi: 'thao túng', en: 'manipulation', def: 'Tác động lên quyết định của người khác bằng cách lợi dụng điểm yếu trong cách suy nghĩ, che giấu thông tin hay tạo áp lực giả, thường có lợi cho người tác động.', course: k, bai: b6 },
  { vi: 'cú hích', en: 'nudge', def: 'Sắp xếp cách các lựa chọn hiện ra để người ta dễ chọn điều tốt cho họ mà vẫn tự do chọn khác (Thaler và Sunstein).', course: k, bai: b6 },
  { vi: 'kiến trúc lựa chọn', en: 'choice architecture', def: 'Cách các lựa chọn được bày ra trước mắt người quyết định; không có cách bày nào hoàn toàn trung lập.', course: k, bai: b6 },
  { vi: 'mẫu thiết kế lừa', en: 'dark patterns', def: 'Cách thiết kế giao diện đẩy người dùng đến quyết định họ có thể không chọn nếu biết rõ, như đồng hồ đếm ngược giả, "chỉ còn 1 sản phẩm".', course: k, bai: b6 },
];
