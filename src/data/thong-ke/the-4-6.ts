// Thẻ ghi nhớ (flashcard) Học phần 5, chủ đề 4–6. Mặt trước là câu hỏi hoặc thuật ngữ, mặt sau là đáp án ngắn.
// topic là slug bài giảng trong src/content/thong-ke/; có thể dùng [[S-TK-xx]], [[S-PP-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có. Mọi con số trong ví dụ là số giả để minh họa.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t4 = '04-mau-tong-the-va-khoang-tin-cay';
const t5 = '05-kiem-dinh-gia-thuyet-va-gia-tri-p';
const t6 = '06-do-lon-hieu-ung-va-doc-con-so-trong-tin';

export const cards: Card[] = [
  // Bài 4
  { id: 'tk-t4-01', topic: t4, front: 'Sai số lấy mẫu (sampling error) khác sai lệch chọn mẫu ở đâu?', back: 'Sai số lấy mẫu: dao động do may rủi khi chỉ hỏi một phần tổng thể; nhỏ đi khi mẫu lớn lên. Sai lệch chọn mẫu: lệch có hệ thống do cách chọn người; mẫu lớn không sửa được.' },
  { id: 'tk-t4-02', topic: t4, front: 'Phân bố mẫu (sampling distribution) là gì?', back: 'Hình ảnh tưởng tượng: nếu lấy mẫu cùng cỡ rất nhiều lần, các con số của mẫu (như trung bình) sẽ rải ra thế nào quanh giá trị thật. Mẫu càng lớn, hình càng hẹp.' },
  { id: 'tk-t4-03', topic: t4, front: 'Sai số chuẩn (standard error) của trung bình tính thế nào? Tăng cỡ mẫu gấp 4 thì sao?', back: 'Độ lệch chuẩn chia căn bậc hai của cỡ mẫu. Tăng cỡ mẫu gấp 4 thì sai số chuẩn giảm một nửa (ví dụ 15 / căn 100 = 1,5; 15 / căn 400 = 0,75).' },
  { id: 'tk-t4-04', topic: t4, front: '"Luật số nhỏ" (law of small numbers) là gì?', back: 'Niềm tin sai rằng mẫu nhỏ cũng phản ánh tổng thể gần như mẫu lớn. Tversky và Kahneman thấy cả nhà nghiên cứu cũng mắc [[S-TK-14]]. Ví dụ: tung 10 lần, từ 7 sấp trở lên xảy ra khoảng 17% số lần.' },
  { id: 'tk-t4-05', topic: t4, front: 'Khoảng tin cậy 95% (confidence interval) nghĩa là gì, nói đúng cách?', back: 'Nếu lặp lại việc lấy mẫu và tính khoảng rất nhiều lần, khoảng 95% số khoảng sẽ chứa giá trị thật. Con số 95% thuộc về phương pháp, không thuộc về một khoảng cụ thể [[S-TK-02]] [[S-TK-04]].' },
  { id: 'tk-t4-06', topic: t4, front: 'Ba cách hiểu sai khoảng tin cậy hay gặp?', back: '(1) "95% khả năng giá trị thật nằm trong khoảng này" (cách nói phổ biến nhưng không đúng với cách khoảng được xây dựng); (2) "95% số người nằm trong khoảng"; (3) "khoảng đã tính cả mẫu lệch, đo sai". Hiểu sai rất phổ biến, kể cả ở nhà nghiên cứu [[S-TK-13]].' },
  { id: 'tk-t4-07', topic: t4, front: 'Khảo sát 1.000 người chọn ngẫu nhiên, tỉ lệ gần 50%: biên sai số (margin of error) khoảng bao nhiêu? Với 50 người, tỉ lệ 70%?', back: '1.000 người: khoảng ±3 điểm phần trăm. 50 người, 70%: khoảng ±13 điểm phần trăm (1,96 × căn(0,7 × 0,3 / 50) ≈ 0,127). Chỉ đúng khi mẫu ngẫu nhiên.' },
  { id: 'tk-t4-08', topic: t4, front: 'Trí tuệ đám đông (wisdom of crowds): Galton thấy gì, và cần điều kiện gì?', back: 'Trung vị của gần tám trăm lượt đoán cân nặng một con bò ở hội chợ rất gần cân nặng thật [[S-TK-10]]. Cần các ước đoán độc lập và không có lệch chung; không phải lần nào cũng đúng.' },

  // Bài 5
  { id: 'tk-t5-01', topic: t5, front: 'Giả thuyết không (null hypothesis) và giả thuyết đối (alternative hypothesis)?', back: 'Giả thuyết không: "không có gì đặc biệt" (không khác biệt, không tương quan). Giả thuyết đối: điều ta đang nghi. Kiểm định tạm giả sử giả thuyết không là đúng rồi xem dữ liệu có hiếm không.' },
  { id: 'tk-t5-02', topic: t5, front: 'Giá trị p (p-value) là gì?', back: 'Xác suất, tính khi giả sử giả thuyết không là đúng (và các giả định khác của cách tính cũng đúng), thu được kết quả ít nhất cũng xa như kết quả đã thấy [[S-TK-03]].' },
  { id: 'tk-t5-03', topic: t5, front: 'Giá trị p KHÔNG phải là gì? (nêu ba ý)', back: 'Không phải xác suất giả thuyết không là đúng [[S-TK-12]]; không đo độ lớn hay tầm quan trọng của hiệu ứng [[S-TK-03]]; p lớn hơn 0,05 không có nghĩa là "không có khác biệt" [[S-TK-04]].' },
  { id: 'tk-t5-04', topic: t5, front: 'Đồng xu cân đối tung 10 lần: khả năng từ 9 sấp trở lên? Tính cả hai phía?', back: 'Từ 9 sấp trở lên: 11 trên 1.024, khoảng 1,1%. Từ 9 sấp hoặc 9 ngửa trở lên: 22 trên 1.024, khoảng 2,1%. Đó là giá trị p một phía và hai phía.' },
  { id: 'tk-t5-05', topic: t5, front: 'Sai lầm loại I (Type I error) và sai lầm loại II (Type II error)?', back: 'Loại I: báo có hiệu ứng khi thực ra không có (dương tính giả, chuông báo cháy kêu nhầm). Loại II: bỏ sót một hiệu ứng có thật (chuông im khi có cháy).' },
  { id: 'tk-t5-06', topic: t5, front: 'Lực thống kê (statistical power) phụ thuộc vào gì? Ví dụ con số?', back: 'Độ lớn hiệu ứng, cỡ mẫu, mức ý nghĩa [[S-TK-05]]. Với d = 0,5 và mức 0,05: 20 người mỗi nhóm lực khoảng 33%; 64 người mỗi nhóm khoảng 80% (tính gần đúng).' },
  { id: 'tk-t5-07', topic: t5, front: '"Có ý nghĩa" ở nhóm A, "không có ý nghĩa" ở nhóm B: đã kết luận A khác B được chưa?', back: 'Chưa. Phải kiểm tra trực tiếp khác biệt giữa A và B; khác biệt ấy có thể không có ý nghĩa [[S-TK-15]].' },
  { id: 'tk-t5-08', topic: t5, front: 'Kiểm định t, kiểm định khi bình phương, phân tích phương sai (ANOVA) trả lời câu hỏi gì?', back: 'Kiểm định t: trung bình hai nhóm có khác nhau không. Khi bình phương: dữ liệu đếm theo loại, tỉ lệ có khác nhau hay hai biến phân loại có liên quan không. Phân tích phương sai: trung bình từ ba nhóm trở lên có khác nhau không.' },

  // Bài 6
  { id: 'tk-t6-01', topic: t6, front: 'd của Cohen (Cohen\'s d) tính thế nào? Ví dụ 54 và 50, độ lệch chuẩn 10?', back: 'Chênh lệch giữa hai trung bình chia cho độ lệch chuẩn: (54 − 50) / 10 = 0,4. Con số không phụ thuộc thang điểm.' },
  { id: 'tk-t6-02', topic: t6, front: 'Mốc nhỏ, vừa, lớn của Cohen?', back: 'd = 0,2; 0,5; 0,8 (r = 0,1; 0,3; 0,5). Là quy ước Cohen đề xuất [[S-TK-05]], không phải chuẩn tuyệt đối; lớn hay nhỏ còn tùy bối cảnh, chi phí, số người được áp dụng.' },
  { id: 'tk-t6-03', topic: t6, front: '"Có ý nghĩa thống kê" khác ý nghĩa thực tiễn (practical significance) thế nào?', back: 'Có ý nghĩa thống kê: khó giải thích chỉ bằng may rủi. Ý nghĩa thực tiễn: khác biệt đủ lớn để đáng quan tâm trong đời sống. Mẫu 10.000 người mỗi nhóm, chênh nửa điểm (d = 0,05) vẫn cho p ≈ 0,0004.' },
  { id: 'tk-t6-04', topic: t6, front: 'Nguy cơ từ 2 xuống 1 trên 1.000 người: giảm tương đối và giảm tuyệt đối?', back: 'Giảm nguy cơ tương đối: (2 − 1) / 2 = 50%. Giảm nguy cơ tuyệt đối: 1 trên 1.000, tức 0,1 điểm phần trăm. Nguy cơ tương đối dễ làm người đọc đánh giá quá cao lợi ích [[S-TK-06]].' },
  { id: 'tk-t6-05', topic: t6, front: 'Số người cần điều trị (number needed to treat) tính thế nào?', back: '1 chia cho mức giảm nguy cơ tuyệt đối. Từ 2 xuống 1 trên 1.000: 1 / 0,001 = 1.000 người. Con số không tự nói nên dùng hay không; quyết định cần bàn với chuyên gia.' },
  { id: 'tk-t6-06', topic: t6, front: 'Tần số tự nhiên (natural frequencies): ví dụ sàng lọc 1%, bắt đúng 90%, dương tính nhầm 9%?', back: 'Trong 1.000 người: 10 có vấn đề, 9 dương tính; 990 không có vấn đề, khoảng 89 dương tính nhầm. Dương tính tổng 98, chỉ 9 thật sự có vấn đề: khoảng 9%. Cách đếm người giúp suy luận đúng hơn [[S-TK-07]].' },
  { id: 'tk-t6-07', topic: t6, front: 'Đọc biểu đồ rừng (forest plot) thế nào?', back: 'Mỗi dòng là một nghiên cứu: ô vuông là ước lượng, gạch ngang là khoảng tin cậy. Đường dọc ở 0 là "không có hiệu ứng". Hình thoi dưới cùng là kết quả của phân tích gộp.' },
  { id: 'tk-t6-08', topic: t6, front: 'Năm câu hỏi nhanh khi gặp một con số trong tin?', back: 'So với cái gì? Tương đối hay tuyệt đối? Bao nhiêu người, chọn thế nào? Lớn cỡ nào (không chỉ "có ý nghĩa")? Ai đưa ra con số và được lợi gì (thông cáo hay phóng đại [[S-PP-19]])?' },
];
