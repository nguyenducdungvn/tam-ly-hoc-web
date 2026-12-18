// Thẻ ghi nhớ (flashcard) Học phần 6 (Tư duy phản biện và đạo đức trong tâm lý học), chủ đề 1–3.
// Cùng cấu trúc với src/data/thong-ke/the-1-3.ts. topic là slug bài trong src/content/tu-duy-dao-duc/;
// có thể dùng [[S-TD-xx]] ở mặt sau. id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
// Ví dụ trong thẻ đều là hư cấu.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t1 = '01-tu-duy-phan-bien-la-gi';
const t2 = '02-lap-luan-va-nguy-bien';
const t3 = '03-khoa-hoc-va-gia-khoa-hoc';

export const cards: Card[] = [
  // Bài 1
  { id: 'td-t1-01', topic: t1, front: 'Định nghĩa làm việc của tư duy phản biện (critical thinking) trong học phần này?', back: 'Thói quen đánh giá lý lẽ và bằng chứng trước khi tin hay làm theo một điều. Gồm kỹ năng (biết hỏi) và khuynh hướng (muốn hỏi, chịu đổi ý). Không phải hay cãi, chê bai hay nghi ngờ mọi thứ.' },
  { id: 'td-t1-02', topic: t1, front: 'Bốn câu hỏi gốc của tư duy phản biện?', back: '1) Điều gì đang được khẳng định? 2) Dựa vào đâu? 3) Còn cách giải thích nào khác? 4) Điều gì sẽ khiến mình đổi ý?' },
  { id: 'td-t1-03', topic: t1, front: 'Hệ 1 (System 1) và Hệ 2 (System 2)?', back: 'Hệ 1: nhanh, tự động, ít tốn sức. Hệ 2: chậm, cần chú ý và gắng sức. Là cách nói mô tả của Kahneman, không phải hai vùng não [[S-TD-17]]. Ai cũng dùng cả hai.' },
  { id: 'td-t1-04', topic: t1, front: 'Lối tắt phán đoán (heuristic) là gì? Cho ví dụ.', back: 'Quy tắc ngầm giúp phán đoán nhanh: ước lượng độ phổ biến theo mức dễ nhớ đến; bị con số đầu tiên "neo" lại khi mặc cả. Thường có ích nhưng gây sai lệch có hệ thống [[S-UD-03]].' },
  { id: 'td-t1-05', topic: t1, front: 'Suy luận có động cơ (motivated reasoning)?', back: 'Khi mong một kết luận, mong muốn ấy ảnh hưởng cách ta tìm, nhớ và đánh giá bằng chứng [[S-TD-02]]. Người ta vẫn cần một lý lẽ nghe hợp lý, nên từ bên trong nó trông như suy nghĩ cẩn thận.' },
  { id: 'td-t1-06', topic: t1, front: 'Phép đổi chỗ để tự kiểm suy luận có động cơ?', back: 'Hỏi: nếu bằng chứng y hệt thế này nhưng ủng hộ phía ngược lại, mình có chấp nhận không? Nếu không, có thể mình đang dùng thước dễ cho điều mình thích và thước khó cho điều mình không thích.' },
  { id: 'td-t1-07', topic: t1, front: 'Điểm mù thiên lệch (bias blind spot)?', back: 'Ta thấy người khác chịu ảnh hưởng của thiên lệch nhiều hơn chính mình [[S-TD-01]]. Hệ quả: học về thiên lệch dễ biến thành công cụ bắt lỗi người khác; hãy áp dụng cho mình trước.' },
  { id: 'td-t1-08', topic: t1, front: 'Khiêm tốn trí tuệ (intellectual humility) là gì, và không phải là gì?', back: 'Là nhận ra niềm tin của mình có thể sai và sẵn lòng xem lại khi có bằng chứng; đi cùng sự cởi mở [[S-TD-13]]. Không phải không có chính kiến, không phải tự ti, không phải coi mọi ý kiến ngang nhau.' },

  // Bài 2
  { id: 'td-t2-01', topic: t2, front: 'Lập luận (argument), tiền đề (premise), kết luận (conclusion)?', back: 'Lập luận: các câu làm lý do (tiền đề) để tin một câu khác (kết luận). "Vì", "bởi" báo hiệu tiền đề; "nên", "vậy", "do đó" báo hiệu kết luận.' },
  { id: 'td-t2-02', topic: t2, front: 'Giả định ngầm (unstated assumption)? Ví dụ.', back: 'Tiền đề không nói ra mà lập luận cần đến. "Hồi nhỏ anh không học bơi vẫn ổn, nên con không cần" ngầm giả định điều không cần cho bố thì cũng không cần cho con. Nói giả định ra giúp bàn đúng chỗ.' },
  { id: 'td-t2-03', topic: t2, front: 'Lập luận chặt (valid argument) khác lập luận đáng tin (sound argument)?', back: 'Chặt: cấu trúc bảo đảm tiền đề đúng thì kết luận đúng. Đáng tin: vừa chặt vừa có tiền đề đúng. "Mọi trà thảo mộc chữa mất ngủ; trà cúc là trà thảo mộc; vậy…" chặt nhưng không đáng tin.' },
  { id: 'td-t2-04', topic: t2, front: 'Suy diễn (deductive reasoning) và quy nạp (inductive reasoning)?', back: 'Suy diễn: tiền đề đúng thì kết luận không thể sai. Quy nạp: đi từ các trường hợp đã thấy đến kết luận chung hay dự đoán; chỉ làm kết luận có khả năng hơn, được đánh giá là mạnh hay yếu.' },
  { id: 'td-t2-05', topic: t2, front: 'Công kích cá nhân (ad hominem) và người rơm (straw man)?', back: 'Công kích cá nhân: tấn công người nói thay vì ý kiến ("mới ra trường thì biết gì"). Người rơm: bóp méo ý người kia thành bản cực đoan rồi bác bỏ ("tắt tivi lúc ăn" thành "sống như thời đồ đá").' },
  { id: 'td-t2-06', topic: t2, front: 'Dựa dẫm thẩm quyền (appeal to authority) và dựa vào số đông (appeal to popularity)?', back: 'Thẩm quyền: tin vì người nổi tiếng nói, nhất là ngoài chuyên môn của họ. Số đông: tin vì nhiều người tin hay chia sẻ. Tin đúng chuyên gia về đúng lĩnh vực thì không phải ngụy biện.' },
  { id: 'td-t2-07', topic: t2, front: 'Khái quát vội (hasty generalization) và sau đó nên do đó (post hoc ergo propter hoc)?', back: 'Khái quát vội: kết luận chung từ quá ít hay không đại diện ("hai lần gặp thợ chặt giá, thợ online toàn lừa đảo"). Sau đó nên do đó: B xảy ra sau A nên cho là A gây ra B.' },
  { id: 'td-t2-08', topic: t2, front: 'Lựa chọn sai (false dilemma) và dốc trượt (slippery slope)?', back: 'Lựa chọn sai: làm như chỉ có hai đường ("khối A hoặc thất nghiệp"). Dốc trượt: một bước nhỏ ắt kéo theo chuỗi hậu quả tệ dần mà không nêu lý do cho từng bước.' },
  { id: 'td-t2-09', topic: t2, front: 'Lập luận có ngụy biện thì kết luận sai, đúng không?', back: 'Không. Ngụy biện chỉ cho biết lý lẽ ấy chưa đủ để tin; kết luận vẫn có thể đúng vì lý do khác. Kết luận sai chỉ vì lý lẽ dở cũng là một lỗi lập luận.' },
  { id: 'td-t2-10', topic: t2, front: 'Gánh nặng chứng minh (burden of proof)?', back: 'Người đưa ra khẳng định phải đưa bằng chứng. "Không ai chứng minh được nó sai, vậy nó đúng" là đẩy gánh nặng sang sai chỗ. Khẳng định càng phi thường càng cần bằng chứng mạnh [[S-TD-18]].' },
  { id: 'td-t2-11', topic: t2, front: 'Nguyên tắc thiện chí (principle of charity)?', back: 'Hiểu một câu theo cách hợp lý nhất mà người nói có thể muốn nói rồi mới đánh giá. Ngược với người rơm. Không có nghĩa là đồng ý; giúp bàn đúng ý thật của nhau.' },

  // Bài 3
  { id: 'td-t3-01', topic: t3, front: 'Giả khoa học (pseudoscience)?', back: 'Điều được trình bày như khoa học, mượn dáng vẻ khoa học, nhưng không làm theo cách làm của khoa học: không đưa ra khẳng định kiểm tra được và không để bằng chứng quyết định [[S-TD-19]].' },
  { id: 'td-t3-02', topic: t3, front: 'Sáu dấu hiệu giả khoa học (cách gom trong bài)?', back: 'Khó bị bác bỏ; chỉ dựa giai thoại và lời chứng; tránh phản biện; mượn từ ngữ khoa học; không tự sửa sai; hứa hẹn quá lớn, quá nhanh, cho mọi người. Càng nhiều dấu hiệu càng nên thận trọng [[S-TD-19]] [[S-PP-23]].' },
  { id: 'td-t3-03', topic: t3, front: 'Hiệu ứng Barnum (Barnum effect) và buổi trình diễn của Forer?', back: 'Người ta thấy mô tả tính cách chung chung là rất đúng với riêng mình. Năm 1949, Forer phát cho sinh viên cùng một bản mô tả như thể là kết quả riêng; nhiều người chấm rất đúng [[S-TD-03]].' },
  { id: 'td-t3-04', topic: t3, front: 'Vì sao mô tả chung chung lại "trúng"?', back: 'Câu đúng với hầu hết mọi người; câu hai chiều; câu dễ nghe; tin là viết riêng cho mình nên chủ động tìm chỗ khớp; nhớ chỗ trúng, quên chỗ trượt.' },
  { id: 'td-t3-05', topic: t3, front: 'Phong cách học (learning styles): điều gì thiếu bằng chứng?', back: 'Thích một cách học là có thật. Điều thiếu bằng chứng: xếp người học vào nhóm (nhìn, nghe, vận động) rồi dạy riêng theo nhóm sẽ giúp học tốt hơn [[S-NM-14]].' },
  { id: 'td-t3-06', topic: t3, front: 'Hai điểm cần lưu ý về MBTI (theo Pittenger 2005)?', back: 'Xếp người vào hẳn một kiểu dù phần lớn nằm ở khoảng giữa; làm lại sau một thời gian có thể ra kiểu khác. Vì vậy cần thận trọng khi dùng để tuyển chọn hay xếp việc [[S-TD-05]].' },
  { id: 'td-t3-07', topic: t3, front: 'Máy đo nói dối (polygraph) đo gì, và vấn đề ở đâu?', back: 'Đo phản ứng cơ thể (nhịp tim, huyết áp, nhịp thở, mồ hôi), là dấu hiệu căng thẳng chung chứ không riêng nói dối. Báo cáo năm 2003 của Hội đồng Nghiên cứu Quốc gia Hoa Kỳ kết luận cơ sở khoa học yếu [[S-TD-11]].' },
  { id: 'td-t3-08', topic: t3, front: 'Năm câu hỏi trước khi tin một trắc nghiệm "bạn là ai" trên mạng?', back: 'Ai làm ra? Đã kiểm tra độ tin cậy và độ hiệu lực chưa? Kết quả có cụ thể không? Họ thu thập thông tin gì của mình? Mình định dùng kết quả để làm gì?' },
];
