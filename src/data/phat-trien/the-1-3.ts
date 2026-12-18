// Thẻ ghi nhớ (flashcard) Học phần 2, chủ đề 1–3. Cùng cấu trúc với src/data/nhap-mon-the.ts.
// topic là slug bài trong src/content/phat-trien/; có thể dùng [[S-PD-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t1 = '01-phat-trien-suot-doi-la-gi';
const t2 = '02-thai-ky-so-sinh-va-nhung-nam-dau';
const t3 = '03-tuoi-mam-non-va-tuoi-di-hoc';

export const cards: Card[] = [
  // Bài 1
  { id: 'pc1-1', topic: t1, front: 'Tâm lý học phát triển (developmental psychology) nghiên cứu gì?', back: 'Con người thay đổi và giữ ổn định thế nào qua các lứa tuổi, về cơ thể, nhận thức, cảm xúc và quan hệ xã hội [[S-PD-01]].' },
  { id: 'pc1-2', topic: t1, front: 'Năm ý chính của quan điểm phát triển suốt đời (Baltes)?', back: 'Kéo dài cả đời; nhiều chiều, nhiều hướng; có được có mất ở mọi lứa tuổi; có tính dẻo; gắn với bối cảnh lịch sử [[S-PD-02]].' },
  { id: 'pc1-3', topic: t1, front: 'Tính dẻo (plasticity) là gì?', back: 'Khả năng thay đổi của mỗi người trong những điều kiện khác nhau; có giới hạn thay đổi theo tuổi nhưng không mất đi ở tuổi nào [[S-PD-02]].' },
  { id: 'pc1-4', topic: t1, front: 'Bẩm sinh và môi trường (nature and nurture): câu hỏi nên đặt thế nào?', back: 'Không phải "do gen hay do nuôi dạy" mà "chúng phối hợp, đan vào nhau ra sao" (nhận định chung của giáo trình) [[S-PD-01]].' },
  { id: 'pc1-5', topic: t1, front: 'Bốn vòng chính trong mô hình sinh thái của Bronfenbrenner?', back: 'Vi hệ (nơi trẻ trực tiếp tiếp xúc), trung hệ (liên hệ giữa các vi hệ), ngoại hệ (nơi trẻ không tham gia nhưng ảnh hưởng tới trẻ), vĩ hệ (văn hóa, luật, kinh tế) [[S-PD-04]].' },
  { id: 'pc1-6', topic: t1, front: 'Thiết kế cắt ngang (cross-sectional) khác thiết kế theo dõi dọc (longitudinal) thế nào?', back: 'Cắt ngang: đo nhiều nhóm tuổi cùng lúc, nhanh nhưng lẫn khác biệt thế hệ. Theo dõi dọc: đo cùng nhóm người qua nhiều năm, tốn kém, có người bỏ cuộc. Hai thiết kế có thể cho kết quả khác nhau [[S-PD-19]].' },
  { id: 'pc1-7', topic: t1, front: 'Đoàn hệ (cohort) là gì?', back: 'Nhóm người sinh ra cùng giai đoạn, cùng trải qua những điều kiện lịch sử tương tự.' },
  { id: 'pc1-8', topic: t1, front: 'Các mốc tuổi: trẻ em, vị thành niên, người cao tuổi?', back: 'Trẻ em: dưới 16 (Luật Trẻ em 2016) [[S-PD-30]]; vị thành niên: 10–19 (WHO) [[S-ND-08]]; người cao tuổi: từ đủ 60 (Luật Người cao tuổi 2009) [[S-PD-29]]. Đều là quy ước.' },

  // Bài 2
  { id: 'pc2-1', topic: t2, front: 'Giao bóng – đỡ bóng (serve and return)?', back: 'Trẻ phát tín hiệu (nhìn, bập bẹ, chỉ tay), người lớn để ý và đáp lại; vòng qua lại giúp xây kết nối thần kinh, ngôn ngữ, kỹ năng xã hội [[S-PD-09]].' },
  { id: 'pc2-2', topic: t2, front: 'Giai đoạn cảm giác – vận động (sensorimotor stage) của Piaget?', back: 'Khoảng 0–2 tuổi: trẻ hiểu thế giới qua giác quan và hành động [[S-PD-05]].' },
  { id: 'pc2-3', topic: t2, front: 'Tính thường tồn của đối tượng (object permanence)?', back: 'Hiểu rằng đồ vật, con người vẫn tồn tại khi không nhìn thấy; trò ú òa chơi với ý này [[S-PD-05]].' },
  { id: 'pc2-4', topic: t2, front: 'Gắn bó (attachment) theo Bowlby?', back: 'Mối liên hệ cảm xúc bền chặt với người chăm sóc: trẻ tìm đến họ khi bất an và dùng họ làm chỗ dựa an toàn để khám phá [[S-ND-05]].' },
  { id: 'pc2-5', topic: t2, front: 'Thí nghiệm của Harlow cho thấy gì, và lưu ý gì?', back: 'Khỉ con bám "mẹ" vải hơn "mẹ" dây thép có sữa: an ủi tiếp xúc quan trọng hơn chỉ cho ăn. Ngày nay bị phê phán về đạo đức với động vật [[S-PD-07]].' },
  { id: 'pc2-6', topic: t2, front: 'Tình huống lạ (Strange Situation) là gì?', back: 'Quy trình nghiên cứu chuẩn hóa của Ainsworth và cộng sự để quan sát gắn bó ở trẻ khoảng 1 tuổi, chú ý cách trẻ phản ứng khi người chăm sóc quay lại [[S-ND-06]]. Không dùng để tự xếp loại con ở nhà.' },
  { id: 'pc2-7', topic: t2, front: 'Gắn bó qua các nền văn hóa: kết quả tổng hợp của van IJzendoorn và Kroonenberg?', back: 'Tỉ lệ các kiểu gắn bó khác nhau giữa các nước và cả giữa các nghiên cứu trong một nước [[S-PD-08]].' },
  { id: 'pc2-8', topic: t2, front: 'Hai giai đoạn đầu của Erikson?', back: 'Tin tưởng hay nghi ngờ (khoảng năm đầu); tự chủ hay xấu hổ, hoài nghi (khoảng 1–3 tuổi) [[S-ND-25]].' },
  { id: 'pc2-9', topic: t2, front: 'Nghe nhạc Mozart làm trẻ thông minh hơn: đúng hay sai?', back: 'Ngộ nhận phổ biến [[S-NM-13]]. Cùng nghe, cùng hát với con có thể vui, nhưng chiếc loa tự nó không làm trẻ thông minh hơn.' },

  // Bài 3
  { id: 'pc3-1', topic: t3, front: 'Giai đoạn tiền thao tác (preoperational stage)?', back: 'Khoảng 2–7 tuổi: dùng biểu tượng, chơi giả vờ; nhưng tập trung một chiều, chưa có bảo toàn, khó nhìn từ góc người khác [[S-PD-05]].' },
  { id: 'pc3-2', topic: t3, front: 'Bảo toàn (conservation) là gì?', back: 'Hiểu rằng lượng một thứ giữ nguyên khi hình dạng đổi, nếu không thêm bớt (ví dụ đổ sữa sang cốc cao hơn) [[S-PD-05]].' },
  { id: 'pc3-3', topic: t3, front: 'Giai đoạn thao tác cụ thể (concrete operational stage)?', back: 'Khoảng 7–11 tuổi: suy luận logic được với sự vật cụ thể, hiểu bảo toàn, sắp xếp, phân loại; còn khó với điều thuần trừu tượng [[S-PD-05]].' },
  { id: 'pc3-4', topic: t3, front: 'Phê bình chính với các giai đoạn của Piaget?', back: 'Trẻ thường làm được sớm hơn khi bài tập quen thuộc, dễ hiểu; giai đoạn chuyển dần; ít bàn tới văn hóa và người lớn (nhận định chung).' },
  { id: 'pc3-5', topic: t3, front: 'Vùng phát triển gần nhất (zone of proximal development)?', back: 'Khoảng giữa điều trẻ tự làm được và điều trẻ làm được khi có người giúp; dạy có ích nhất khi nhắm vào vùng này [[S-PD-06]].' },
  { id: 'pc3-6', topic: t3, front: 'Thuyết tâm trí (theory of mind) và bài tập niềm tin sai?', back: 'Hiểu người khác có mong muốn, niềm tin riêng, có thể sai. Bài tập niềm tin sai: nhân vật vắng mặt khi đồ bị chuyển, sẽ tìm ở đâu? [[S-PD-10]]' },
  { id: 'pc3-7', topic: t3, front: 'Ba kiểu nuôi dạy của Baumrind (1966)?', back: 'Độc đoán (yêu cầu cao, ít giải thích), dễ dãi (ấm áp, ít giới hạn), có thẩm quyền (giới hạn rõ kèm giải thích, lắng nghe). Mẫu chủ yếu ở Mỹ [[S-PD-11]].' },
  { id: 'pc3-8', topic: t3, front: 'Thí nghiệm kẹo dẻo được làm lại năm 2018 cho thấy gì?', back: 'Mối liên hệ giữa khả năng chờ đợi lúc nhỏ và kết quả về sau yếu hơn nhiều khi tính đến hoàn cảnh gia đình [[S-PD-12]].' },
  { id: 'pc3-9', topic: t3, front: 'Hai giai đoạn Erikson ở tuổi mẫu giáo và tiểu học?', back: 'Chủ động hay mặc cảm tội lỗi (mẫu giáo); siêng năng hay tự ti (tiểu học) [[S-ND-25]].' },
];
