// Thẻ ghi nhớ (flashcard) Học phần 1. Mặt trước là câu hỏi hoặc thuật ngữ, mặt sau là đáp án ngắn.
// topic là slug bài giảng; có thể dùng [[S-NM-xx]] ở mặt sau. Lịch ôn (hộp Leitner) do src/components/hoc/TheGhiNho.astro lo;
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có (đổi thì thẻ đó tính như thẻ mới).
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t1 = '01-tam-ly-hoc-la-gi';
const t2 = '02-khoi-dau-khoa-hoc';
const t3 = '03-phan-tam-hoc-va-gestalt';
const t4 = '04-hanh-vi-va-nhan-van';
const t5 = '05-cac-goc-nhin-hien-dai';
const t6 = '06-tam-ly-hoc-hom-nay';

export const cards: Card[] = [
  // Bài 1
  { id: 'c1-1', topic: t1, front: 'Tâm lý học (psychology) là gì, theo các giáo trình nhập môn?', back: 'Khoa học nghiên cứu hành vi và các quá trình tinh thần [[S-NM-02]].' },
  { id: 'c1-2', topic: t1, front: 'Hành vi (behavior) khác quá trình tinh thần (mental processes) thế nào?', back: 'Hành vi là điều người khác quan sát được; quá trình tinh thần (chú ý, nhớ, nghĩ, cảm) diễn ra bên trong và được suy ra từ lời kể, hành vi hoặc phép đo.' },
  { id: 'c1-3', topic: t1, front: 'Giả thuyết (hypothesis) khoa học cần có đặc điểm gì?', back: 'Đủ cụ thể để kiểm tra bằng dữ liệu, tức là có thể bị dữ liệu cho thấy là sai.' },
  { id: 'c1-4', topic: t1, front: 'Thiên lệch "biết rồi mà" (hindsight bias)?', back: 'Sau khi biết kết quả, ta tưởng mình hoặc ai cũng đã lường trước được [[S-NM-12]].' },
  { id: 'c1-5', topic: t1, front: 'Tương quan (correlation) có nghĩa là nhân quả (causation) không?', back: 'Không. Hai thứ cùng thay đổi chưa chắc cái này gây ra cái kia; có thể ngược chiều hoặc do yếu tố thứ ba.' },
  { id: 'c1-6', topic: t1, front: 'Vì sao mẫu (sample) quan trọng khi đọc nghiên cứu?', back: 'Mẫu là nhóm người thực sự tham gia; mẫu nhỏ hoặc chỉ một loại người thì khó khái quát kết luận.' },
  { id: 'c1-7', topic: t1, front: 'Ngộ nhận (myth) "chỉ dùng 10% bộ não" đúng hay sai?', back: 'Sai. Ta dùng cả bộ não; các vùng hoạt động vào những lúc khác nhau [[S-NM-13]].' },
  { id: 'c1-8', topic: t1, front: 'Kết quả nghiên cứu tâm lý thường nói về điều gì?', back: 'Xu hướng chung của một nhóm, không phải phán quyết về từng cá nhân.' },

  // Bài 2
  { id: 'c2-1', topic: t2, front: 'Phòng thí nghiệm của Wundt ở đâu, năm nào?', back: 'Leipzig, 1879 [[S-NM-03]].' },
  { id: 'c2-2', topic: t2, front: 'Vì sao phòng thí nghiệm ở Leipzig thường được gọi là "đầu tiên"?', back: 'Vì là nơi thường trực dành cho nghiên cứu và đào tạo; tác giả nguồn lưu ý đây là cách kể đơn giản hóa [[S-NM-03]].' },
  { id: 'c2-3', topic: t2, front: 'Những ai đã làm thí nghiệm liên quan trước Wundt?', back: 'Weber, Fechner, Helmholtz; James có phòng trình diễn dùng cho giảng dạy từ năm 1874 [[S-NM-03]].' },
  { id: 'c2-4', topic: t2, front: 'Nội quan (introspection) là gì?', back: 'Người tham gia được huấn luyện quan sát và báo cáo cẩn thận trải nghiệm của chính mình trong điều kiện kiểm soát; điểm yếu là rất chủ quan.' },
  { id: 'c2-5', topic: t2, front: 'Cấu trúc luận (structuralism) hỏi điều gì?', back: 'Ý thức gồm những thành phần cơ bản nào và chúng kết hợp ra sao (nhận định chung của giáo trình).' },
  { id: 'c2-6', topic: t2, front: 'Chức năng luận (functionalism) hỏi điều gì? Gắn với tên nào?', back: 'Tâm trí và hành vi giúp con người làm được gì để thích nghi; thường gắn với James (The Principles of Psychology, 1890) [[S-NM-16]].' },
  { id: 'c2-7', topic: t2, front: 'APA thành lập khi nào, ai là chủ tịch đầu tiên?', back: 'Tháng 7/1892, G. Stanley Hall, 31 thành viên ban đầu [[S-NM-04]].' },
  { id: 'c2-8', topic: t2, front: 'Mary Whiton Calkins nổi tiếng vì điều gì?', back: 'Nữ chủ tịch APA đầu tiên (1905), dù bị từ chối cấp bằng tiến sĩ ở Harvard vì là phụ nữ [[S-NM-05]].' },

  // Bài 3
  { id: 'c3-1', topic: t3, front: 'Phân tâm học (psychoanalysis): mốc thường nhắc?', back: 'Die Traumdeutung (Giải mộng) của Freud, 1900 [[S-NM-16]].' },
  { id: 'c3-2', topic: t3, front: 'Vô thức (the unconscious) theo Freud?', back: 'Phần đời sống tinh thần diễn ra ngoài ý thức nhưng vẫn ảnh hưởng đến suy nghĩ, cảm xúc, hành vi (cách trình bày chung của giáo trình).' },
  { id: 'c3-3', topic: t3, front: 'Cơ chế phòng vệ (defense mechanisms)?', back: 'Cách tâm trí "tự bảo vệ" trước ý nghĩ, cảm xúc khó chịu (ví dụ chối bỏ, đổ lỗi). Hợp lý chưa phải đã được kiểm chứng.' },
  { id: 'c3-4', topic: t3, front: 'Phê bình thường gặp với nhiều khái niệm của Freud?', back: 'Khó bị bác bỏ (lời giải thích khớp mọi kết quả) và thiếu bằng chứng thực nghiệm ủng hộ ở nhiều ý cụ thể.' },
  { id: 'c3-5', topic: t3, front: 'Tâm động học (psychodynamic) là gì?', back: 'Nhóm hướng tiếp cận hiện đại quan tâm đến cảm xúc, quan hệ và động cơ ít được nhận ra; không phải một khối thống nhất.' },
  { id: 'c3-6', topic: t3, front: 'Gestalt: mốc 1912?', back: 'Nghiên cứu chuyển động biểu kiến của Wertheimer [[S-NM-16]].' },
  { id: 'c3-7', topic: t3, front: 'Chuyển động biểu kiến (apparent motion) là gì? Ví dụ?', back: 'Ta thấy chuyển động dù chỉ có các hình tĩnh sáng lên lần lượt, ví dụ dây đèn nháy ngày Tết.' },
  { id: 'c3-8', topic: t3, front: 'Kể bốn nguyên tắc tổ chức tri giác (Gestalt).', back: 'Gần nhau, giống nhau, khép kín, hình và nền.' },

  // Bài 4
  { id: 'c4-1', topic: t4, front: 'Hành vi chủ nghĩa (behaviorism): tuyên ngôn năm nào?', back: 'Watson, 1913, "Psychology as the behaviorist views it" [[S-NM-06]].' },
  { id: 'c4-2', topic: t4, front: 'Điều kiện hóa cổ điển (classical conditioning)?', back: 'Một kích thích trung tính, lặp lại cùng kích thích tự nhiên, dần tự gây phản ứng (Pavlov, 1927) [[S-NM-16]].' },
  { id: 'c4-3', topic: t4, front: 'Điều kiện hóa thao tác (operant conditioning)?', back: 'Hậu quả của hành vi (củng cố, trừng phạt) làm hành vi tăng hoặc giảm (Skinner, 1938) [[S-NM-16]].' },
  { id: 'c4-4', topic: t4, front: 'Củng cố (reinforcement) là gì?', back: 'Hậu quả dễ chịu làm hành vi có xu hướng lặp lại nhiều hơn; thứ gì củng cố được thì khác nhau ở mỗi người.' },
  { id: 'c4-5', topic: t4, front: 'Giới hạn chính của hành vi chủ nghĩa thuần túy?', back: 'Bỏ qua hoặc xem nhẹ suy nghĩ, cảm xúc và ý nghĩa người ta gán cho sự việc.' },
  { id: 'c4-6', topic: t4, front: 'Tâm lý học nhân văn (humanistic psychology) nhấn mạnh gì?', back: 'Trải nghiệm chủ quan, giá trị, lựa chọn và tiềm năng phát triển của con người.' },
  { id: 'c4-7', topic: t4, front: 'Tháp nhu cầu Maslow nên được hiểu thế nào?', back: 'Mô hình lịch sử có ích; hình kim tự tháp do người sau vẽ; bằng chứng cho thứ bậc cứng còn yếu [[S-NM-07]].' },
  { id: 'c4-8', topic: t4, front: 'Rogers nhấn mạnh điều gì trong giúp đỡ người khác?', back: 'Lắng nghe, đồng cảm, chấp nhận không phán xét để người ấy tự tìm hướng đi (Client-Centered Therapy, 1951) [[S-NM-16]].' },

  // Bài 5
  { id: 'c5-1', topic: t5, front: 'Cách mạng nhận thức (cognitive revolution)?', back: 'Từ giữa thế kỷ 20, ngành quay lại nghiên cứu quá trình tinh thần bằng phương pháp khách quan; mốc: Neisser, 1967 [[S-NM-16]].' },
  { id: 'c5-2', topic: t5, front: 'Ẩn dụ "xử lý thông tin" (information processing)?', back: 'Xem tâm trí như hệ thống nhận, chú ý, lưu giữ, biến đổi thông tin; là công cụ để nghĩ, có giới hạn.' },
  { id: 'c5-3', topic: t5, front: 'Hình quét não có "đọc được ý nghĩ" không?', back: 'Không. Hiện nay hình quét phản ánh hoạt động ở mức vùng, thường qua so sánh trung bình; gắn với vùng não chưa phải là giải thích.' },
  { id: 'c5-4', topic: t5, front: 'Vì sao giả thuyết tiến hóa (evolutionary) còn tranh cãi?', back: 'Dễ kể thành chuyện nghe hợp lý cho mọi hành vi mà khó kiểm tra bằng dữ liệu; dễ bị lạm dụng để biện minh định kiến.' },
  { id: 'c5-5', topic: t5, front: 'Góc văn hóa và xã hội (sociocultural) nhấn mạnh gì?', back: 'Suy nghĩ, cảm xúc, hành vi chịu ảnh hưởng của gia đình, nhóm, trường học, truyền thông và văn hóa.' },
  { id: 'c5-6', topic: t5, front: 'Mô hình sinh học, tâm lý, xã hội (biopsychosocial): ba nhóm yếu tố?', back: 'Sinh học; tâm lý; xã hội (và văn hóa). Engel (1977), viết cho y học [[S-NM-09]].' },
  { id: 'c5-7', topic: t5, front: 'Giá trị lớn nhất của mô hình biopsychosocial?', back: 'Chống giải thích bằng một nguyên nhân duy nhất; dùng như khung suy nghĩ chứ không phải lý thuyết đã kiểm chứng đầy đủ.' },
  { id: 'c5-8', topic: t5, front: 'Nhiều góc nhìn có nghĩa là góc nào cũng đúng như nhau?', back: 'Không. Mỗi giải thích vẫn cần bằng chứng; nhiều yếu tố cùng tác động chưa cho biết yếu tố nào quan trọng hơn.' },

  // Bài 6
  { id: 'c6-1', topic: t6, front: 'Tâm lý lâm sàng ở Việt Nam: điều kiện hành nghề?', back: 'Là chức danh chuyên môn phải có giấy phép hành nghề (Luật Khám bệnh, chữa bệnh 2023, Điều 26 khoản 1, theo bài tóm tắt) [[S-UD-04]].' },
  { id: 'c6-2', topic: t6, front: 'Tâm lý học tích cực (positive psychology): giới thiệu năm nào, bởi ai?', back: 'Seligman và Csikszentmihalyi, 2000, American Psychologist [[S-NM-08]].' },
  { id: 'c6-3', topic: t6, front: 'Khủng hoảng tái lặp (replication crisis)?', back: 'Nhiều kết quả không lặp lại được như bản gốc; dự án lặp lại 100 nghiên cứu cho tỉ lệ có ý nghĩa thấp hơn nhiều bản gốc [[S-NM-10]].' },
  { id: 'c6-4', topic: t6, front: 'Khủng hoảng tái lặp có nghĩa là tâm lý học "giả" không?', back: 'Không. Đó là khoa học tự kiểm tra; nên tin nhiều hơn khi có nhiều nghiên cứu độc lập, mẫu đủ lớn, phương pháp rõ.' },
  { id: 'c6-5', topic: t6, front: 'Khoa học mở (open science) là gì?', back: 'Các cách làm giúp người khác kiểm tra: công bố kế hoạch trước, chia sẻ dữ liệu và cách phân tích, làm nghiên cứu lặp lại.' },
  { id: 'c6-6', topic: t6, front: 'WEIRD là vấn đề gì?', back: 'Phần lớn người tham gia nghiên cứu đến từ xã hội phương Tây, nên cần thận trọng khi khái quát sang văn hóa khác [[S-NM-11]].' },
  { id: 'c6-7', topic: t6, front: 'Hai kỹ thuật học có mức hữu ích cao?', back: 'Tự kiểm tra (practice testing) và học giãn cách (distributed practice) [[S-NM-15]].' },
  { id: 'c6-8', topic: t6, front: 'Dạy theo "phong cách học" (nhìn, nghe, làm): bằng chứng?', back: 'Thiếu bằng chứng cho việc dạy riêng theo phong cách sẽ học tốt hơn: ngộ nhận phổ biến [[S-NM-14]].' },
];
