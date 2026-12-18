// Thẻ ghi nhớ (flashcard) Học phần 4, chủ đề 4–6. Mặt trước là câu hỏi hoặc thuật ngữ, mặt sau là đáp án ngắn.
// topic là slug bài giảng trong src/content/pp-nghien-cuu/; có thể dùng [[S-PP-xx]], [[S-NM-xx]], [[S-SH-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t4 = '04-thuc-nghiem';
const t5 = '05-dao-duc-nghien-cuu-voi-con-nguoi';
const t6 = '06-tai-lap-khoa-hoc-mo-va-doc-bai-bao';

export const cards: Card[] = [
  // Bài 4
  { id: 'pp-t4-1', topic: t4, front: 'Biến độc lập, biến phụ thuộc, biến nhiễu khác nhau thế nào?', back: 'Biến độc lập: cái nhà nghiên cứu chủ động thay đổi ("vặn"). Biến phụ thuộc: kết quả được đo ("đọc"). Biến nhiễu: yếu tố khác thay đổi cùng lúc và cũng có thể ảnh hưởng kết quả ("vặn lén").' },
  { id: 'pp-t4-2', topic: t4, front: 'Phân nhóm ngẫu nhiên (random assignment) giúp gì?', back: 'Các đặc điểm, kể cả cái không đo được, có xu hướng chia đều giữa các nhóm, nên khác biệt về kết quả khó đổ cho biến nhiễu. Nhóm nhỏ vẫn có thể lệch do may rủi.' },
  { id: 'pp-t4-3', topic: t4, front: 'Phân nhóm ngẫu nhiên khác mẫu ngẫu nhiên ở đâu?', back: 'Mẫu ngẫu nhiên: lấy người từ tổng thể, giúp mẫu giống tổng thể (khái quát). Phân nhóm ngẫu nhiên: chia những người đã tham gia vào các nhóm, giúp kết luận nhân quả.' },
  { id: 'pp-t4-4', topic: t4, front: 'Mù đơn và mù đôi (single-blind, double-blind)?', back: 'Mù đơn: người tham gia không biết mình ở nhóm nào. Mù đôi: cả người tham gia và người làm việc, đo đạc với họ đều không biết, để chặn kỳ vọng lọt vào kết quả.' },
  { id: 'pp-t4-5', topic: t4, front: 'Con ngựa Hans dạy gì cho thực nghiệm?', back: 'Hans chỉ "biết tính" khi người hỏi biết đáp án: nó đọc tín hiệu vô ý của người hỏi [[S-PP-06]]. Người biết đáp án có thể vô tình làm lộ đáp án, nên cần làm mù.' },
  { id: 'pp-t4-6', topic: t4, front: 'Hiệu ứng Hawthorne có phải kết quả vững không?', back: 'Không nên coi là kết quả vững: Levitt và List (2011) phân tích lại dữ liệu gốc thí nghiệm chiếu sáng và không thấy ủng hộ rõ câu chuyện vẫn kể [[S-PP-07]].' },
  { id: 'pp-t4-7', topic: t4, front: 'Hiệu lực nội và hiệu lực ngoại (internal, external validity)?', back: 'Hiệu lực nội: trong nghiên cứu này, có đúng biến độc lập gây ra kết quả không. Hiệu lực ngoại: kết quả có đúng với người khác, nơi khác, hoàn cảnh khác không.' },
  { id: 'pp-t4-8', topic: t4, front: 'Thử nghiệm của Erickson và cộng sự (2011) được thiết kế thế nào?', back: '120 người lớn tuổi phân ngẫu nhiên vào nhóm tập aerobic (đi bộ nhanh) hoặc nhóm đối chứng; sau khoảng một năm, hồi hải mã trước của nhóm tập lớn hơn khoảng 2%, nhóm đối chứng giảm. Là một thử nghiệm, chưa khái quát cho mọi người [[S-SH-32]].' },

  // Bài 5
  { id: 'pp-t5-1', topic: t5, front: 'Nghiên cứu Tuskegee: mấy năm, bao nhiêu người, sai ở đâu?', back: '1932–1972; 600 người đàn ông da đen (399 mắc giang mai, 201 không). Không xin đồng ý; penicillin là điều trị chuẩn từ 1943 nhưng không được cho; dừng sau khi báo chí đưa tin [[S-PP-13]].' },
  { id: 'pp-t5-2', topic: t5, front: 'Ba nguyên tắc của Báo cáo Belmont (1979)?', back: 'Tôn trọng con người (→ đồng ý có hiểu biết), hành thiện (→ cân nhắc rủi ro và lợi ích), công bằng (→ chọn người tham gia công bằng) [[S-PP-10]].' },
  { id: 'pp-t5-3', topic: t5, front: 'Đồng ý tham gia có hiểu biết (informed consent) gồm gì?', back: 'Được nói rõ mục đích, việc phải làm, rủi ro, quyền từ chối và rút lui, giới hạn bảo mật, người liên hệ; hiểu được; và tự nguyện [[S-PP-10]] [[S-PP-12]].' },
  { id: 'pp-t5-4', topic: t5, front: 'APA 8.07: lừa dối trong nghiên cứu được phép khi nào?', back: 'Khi thật cần cho câu hỏi có giá trị và không có cách khác; không lừa dối về điều có thể gây đau đớn hay căng thẳng nặng; giải thích sự thật càng sớm càng tốt [[S-PP-12]].' },
  { id: 'pp-t5-5', topic: t5, front: 'Giải thích sau nghiên cứu (debriefing) là gì?', back: 'Bước nói lại cho người tham gia mục đích thật, sửa hiểu lầm, xử lý nếu họ bị ảnh hưởng (APA 8.08) [[S-PP-12]].' },
  { id: 'pp-t5-6', topic: t5, front: 'Thí nghiệm nhà tù Stanford có chứng minh con người tự trở nên tàn ác không?', back: 'Không dùng được làm bằng chứng như vậy: tư liệu lưu trữ cho thấy người đóng cai ngục được hướng dẫn và chịu kỳ vọng của người làm thí nghiệm [[S-PP-09]].' },
  { id: 'pp-t5-7', topic: t5, front: 'Tuyên bố Helsinki là gì? Bản mới nhất nhấn mạnh gì?', back: 'Nguyên tắc đạo đức nghiên cứu y học trên người của Hiệp hội Y khoa Thế giới, thông qua năm 1964; bản sửa đổi công bố 21/10/2024 nhấn mạnh người tham gia, nhóm dễ bị tổn thương, minh bạch [[S-PP-11]].' },
  { id: 'pp-t5-8', topic: t5, front: 'Thông tư 43/2024/TT-BYT áp dụng cho loại nghiên cứu nào?', back: 'Nghiên cứu y sinh học: quy định thành lập, tổ chức, hoạt động của Hội đồng đạo đức (hiệu lực 01/02/2025) [[S-PP-14]]. Khảo sát nhỏ trong nhà hay cơ quan vẫn nên xin phép, cho từ chối, giữ bí mật.' },

  // Bài 6
  { id: 'pp-t6-1', topic: t6, front: 'Khủng hoảng tái lặp (replication crisis) là gì?', back: 'Khi làm lại, nhiều kết quả tâm lý học không xuất hiện lại như gốc: dự án làm lại 100 nghiên cứu thấy tỉ lệ có ý nghĩa thấp hơn nhiều [[S-NM-10]]; Many Labs thấy có hiệu ứng lặp lại tốt, có hiệu ứng không [[S-PP-17]].' },
  { id: 'pp-t6-2', topic: t6, front: 'Tái lặp trực tiếp khác tái lặp về khái niệm thế nào?', back: 'Trực tiếp: làm lại càng giống gốc càng tốt. Về khái niệm: thử cùng ý tưởng bằng cách làm khác (mẫu, cách đo khác), như thí nghiệm kẹo dẻo được làm lại [[S-PD-12]].' },
  { id: 'pp-t6-3', topic: t6, front: 'Khu vườn nhiều lối rẽ (garden of forking paths)?', back: 'Hình ảnh cho rất nhiều lựa chọn khi phân tích (đo gì, bỏ ai, tính nhóm nào). Chọn sau khi nhìn dữ liệu, rẽ về phía kết quả đẹp, làm tăng dương tính giả [[S-PP-15]].' },
  { id: 'pp-t6-4', topic: t6, front: 'Dương tính giả (false positive)?', back: 'Nghiên cứu báo "có hiệu ứng" trong khi thực ra không có. Linh hoạt không công khai trong thu thập và phân tích làm khả năng này tăng mạnh [[S-PP-15]].' },
  { id: 'pp-t6-5', topic: t6, front: 'Mẫu nhỏ gây ra vấn đề gì?', back: 'Lực thống kê thấp; khi có tìm ra kết quả thì độ lớn hiệu ứng thường bị phóng đại và khó lặp lại [[S-PP-21]].' },
  { id: 'pp-t6-6', topic: t6, front: 'Tiền đăng ký và báo cáo đăng ký trước khác nhau ra sao?', back: 'Tiền đăng ký: tác giả viết và lưu câu hỏi, kế hoạch phân tích trước khi thấy kết quả [[S-PP-16]]. Báo cáo đăng ký trước: tạp chí duyệt kế hoạch trước khi có kết quả [[S-PP-18]].' },
  { id: 'pp-t6-7', topic: t6, front: 'Ba kiểu phóng đại trong thông cáo báo chí (Sumner và cộng sự, 2014)?', back: 'Lời khuyên vượt dữ liệu (40%), tương quan thành nhân quả (33%), suy từ động vật sang người (36%), trong 462 thông cáo của 20 đại học Anh năm 2011 [[S-PP-19]].' },
  { id: 'pp-t6-8', topic: t6, front: 'Năm câu hỏi đầu tiên khi đọc tin "nghiên cứu cho thấy"?', back: 'Nghiên cứu nào? Trên người hay động vật? Bao nhiêu người, là ai? Liên quan hay gây ra? Ai trả tiền, ai được lợi? (Xem đủ mười câu ở bài 6.)' },
];
