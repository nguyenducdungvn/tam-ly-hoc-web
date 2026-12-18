// Thẻ ghi nhớ (flashcard) Học phần 4 (Phương pháp nghiên cứu tâm lý học), chủ đề 1–3. Cùng cấu trúc với src/data/sinh-hoc/the-1-3.ts.
// topic là slug bài trong src/content/pp-nghien-cuu/; có thể dùng [[S-PP-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t1 = '01-tam-ly-hoc-biet-dieu-gi-bang-cach-nao';
const t2 = '02-do-luong-trong-tam-ly-hoc';
const t3 = '03-nghien-cuu-mo-ta-va-tuong-quan';

export const cards: Card[] = [
  // Bài 1
  { id: 'pp-t1-1', topic: t1, front: 'Thiên lệch xác nhận (confirmation bias) là gì?', back: 'Xu hướng tìm và diễn giải thông tin theo hướng ủng hộ điều mình đã tin. Nickerson (1998) cho thấy nó phổ biến và xuất hiện dưới nhiều dạng [[S-PP-01]].' },
  { id: 'pp-t1-2', topic: t1, front: 'Thiên lệch "biết rồi mà" (hindsight bias) ảnh hưởng thế nào khi đọc kết quả nghiên cứu?', back: 'Biết kết quả rồi thì thấy nó "dễ đoán" [[S-NM-12]], nên dễ coi phát hiện là hiển nhiên và bỏ qua câu hỏi: kết quả có được kiểm tra cẩn thận không?' },
  { id: 'pp-t1-3', topic: t1, front: 'Bảy bước của vòng phương pháp khoa học?', back: 'Quan sát, lý thuyết, giả thuyết, kiểm tra, công bố, bình duyệt và phản biện, rồi quay lại sửa lý thuyết. Đây là cách trình bày giản lược của giáo trình [[S-NM-02]].' },
  { id: 'pp-t1-4', topic: t1, front: 'Lý thuyết (theory) khác giả thuyết (hypothesis) thế nào?', back: 'Lý thuyết: lời giải thích có tổ chức, nối nhiều quan sát lại. Giả thuyết: nhận định cụ thể rút ra từ lý thuyết, đủ rõ để kiểm tra bằng dữ liệu.' },
  { id: 'pp-t1-5', topic: t1, front: 'Khả năng bị bác bỏ (falsifiability) theo Popper?', back: 'Một lý thuyết khoa học phải hình dung được kết quả nào sẽ cho thấy nó sai [[S-PP-23]]. Lời giải thích khớp với mọi kết quả thì không kiểm tra được.' },
  { id: 'pp-t1-6', topic: t1, front: 'Con ngựa Hans "thông minh" dạy ta điều gì?', back: 'Hans đọc tín hiệu vô ý của người hỏi; khi người hỏi không biết đáp án, nó không còn trả lời đúng [[S-PP-06]]. Bài học: tìm lời giải thích khác, thay đổi điều kiện để tách chúng, mầm mống của cách làm "mù".' },
  { id: 'pp-t1-7', topic: t1, front: 'Thang bằng chứng thường gặp (từ yếu đến mạnh, cho câu hỏi nhân quả)?', back: 'Ý kiến và chuyện kể; nghiên cứu trường hợp; nghiên cứu tương quan; thực nghiệm; tổng quan hệ thống và phân tích gộp. Không tuyệt đối: chất lượng quan trọng không kém loại thiết kế.' },
  { id: 'pp-t1-8', topic: t1, front: 'Bình duyệt (peer review) bảo đảm được gì, không bảo đảm được gì?', back: 'Người cùng chuyên môn đọc và góp ý trước khi đăng: là bước lọc có ích. Nhưng họ thường không làm lại nghiên cứu và có thể bỏ sót lỗi; nhiều kết quả đã đăng vẫn không lặp lại được [[S-NM-10]].' },

  // Bài 2
  { id: 'pp-t2-1', topic: t2, front: 'Cấu trúc tâm lý (psychological construct) là gì?', back: 'Khái niệm ta tin là có thật và giúp giải thích hành vi nhưng không quan sát trực tiếp được, như trí nhớ, lo âu, sự hài lòng. Chỉ đo được qua dấu hiệu của nó.' },
  { id: 'pp-t2-2', topic: t2, front: 'Định nghĩa thao tác (operational definition)? Cho một ví dụ.', back: 'Mô tả cụ thể cách đo một khái niệm trong một nghiên cứu. Ví dụ: trí nhớ trong thử nghiệm đi bộ của Erickson là kết quả một bài trí nhớ không gian [[S-SH-32]]. Mỗi cách đo chỉ nắm một phần khái niệm.' },
  { id: 'pp-t2-3', topic: t2, front: 'Bốn thang đo của Stevens (1946)?', back: 'Định danh (nhãn), thứ bậc (thứ tự), khoảng (khoảng cách đều, không có số 0 thật), tỉ lệ (có số 0 thật) [[S-PP-02]]. Thang đo quyết định phép tính nào có nghĩa.' },
  { id: 'pp-t2-4', topic: t2, front: 'Vì sao nói "30 °C nóng gấp ba 10 °C" là sai?', back: 'Độ C là thang khoảng: 0 °C không có nghĩa là "không có nhiệt", nên "gấp mấy lần" không có nghĩa. "Gấp đôi" chỉ dùng được ở thang tỉ lệ [[S-PP-02]].' },
  { id: 'pp-t2-5', topic: t2, front: 'Ba kiểu độ tin cậy (reliability) thường gặp?', back: 'Lặp lại (đo hai lần gần nhau có giống không); nhất quán nội bộ (các câu cùng đo một điều có đi cùng chiều không); giữa người chấm (hai người chấm độc lập có giống nhau không).' },
  { id: 'pp-t2-6', topic: t2, front: 'Ba loại độ hiệu lực (validity) thường gặp?', back: 'Nội dung (bao phủ đủ các mặt của khái niệm); tiêu chí (liên quan với một tiêu chí bên ngoài đáng ra phải liên quan); cấu trúc (có phản ánh đúng khái niệm mà lý thuyết mô tả không) [[S-PP-03]].' },
  { id: 'pp-t2-7', topic: t2, front: 'Tấm bia: các phát chụm lại nhưng lệch tâm nghĩa là gì?', back: 'Tin cậy mà không hiệu lực: đo rất ổn định nhưng ổn định ở chỗ sai. Độ tin cậy là điều kiện cần nhưng chưa đủ cho độ hiệu lực.' },
  { id: 'pp-t2-8', topic: t2, front: 'Thiên lệch mong muốn xã hội (social desirability bias)?', back: 'Khi được hỏi chuyện nhạy cảm, người trả lời có xu hướng nói theo hướng được xã hội chấp nhận [[S-PP-04]]. Cho trả lời ẩn danh thường được xem là giúp giảm thiên lệch này.' },

  // Bài 3
  { id: 'pp-t3-1', topic: t3, front: 'Ba dạng chính của nghiên cứu mô tả (descriptive research)?', back: 'Quan sát tự nhiên, nghiên cứu trường hợp, khảo sát. Chúng trả lời "cái gì, bao nhiêu, ra sao", chưa trả lời "vì sao".' },
  { id: 'pp-t3-2', topic: t3, front: 'Nghiên cứu trường hợp (case study): giá trị và giới hạn? Ví dụ?', back: 'Đi sâu vào trường hợp hiếm, có thể bác bỏ một khẳng định chung, gợi giả thuyết; nhưng một người không đại diện cho mọi người. Ví dụ: H.M. và vai trò của hồi hải mã trong tạo ký ức mới [[S-SH-08]].' },
  { id: 'pp-t3-3', topic: t3, front: 'Tổng thể (population) và mẫu (sample)?', back: 'Tổng thể: nhóm người mà ta muốn kết luận về họ. Mẫu: nhóm người thật sự tham gia. Kết luận chỉ áp cho tổng thể khi mẫu giống tổng thể ở những điểm quan trọng.' },
  { id: 'pp-t3-4', topic: t3, front: 'Mẫu ngẫu nhiên và mẫu thuận tiện khác nhau thế nào? Mẫu lớn có sửa được mẫu lệch không?', back: 'Ngẫu nhiên: ai trong tổng thể cũng có cơ hội như nhau được chọn. Thuận tiện: lấy người dễ tiếp cận, dễ lệch. Mẫu lớn giảm may rủi nhưng không sửa được sai lệch chọn mẫu. Ở tầm cả ngành: mẫu WEIRD [[S-NM-11]].' },
  { id: 'pp-t3-5', topic: t3, front: 'Thiết kế cắt ngang và theo dõi dọc: điểm yếu của mỗi loại?', back: 'Cắt ngang: trộn tác động của tuổi với khác biệt thế hệ. Theo dõi dọc: tốn kém, người bỏ cuộc, quen bài. Hai cách có thể cho kết luận khác nhau [[S-PD-19]].' },
  { id: 'pp-t3-6', topic: t3, front: 'Hệ số tương quan r (correlation coefficient) cho biết gì?', back: 'Từ −1 đến +1. Dấu: chiều (cùng tăng hay ngược chiều). Độ lớn: mức chặt chẽ. Gần 0: gần như không có quan hệ theo đường thẳng. r nói về cả nhóm, không nói về từng người.' },
  { id: 'pp-t3-7', topic: t3, front: 'Khi A và B tương quan, có những khả năng nào?', back: 'A gây ra B; B gây ra A (chiều nhân quả ngược); một biến thứ ba C gây ra cả hai; hoặc chỉ là may rủi, nhất là khi mẫu nhỏ. Ví dụ biến thứ ba: hoàn cảnh gia đình trong nghiên cứu kẹo dẻo làm lại [[S-PD-12]].' },
  { id: 'pp-t3-8', topic: t3, front: 'Sô-cô-la và giải Nobel (Messerli, 2012) dạy điều gì?', back: 'Một tương quan giữa các quốc gia, bài được PubMed xếp vào chủ đề hài hước [[S-PP-22]]. Lời nhắc: tương quan rõ, đăng ở tạp chí lớn, vẫn chưa phải nhân quả; có thể có biến thứ ba (mức giàu có) và số liệu cả nước không nói về từng người.' },
];
