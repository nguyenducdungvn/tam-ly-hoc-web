// Thuật ngữ Anh–Việt của Học phần 6 (Tư duy phản biện và đạo đức trong tâm lý học), chủ đề 1–3.
// Định dạng như src/data/thong-ke/thuat-ngu-1-3.ts nhưng course = 'tu-duy-dao-duc'.
// Kiểu khai báo cục bộ, tương thích với Term trong src/data/thuat-ngu.ts.
// Mỗi thuật ngữ xuất hiện in đậm kèm tiếng Anh trong bài tương ứng (slug trong src/content/tu-duy-dao-duc/).
// Dùng lại đúng tên Việt và tên Anh đã có ở Học phần 4 cho: thiên lệch xác nhận, bằng chứng giai thoại, khả năng bị bác bỏ
// (để trang /thuat-ngu/ gộp thành một mục).
export interface TermTD {
  vi: string;
  en: string;
  def: string;
  course: 'tu-duy-dao-duc';
  bai: string;
}

const b1 = '01-tu-duy-phan-bien-la-gi';
const b2 = '02-lap-luan-va-nguy-bien';
const b3 = '03-khoa-hoc-va-gia-khoa-hoc';
const k = 'tu-duy-dao-duc' as const;

export const terms: TermTD[] = [
  // Bài 1
  { vi: 'tư duy phản biện', en: 'critical thinking', def: 'Theo định nghĩa làm việc của học phần: thói quen đánh giá lý lẽ và bằng chứng trước khi tin hay làm theo một điều; gồm cả kỹ năng lẫn khuynh hướng sẵn sàng đổi ý.', course: k, bai: b1 },
  { vi: 'Hệ 1', en: 'System 1', def: 'Cách Kahneman gọi kiểu suy nghĩ nhanh, tự động, ít tốn sức. Là cách nói mô tả, không phải một vùng não.', course: k, bai: b1 },
  { vi: 'Hệ 2', en: 'System 2', def: 'Cách Kahneman gọi kiểu suy nghĩ chậm, cần chú ý và gắng sức, dùng khi tính toán, so sánh, kiểm tra lại. Là cách nói mô tả, không phải một vùng não.', course: k, bai: b1 },
  { vi: 'lối tắt phán đoán', en: 'heuristic', def: 'Quy tắc ngầm, đơn giản giúp phán đoán nhanh mà không cần tính toán đầy đủ (ví dụ dựa vào việc dễ nhớ đến, bị con số đầu tiên neo lại); thường có ích nhưng có thể gây sai lệch có hệ thống.', course: k, bai: b1 },
  { vi: 'suy luận có động cơ', en: 'motivated reasoning', def: 'Khi mong muốn đi đến một kết luận ảnh hưởng đến cách ta tìm kiếm, nhớ lại và đánh giá bằng chứng.', course: k, bai: b1 },
  { vi: 'thiên lệch xác nhận', en: 'confirmation bias', def: 'Xu hướng tìm kiếm và diễn giải thông tin theo cách nghiêng về điều mình đã tin sẵn.', course: k, bai: b1 },
  { vi: 'điểm mù thiên lệch', en: 'bias blind spot', def: 'Xu hướng thấy người khác chịu ảnh hưởng của thiên lệch nhiều hơn chính mình.', course: k, bai: b1 },
  { vi: 'khiêm tốn trí tuệ', en: 'intellectual humility', def: 'Nhận ra rằng những gì mình đang tin có thể sai và sẵn lòng xem xét lại khi có bằng chứng; không đồng nghĩa với không có chính kiến hay tự ti.', course: k, bai: b1 },

  // Bài 2
  { vi: 'lập luận', en: 'argument', def: 'Trong logic: một tập hợp câu, trong đó một số câu (tiền đề) được đưa ra làm lý do để tin một câu khác (kết luận).', course: k, bai: b2 },
  { vi: 'tiền đề', en: 'premise', def: 'Câu được đưa ra làm lý do ủng hộ kết luận trong một lập luận.', course: k, bai: b2 },
  { vi: 'kết luận', en: 'conclusion', def: 'Câu mà các tiền đề của lập luận nhằm ủng hộ.', course: k, bai: b2 },
  { vi: 'giả định ngầm', en: 'unstated assumption', def: 'Tiền đề không được nói ra nhưng lập luận cần đến; nói nó ra thành lời giúp thấy chỗ cần bàn.', course: k, bai: b2 },
  { vi: 'suy diễn', en: 'deductive reasoning', def: 'Kiểu lập luận trong đó, nếu các tiền đề đúng, kết luận không thể sai.', course: k, bai: b2 },
  { vi: 'lập luận chặt', en: 'valid argument', def: 'Lập luận suy diễn có cấu trúc bảo đảm rằng tiền đề đúng thì kết luận đúng; chưa nói gì về việc tiền đề có đúng không.', course: k, bai: b2 },
  { vi: 'lập luận đáng tin', en: 'sound argument', def: 'Lập luận vừa chặt vừa có các tiền đề đúng, nên kết luận đúng.', course: k, bai: b2 },
  { vi: 'quy nạp', en: 'inductive reasoning', def: 'Kiểu lập luận đi từ các trường hợp đã thấy đến kết luận chung hay dự đoán; chỉ làm kết luận có khả năng hơn, được đánh giá là mạnh hay yếu.', course: k, bai: b2 },
  { vi: 'ngụy biện', en: 'fallacy', def: 'Kiểu lập luận có lỗi nhưng thường nghe thuyết phục. Lập luận có ngụy biện chưa đủ để tin, nhưng kết luận của nó không vì thế mà chắc chắn sai.', course: k, bai: b2 },
  { vi: 'công kích cá nhân', en: 'ad hominem', def: 'Ngụy biện bác bỏ ý kiến bằng cách tấn công người nói (tuổi, học vấn, quá khứ, tính cách) thay vì bàn về ý kiến.', course: k, bai: b2 },
  { vi: 'người rơm', en: 'straw man', def: 'Ngụy biện bóp méo ý của người kia thành phiên bản cực đoan hay ngớ ngẩn hơn rồi bác bỏ phiên bản ấy.', course: k, bai: b2 },
  { vi: 'dựa dẫm thẩm quyền', en: 'appeal to authority', def: 'Ngụy biện coi một điều là đúng chỉ vì người có danh tiếng nói vậy, nhất là khi họ nói ngoài chuyên môn hoặc đi ngược giới chuyên môn.', course: k, bai: b2 },
  { vi: 'dựa vào số đông', en: 'appeal to popularity', def: 'Ngụy biện coi một điều là đúng hay tốt vì nhiều người tin hay làm như vậy.', course: k, bai: b2 },
  { vi: 'khái quát vội', en: 'hasty generalization', def: 'Ngụy biện rút kết luận chung từ quá ít trường hợp hoặc từ trường hợp không đại diện.', course: k, bai: b2 },
  { vi: 'sau đó nên do đó', en: 'post hoc ergo propter hoc', def: 'Ngụy biện kết luận A gây ra B chỉ vì B xảy ra sau A. Tên dịch từ câu La-tinh "sau điều này, vậy do điều này".', course: k, bai: b2 },
  { vi: 'lựa chọn sai', en: 'false dilemma', def: 'Ngụy biện trình bày như thể chỉ có hai phương án trong khi còn những phương án khác.', course: k, bai: b2 },
  { vi: 'dốc trượt', en: 'slippery slope', def: 'Ngụy biện cho rằng một bước nhỏ chắc chắn kéo theo chuỗi hậu quả ngày càng tệ mà không nêu lý do cho từng bước.', course: k, bai: b2 },
  { vi: 'bằng chứng giai thoại', en: 'anecdotal evidence', def: 'Chuyện kể từ kinh nghiệm của một vài người; sống động, dễ nhớ nhưng không có so sánh.', course: k, bai: b2 },
  { vi: 'gánh nặng chứng minh', en: 'burden of proof', def: 'Trách nhiệm đưa ra bằng chứng thuộc về người đưa ra khẳng định; chưa ai chứng minh được điều gì sai không làm nó thành đúng.', course: k, bai: b2 },
  { vi: 'nguyên tắc thiện chí', en: 'principle of charity', def: 'Khi một câu có thể hiểu nhiều cách, hiểu theo cách hợp lý nhất mà người nói có thể muốn nói rồi mới đánh giá; ngược với ngụy biện người rơm.', course: k, bai: b2 },

  // Bài 3
  { vi: 'khả năng bị bác bỏ', en: 'falsifiability', def: 'Theo Popper: một nhận định khoa học phải có thể bị dữ liệu cho thấy là sai, tức hình dung được kết quả quan sát nào sẽ bác bỏ nó.', course: k, bai: b3 },
  { vi: 'giả khoa học', en: 'pseudoscience', def: 'Điều được trình bày như khoa học, mượn dáng vẻ khoa học, nhưng không làm theo cách làm của khoa học (khó bị bác bỏ, chỉ dựa giai thoại, tránh phản biện, không tự sửa sai).', course: k, bai: b3 },
  { vi: 'hiệu ứng Barnum', en: 'Barnum effect', def: 'Xu hướng thấy một mô tả tính cách chung chung là rất đúng với riêng mình, nhất là khi tin nó được viết cho mình; còn gọi theo tên Forer, người trình diễn hiện tượng năm 1949.', course: k, bai: b3 },
  { vi: 'phong cách học', en: 'learning styles', def: 'Quan niệm mỗi người thuộc một kiểu học (nhìn, nghe, vận động) và học tốt hơn nếu được dạy đúng kiểu ấy; bằng chứng cho việc dạy theo kiểu này giúp học tốt hơn là thiếu.', course: k, bai: b3 },
  { vi: 'máy đo nói dối', en: 'polygraph', def: 'Thiết bị ghi phản ứng cơ thể (nhịp tim, huyết áp, nhịp thở, mồ hôi) để suy luận về nói dối; các phản ứng này là dấu hiệu căng thẳng chung, và cơ sở khoa học của phương pháp bị đánh giá là yếu.', course: k, bai: b3 },
];
