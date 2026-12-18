// Thẻ ghi nhớ (flashcard) Học phần 3, chủ đề 4–6. Mặt trước là câu hỏi hoặc thuật ngữ, mặt sau là đáp án ngắn.
// topic là slug bài giảng trong src/content/sinh-hoc/; có thể dùng [[S-SH-xx]], [[S-NM-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t4 = '04-noi-tiet-va-phan-ung-cang-thang';
const t5 = '05-giac-ngu-va-nhip-sinh-hoc';
const t6 = '06-hoat-dong-than-kinh-cap-cao';

export const cards: Card[] = [
  // Bài 4
  { id: 'sh-t4-1', topic: t4, front: 'Hệ nội tiết (endocrine system) khác hệ thần kinh ở điểm nào?', back: 'Truyền tin bằng hormone qua máu: chậm hơn tín hiệu thần kinh nhưng lan rộng và kéo dài hơn (cách giáo trình thường trình bày, mức nhận định chung).' },
  { id: 'sh-t4-2', topic: t4, front: 'Ba bước của trục HPA (hypothalamic–pituitary–adrenal axis)?', back: 'Vùng dưới đồi tiết CRH → tuyến yên tiết ACTH → vỏ tuyến thượng thận tiết cortisol [[S-SH-16]] [[S-SH-18]].' },
  { id: 'sh-t4-3', topic: t4, front: 'Hai đường của phản ứng căng thẳng?', back: 'Đường nhanh: hệ giao cảm và adrenaline (vài giây). Đường chậm hơn: trục HPA và cortisol (vài chục phút) [[S-SH-16]] [[S-SH-18]].' },
  { id: 'sh-t4-4', topic: t4, front: 'Phản hồi âm (negative feedback) trong trục HPA là gì?', back: 'Khi cortisol đủ cao, nó báo ngược về vùng dưới đồi và tuyến yên để giảm tiết, giúp hệ thống trở về mức nền [[S-SH-16]].' },
  { id: 'sh-t4-5', topic: t4, front: '"Chiến hay chạy" (fight-or-flight) là của ai, dựa trên gì?', back: 'Walter Cannon, sách năm 1915 về thay đổi cơ thể khi đau, đói, sợ, giận; phần lớn thí nghiệm trên động vật [[S-SH-15]].' },
  { id: 'sh-t4-6', topic: t4, front: 'Ba giai đoạn của hội chứng thích nghi chung (Selye, 1936)?', back: 'Báo động, kháng cự, kiệt sức. Mô tả từ thí nghiệm trên chuột [[S-SH-14]].' },
  { id: 'sh-t4-7', topic: t4, front: '"Chăm sóc và kết bạn" (tend-and-befriend) là gì?', back: 'Đề xuất của Taylor và cộng sự (2000): ngoài chiến hay chạy, một kiểu phản ứng căng thẳng phổ biến (nhất là ở nữ) là che chở người phụ thuộc và tìm đến người khác. Là mô hình lý thuyết, phần cơ chế còn bàn luận [[S-SH-17]].' },
  { id: 'sh-t4-8', topic: t4, front: 'Theo Dickerson và Kemeny (2004), loại nhiệm vụ nào làm cortisol tăng nhiều nhất?', back: 'Nhiệm vụ vừa có mối đe dọa bị đánh giá về mặt xã hội vừa không kiểm soát được (phân tích gộp phòng thí nghiệm) [[S-SH-18]].' },
  { id: 'sh-t4-9', topic: t4, front: 'Tải allostatic (allostatic load)?', back: 'Cái giá cơ thể phải trả khi phản ứng căng thẳng bật lặp lại, không quen dần, không tắt được, hoặc phản ứng không đủ (McEwen) [[S-SH-16]].' },

  // Bài 5
  { id: 'sh-t5-1', topic: t5, front: 'Mô hình hai quá trình (two-process model) của giấc ngủ?', back: 'Áp lực ngủ tăng dần khi thức và giảm khi ngủ; đồng hồ sinh học tạo nhịp ngày đêm khoảng 24 giờ [[S-SH-21]].' },
  { id: 'sh-t5-2', topic: t5, front: 'NREM và REM khác nhau thế nào?', back: 'NREM gồm các giai đoạn từ nông đến sâu (sâu nhất là ngủ sóng chậm). REM: mắt đảo nhanh, điện não gần giống lúc thức, cơ thả lỏng, hay có mơ sống động [[S-SH-22]].' },
  { id: 'sh-t5-3', topic: t5, front: 'Một chu kỳ ngủ (sleep cycle) dài khoảng bao lâu? Phân bố trong đêm?', back: 'Khoảng 90 phút. Nửa đầu đêm nhiều ngủ sóng chậm, nửa sau nhiều REM [[S-SH-22]].' },
  { id: 'sh-t5-4', topic: t5, front: 'Người lớn nên ngủ bao lâu mỗi đêm?', back: 'Từ 7 giờ trở lên, đều đặn (tuyên bố đồng thuận 2015) [[S-SH-20]]. Trẻ em, tuổi teen cần nhiều hơn; khuyến nghị khác nhau theo tuổi [[S-SH-19]].' },
  { id: 'sh-t5-5', topic: t5, front: 'Vì sao tuổi teen hay ngủ muộn? ("cơn bão hoàn hảo")', back: 'Nhịp sinh học dịch muộn, áp lực ngủ tích chậm hơn, cộng bài vở, màn hình, tự quyết giờ ngủ và giờ học sớm (Carskadon) [[S-SH-21]].' },
  { id: 'sh-t5-6', topic: t5, front: 'Màn hình và giấc ngủ trẻ em: bằng chứng nói gì?', back: 'Dùng màn hình liên quan với ngủ muộn hơn và ngủ ít hơn; phần lớn nghiên cứu là tương quan, chưa chắc chiều nhân quả [[S-SH-27]].' },
  { id: 'sh-t5-7', topic: t5, front: 'Giấc ngủ giúp gì cho trí nhớ?', back: 'Ngủ sau khi học góp phần củng cố trí nhớ (memory consolidation); cơ chế "phát lại" trong ngủ sóng chậm một phần dựa trên nghiên cứu động vật [[S-SH-22]].' },
  { id: 'sh-t5-8', topic: t5, front: 'Hệ glymphatic (glymphatic system): đã biết đến đâu?', back: 'Ở chuột, khi ngủ chất thải (có beta-amyloid) được dọn khỏi não nhanh hơn. Ở người còn đang nghiên cứu [[S-SH-23]].' },
  { id: 'sh-t5-9', topic: t5, front: 'Dấu hiệu nào gợi ý ngưng thở khi ngủ, nên đi khám?', back: 'Ngáy to; ngừng thở, thở hắt khi ngủ; buồn ngủ nhiều ban ngày. Ở trẻ: tăng động, đái dầm, khó tập trung [[S-SH-26]].' },

  // Bài 6
  { id: 'sh-t6-1', topic: t6, front: 'Pavlov nhận giải Nobel năm nào, cho nghiên cứu gì?', back: 'Năm 1904, cho nghiên cứu về sinh lý tiêu hóa, không phải phản xạ có điều kiện [[S-SH-28]].' },
  { id: 'sh-t6-2', topic: t6, front: 'Phản xạ không điều kiện và phản xạ có điều kiện khác nhau thế nào?', back: 'Không điều kiện: bẩm sinh, chung cho loài. Có điều kiện: hình thành trong đời sống cá thể khi một kích thích báo trước kích thích không điều kiện; có thể mất đi [[S-SH-29]].' },
  { id: 'sh-t6-3', topic: t6, front: 'Hai quá trình thần kinh cơ bản theo Pavlov?', back: 'Hưng phấn (excitation) và ức chế (inhibition); ức chế là một quá trình chủ động, có thể học được [[S-SH-29]].' },
  { id: 'sh-t6-4', topic: t6, front: 'Ức chế ngoài và ức chế trong?', back: 'Ngoài (ức chế không điều kiện): kích thích lạ làm gián đoạn phản xạ, không cần học. Trong (ức chế có điều kiện): hình thành khi không được củng cố, như dập tắt, phân biệt [[S-SH-29]] [[S-NM-02]].' },
  { id: 'sh-t6-5', topic: t6, front: 'Tự phục hồi (spontaneous recovery)?', back: 'Phản xạ đã dập tắt, sau thời gian nghỉ, tự xuất hiện lại một phần; cho thấy dập tắt không xóa liên kết cũ [[S-SH-29]].' },
  { id: 'sh-t6-6', topic: t6, front: 'Khái quát (generalization) và phân biệt (discrimination)?', back: 'Khái quát: kích thích giống kích thích gốc cũng gây phản ứng. Phân biệt: chỉ phản ứng với kích thích gốc, nhờ chỉ củng cố kích thích gốc [[S-SH-29]].' },
  { id: 'sh-t6-7', topic: t6, front: 'Hai hệ thống tín hiệu (theo giáo trình tiếng Việt)?', back: 'Thứ nhất: kích thích trực tiếp từ sự vật, có ở người và động vật. Thứ hai: lời nói, chữ viết, "tín hiệu của tín hiệu", đặc trưng ở người [[S-NM-02]].' },
  { id: 'sh-t6-8', topic: t6, front: 'Kiểu hoạt động thần kinh: nên hiểu thế nào?', back: 'Giáo trình nêu bốn kiểu dựa trên cường độ, cân bằng, linh hoạt [[S-NM-02]]. Nay ít dùng trong nghiên cứu quốc tế; không dùng để xếp loại hay đoán số phận ai.' },
  { id: 'sh-t6-9', topic: t6, front: 'Động hình (dynamic stereotype)?', back: 'Hệ thống phản xạ có điều kiện nối tiếp theo trình tự ổn định, cơ sở sinh lý của thói quen, nếp sống; thay đổi được nhưng cần thời gian [[S-NM-02]].' },
];
