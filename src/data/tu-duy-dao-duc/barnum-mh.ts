// Dữ liệu chữ cho minh họa "barnum" của Học phần 6 (bài 3 "Khoa học và giả khoa học về tâm lý"; SPEC §13c, §20).
// Cách chèn vào bài: một dòng riêng [[MH:barnum]]. Kỹ sư làm phần giao diện; chủ dự án sửa chữ ở đây.
// Đoạn mô tả do dự án tự viết mới theo tinh thần buổi trình diễn của Forer (1949) [[S-TD-03]], KHÔNG chép hay dịch đoạn gốc.
// Mọi người dùng đều nhận đúng các câu này, theo đúng thứ tự; không có thông tin nào về người dùng được dùng để tạo ra nó.
// Điểm tự chấm (1–5) chỉ hiện trên màn hình: không lưu, không gửi đi (ACCEPTANCE P7).

/** Bản "mô tả tính cách của bạn": các câu chung chung, hai chiều, dễ nghe. */
export const barnumMoTa: string[] = [
  'Bạn quý những mối quan hệ chân thành, và có vài người mà dù bận đến đâu bạn vẫn sẵn lòng giúp.',
  'Có những tối bạn nằm nghĩ lại một câu nói trong ngày và tự hỏi lẽ ra mình nên nói khác đi.',
  'Bạn làm tốt nhất khi được tin tưởng giao việc, hơn là khi bị nhắc nhở từng bước.',
  'Người khác hay tìm đến bạn để kể chuyện, dù đôi khi chính bạn cũng mong có ai đó lắng nghe mình.',
  'Bạn có kiểu hài hước riêng mà chỉ những người thật thân mới hiểu hết.',
  'Gặp việc mới, lúc đầu bạn hơi dè dặt, nhưng khi đã quen thì bạn làm rất chắc tay.',
  'Bạn không thích sự giả tạo và thường nhận ra khá nhanh khi ai đó nói không thật lòng.',
  'Có một mong ước bạn đã tạm cất đi vì cuộc sống bận rộn, nhưng thỉnh thoảng nó vẫn quay lại trong suy nghĩ.',
];

/** Lời tiết lộ hiện ra sau khi người dùng bấm "Xem điều bất ngờ". */
export const barnumTietLo: string =
  'Điều bất ngờ: ai bấm nút cũng nhận đúng đoạn mô tả này, từng chữ một. Trang không hề biết gì về bạn, và cũng không dùng câu trả lời nào của bạn để viết nó. Nếu bạn thấy đoạn văn khá đúng, điều đó hoàn toàn bình thường: các câu được viết sao cho hầu hết mọi người đều nhận ra mình trong đó, vì chúng chung chung, có hai chiều và dễ nghe. Người ta gọi đây là hiệu ứng Barnum. Năm 1949, nhà tâm lý học Bertram Forer phát cho sinh viên cùng một bản mô tả như thể là kết quả trắc nghiệm riêng, và nhiều người chấm là rất đúng với mình. Thấy "đúng quá" không có nghĩa là bạn dễ bị lừa; nó chỉ nhắc rằng cảm giác được "đọc trúng" chưa phải bằng chứng. Điểm bạn vừa tự chấm không được lưu và không được gửi đi đâu cả.';
