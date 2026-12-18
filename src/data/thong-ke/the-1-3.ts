// Thẻ ghi nhớ (flashcard) Học phần 5 (Thống kê cho tâm lý học), chủ đề 1–3. Cùng cấu trúc với src/data/pp-nghien-cuu/the-1-3.ts.
// topic là slug bài trong src/content/thong-ke/; có thể dùng [[S-TK-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
// Số liệu trong thẻ là số giả để minh họa (đã tính lại), trừ khi có ghi nguồn.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t1 = '01-du-lieu-bien-va-bieu-do';
const t2 = '02-trung-tam-va-do-phan-tan';
const t3 = '03-tuong-quan-hoi-quy-va-nhung-cai-bay';

export const cards: Card[] = [
  // Bài 1
  { id: 'tk-t1-01', topic: t1, front: 'Thống kê mô tả (descriptive statistics) khác thống kê suy luận (inferential statistics) thế nào?', back: 'Mô tả: tóm tắt những gì đã đo bằng bảng, biểu đồ, vài con số. Suy luận: đi từ mẫu đến kết luận về tổng thể, kèm cho biết có thể sai đến đâu vì may rủi.' },
  { id: 'tk-t1-02', topic: t1, front: 'Biến định tính (categorical variable) và biến định lượng (quantitative variable)?', back: 'Định tính: giá trị là nhãn chia nhóm (quê quán, phương tiện đi học), không tính trung bình được. Định lượng: con số đo một lượng có nghĩa (giờ ngủ, thời gian phản ứng). Nối với bốn thang đo của Stevens [[S-PP-02]].' },
  { id: 'tk-t1-03', topic: t1, front: 'Tần số (frequency) và tần suất (relative frequency)?', back: 'Tần số: số lần một giá trị xuất hiện (8 em ngủ 7 tiếng). Tần suất: tần số chia tổng, thường viết phần trăm (8/20 = 40%). Tần suất giúp so các nhóm có cỡ khác nhau.' },
  { id: 'tk-t1-04', topic: t1, front: 'Biểu đồ cột (bar chart) khác biểu đồ tần suất (histogram) ở đâu?', back: 'Biểu đồ cột: nhóm của biến định tính, cột tách rời, đổi thứ tự được. Biểu đồ tần suất: biến định lượng chia khoảng, cột sát nhau, giữ thứ tự; hình dạng phụ thuộc cách chia khoảng.' },
  { id: 'tk-t1-05', topic: t1, front: 'Phân bố lệch phải là gì? Cho ví dụ.', back: 'Đuôi dài về phía số lớn: đa số giá trị vừa phải, một số ít rất cao. Ví dụ thường gặp: thu nhập. Tên độ lệch đặt theo phía cái đuôi, không theo phía cái đỉnh.' },
  { id: 'tk-t1-06', topic: t1, front: 'Phân bố hai đỉnh (bimodal distribution) gợi ý điều gì?', back: 'Thường là có hai nhóm khác nhau bị trộn chung. Nên tìm xem hai nhóm là ai và mô tả riêng, thay vì tóm cả hai bằng một con số trung bình.' },
  { id: 'tk-t1-07', topic: t1, front: 'Ba mẹo biểu đồ gây hiểu lầm thường gặp?', back: 'Trục dọc không bắt đầu từ 0 (50% và 52% trông như gấp đôi khi trục bắt đầu từ 48%); chọn khoảng thời gian có lợi; hình 3D hay hình biểu tượng phóng to cả hai chiều (gấp đôi chiều cao và chiều rộng thành gấp bốn diện tích).' },
  { id: 'tk-t1-08', topic: t1, front: 'Bộ tứ Anscombe và Datasaurus nhắc ta điều gì?', back: 'Nhiều bộ dữ liệu có cùng trung bình, độ phân tán, tương quan nhưng hình dạng khác hẳn [[S-TK-09]] [[S-TK-16]]. Một vài con số tóm tắt không thay được việc nhìn dữ liệu: hãy vẽ trước rồi mới tính.' },

  // Bài 2
  { id: 'tk-t2-01', topic: t2, front: 'Trung bình (mean), trung vị (median), yếu vị (mode)?', back: 'Trung bình: tổng chia số người. Trung vị: giá trị đứng giữa khi xếp thứ tự (số lượng chẵn thì lấy trung bình hai số giữa). Yếu vị: giá trị gặp nhiều nhất; dùng được cả với biến định tính.' },
  { id: 'tk-t2-02', topic: t2, front: 'Chín người lương 6, 7, 8, 8, 9, 10, 11, 12, 15 triệu, thêm một người 200 triệu: trung bình và trung vị đổi thế nào?', back: 'Trung bình từ khoảng 9,56 lên 28,6 (286 chia 10); trung vị chỉ từ 9 lên 9,5. Giá trị ngoại lai (outlier) kéo trung bình mạnh, trung vị gần như đứng yên. (Số giả.)' },
  { id: 'tk-t2-03', topic: t2, front: 'Khi nào trung vị mô tả "người điển hình" tốt hơn trung bình?', back: 'Khi phân bố lệch hoặc có giá trị ngoại lai, như thu nhập, giá nhà. Trung bình vẫn đúng khi câu hỏi là về tổng (trung bình nhân số người ra tổng).' },
  { id: 'tk-t2-04', topic: t2, front: 'Bốn bước tính độ lệch chuẩn (standard deviation) cho 4, 6, 7, 8, 10?', back: 'Trừ trung bình 7: −3, −1, 0, 1, 3. Bình phương: 9, 1, 0, 1, 9 (tổng 20). Chia 5: phương sai 4. Căn bậc hai: 2. (Chia cho n − 1 = 4 thì được khoảng 2,24.)' },
  { id: 'tk-t2-05', topic: t2, front: 'Quy tắc 68–95–99,7 (68–95–99.7 rule)?', back: 'Với phân bố chuẩn: khoảng 68% giá trị trong một độ lệch chuẩn quanh trung bình, 95% trong hai, 99,7% trong ba. Ví dụ số giả: trung bình 165 cm, độ lệch chuẩn 6 cm thì khoảng 95% từ 153 đến 177 cm. Chỉ gần đúng với dữ liệu thật.' },
  { id: 'tk-t2-06', topic: t2, front: 'Tính điểm z (z-score): 8 điểm ở lớp có trung bình 6,5 và độ lệch chuẩn 1,5?', back: 'z = (8 − 6,5) / 1,5 = 1: cao hơn trung bình lớp một độ lệch chuẩn. Điểm z giúp so các thang khác nhau, nhưng chỉ nói về vị trí so với nhóm được dùng để so.' },
  { id: 'tk-t2-07', topic: t2, front: 'Bách phân vị (percentile) 84 nghĩa là gì? Liên hệ với điểm z?', back: 'Khoảng 84% người trong nhóm so sánh thấp hơn hoặc bằng. Với phân bố chuẩn, z = 1 ứng với khoảng bách phân vị 84 (50 + 34). Bách phân vị không phải phần trăm câu làm đúng.' },
  { id: 'tk-t2-08', topic: t2, front: 'Điểm chuẩn hóa (standardized score) của trắc nghiệm: nên hỏi gì?', back: 'Điểm thô được đổi theo một nhóm chuẩn sang thang có trung bình và độ lệch chuẩn định sẵn (nhiều trắc nghiệm trí tuệ dùng 100 và 15, nên 115 là z = 1). Hỏi: nhóm chuẩn là ai, có phù hợp với người Việt hôm nay không [[S-NM-11]]?' },

  // Bài 3
  { id: 'tk-t3-01', topic: t3, front: 'r = −0,7 hay r = +0,4 chặt chẽ hơn? Vì sao?', back: 'r = −0,7. Dấu cho biết chiều, độ lớn khi bỏ dấu cho biết mức chặt chẽ. r chỉ đo quan hệ theo đường thẳng; luôn nhìn biểu đồ phân tán trước khi tin vào r [[S-TK-09]].' },
  { id: 'tk-t3-02', topic: t3, front: 'Hệ số xác định (coefficient of determination) r² với r = 0,5?', back: 'r² = 0,25: ở mức cả nhóm, khoảng một phần tư độ biến thiên của một biến đi cùng biến kia theo đường thẳng. Không nói về từng người, không nói về nhân quả.' },
  { id: 'tk-t3-03', topic: t3, front: 'Điểm z dự đoán theo đường hồi quy (regression line) khi r = 0,5 và z gốc = 2?', back: 'z dự đoán = r × z gốc = 0,5 × 2 = 1: vẫn trên trung bình nhưng gần trung bình hơn. Chỉ khi r = 1 dự đoán mới cực đoan bằng điểm gốc.' },
  { id: 'tk-t3-04', topic: t3, front: 'Hồi quy về trung bình (regression to the mean) là gì? Ai đặt tên?', back: 'Khi hai lần đo không tương quan hoàn toàn, những giá trị cực đoan ở lần đầu thường gần trung bình hơn ở lần sau, dù không có gì thay đổi. Galton đặt tên khi nghiên cứu chiều cao cha mẹ và con (1886) [[S-TK-11]].' },
  { id: 'tk-t3-05', topic: t3, front: 'Vì sao nhóm điểm cao nhất lần thi một thường tụt ở lần hai?', back: 'Điểm = năng lực + may rủi. Nhóm cao nhất thường có cả năng lực lẫn vận may; vận may không lặp lại nên, tính trung bình, lần hai gần trung bình hơn. Phần may rủi càng lớn, hồi quy càng mạnh.' },
  { id: 'tk-t3-06', topic: t3, front: 'Ví dụ khen chê người tập bay dạy gì?', back: 'Khen lần hạ cánh rất êm thì lần sau thường kém hơn, chê lần rất tồi thì lần sau thường khá hơn; người hướng dẫn tưởng chê có ích, khen có hại. Tversky và Kahneman giải thích bằng hồi quy về trung bình [[S-UD-03]]; người ta hay dự đoán bỏ qua hồi quy [[S-TK-01]].' },
  { id: 'tk-t3-07', topic: t3, front: 'Nghịch lý Simpson (Simpson\'s paradox) qua số liệu Berkeley?', back: 'Gộp toàn trường: nam được nhận với tỉ lệ cao hơn nữ. Tách theo khoa: chênh lệch không còn hoặc đảo chiều, vì nữ nộp nhiều hơn vào các khoa khó được nhận [[S-TK-08]]. Khoa là biến thứ ba.' },
  { id: 'tk-t3-08', topic: t3, front: 'Giới hạn khoảng (restriction of range) làm tương quan thay đổi thế nào?', back: 'Chỉ nhìn một khoảng hẹp (ví dụ chỉ người đã trúng tuyển) làm tương quan trông yếu hơn so với cả tổng thể. Số giả: mười người r khoảng 0,84; giữ bốn người x cao nhất thì r bằng 0.' },
];
