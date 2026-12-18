// Thẻ ghi nhớ (flashcard) Học phần 3 (Tâm lý học sinh học), chủ đề 1–3. Cùng cấu trúc với src/data/phat-trien/the-1-3.ts.
// topic là slug bài trong src/content/sinh-hoc/; có thể dùng [[S-SH-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t1 = '01-no-ron-va-tin-hieu-than-kinh';
const t2 = '02-he-than-kinh-va-cac-vung-nao';
const t3 = '03-nghien-cuu-nao-tinh-deo-gen-va-moi-truong';

export const cards: Card[] = [
  // Bài 1
  { id: 'sh-t1-1', topic: t1, front: 'Nơ-ron (neuron) và tế bào thần kinh đệm (glial cells) khác nhau thế nào?', back: 'Nơ-ron chuyên nhận, xử lý và truyền tín hiệu. Tế bào đệm nâng đỡ, nuôi dưỡng, dọn dẹp, bảo vệ, và một số loại tạo bao myelin [[S-NM-02]].' },
  { id: 'sh-t1-2', topic: t1, front: 'Não người có khoảng bao nhiêu nơ-ron? Tế bào đệm có "gấp mười lần" không?', back: 'Khoảng 86 tỉ nơ-ron (ước tính trung bình); số tế bào không phải nơ-ron xấp xỉ số nơ-ron, không phải gấp mười [[S-SH-02]] [[S-SH-03]].' },
  { id: 'sh-t1-3', topic: t1, front: 'Năm phần của một nơ-ron điển hình và việc của từng phần?', back: 'Đuôi gai: nhận. Thân tế bào: cộng dồn tín hiệu. Sợi trục: dẫn đi xa. Bao myelin: bọc giúp tín hiệu đi nhanh. Cúc tận cùng: giải phóng chất dẫn truyền [[S-NM-02]].' },
  { id: 'sh-t1-4', topic: t1, front: 'Điện thế hoạt động (action potential) là gì? Ai mô tả cơ chế của nó?', back: 'Đợt đảo chiều điện thế rất ngắn lan dọc sợi trục khi nơ-ron vượt ngưỡng. Hodgkin và Huxley mô tả bằng toán học năm 1952, đo trên sợi trục mực (động vật); giải Nobel 1963 [[S-SH-01]].' },
  { id: 'sh-t1-5', topic: t1, front: 'Nguyên tắc tất cả hoặc không (all-or-none)? Vậy cường độ kích thích được báo bằng gì?', back: 'Vượt ngưỡng thì phát xung đủ độ lớn, chưa tới ngưỡng thì không phát [[S-SH-01]]. Kích thích mạnh hơn làm xung dày hơn và nhiều nơ-ron cùng phát hơn.' },
  { id: 'sh-t1-6', topic: t1, front: 'Xi-náp (synapse) truyền tín hiệu thế nào?', back: 'Cúc tận cùng giải phóng chất dẫn truyền vào khe xi-náp; chất này gắn vào thụ thể của nơ-ron nhận, làm nó dễ phát xung hơn (kích thích) hoặc khó hơn (ức chế); sau đó bị phân hủy hoặc tái hấp thu [[S-NM-02]].' },
  { id: 'sh-t1-7', topic: t1, front: 'Glutamate và GABA: chất nào kích thích, chất nào ức chế?', back: 'Glutamate: chất dẫn truyền kích thích chính, tham gia học và nhớ. GABA: chất dẫn truyền ức chế chính, giúp "hãm" hoạt động [[S-NM-02]].' },
  { id: 'sh-t1-8', topic: t1, front: '"Trầm cảm do thiếu serotonin": hiểu thế nào cho đúng?', back: 'Giả thuyết đơn giản này không được bằng chứng ủng hộ nhất quán (có tranh luận) [[S-SH-04]]. Không có nghĩa thuốc vô ích; không tự ý ngừng hoặc đổi thuốc, hãy hỏi bác sĩ. Trầm cảm là tình trạng có thật, nên tìm giúp đỡ chuyên môn [[S-ND-24]].' },

  // Bài 2
  { id: 'sh-t2-1', topic: t2, front: 'Hệ thần kinh trung ương và ngoại biên gồm những gì?', back: 'Trung ương: não và tủy sống. Ngoại biên: các dây thần kinh nối trung ương với cơ thể, gồm hệ thần kinh cơ thể và hệ thần kinh tự chủ [[S-NM-02]].' },
  { id: 'sh-t2-2', topic: t2, front: 'Giao cảm (sympathetic) và đối giao cảm (parasympathetic) làm gì?', back: 'Giao cảm: chuẩn bị đối phó (tim nhanh, thở nhanh, tiêu hóa chậm). Đối giao cảm: nghỉ ngơi, hồi phục (tim chậm, tiêu hóa trở lại). Hai nhánh cùng hoạt động, cân bằng nhau [[S-NM-02]].' },
  { id: 'sh-t2-3', topic: t2, front: 'Thân não, tiểu não, vùng dưới đồi: mỗi phần nổi bật với việc gì?', back: 'Thân não: thở, nhịp tim, tỉnh táo. Tiểu não: phối hợp cử động, thăng bằng, học kỹ năng vận động. Vùng dưới đồi: đói, khát, thân nhiệt, nhịp ngủ thức, điều khiển nội tiết [[S-NM-02]].' },
  { id: 'sh-t2-4', topic: t2, front: 'Hồi hải mã (hippocampus) và hạch hạnh nhân (amygdala)?', back: 'Hồi hải mã: tạo ký ức mới, định hướng không gian. Hạch hạnh nhân: nhận ra điều đáng chú ý về cảm xúc, nhất là đe dọa. Gọi là "trung tâm sợ hãi" là nói quá gọn [[S-NM-02]].' },
  { id: 'sh-t2-5', topic: t2, front: 'Bốn thùy vỏ não và chức năng nổi bật?', back: 'Trán: lập kế hoạch, kiềm chế, vận động. Đỉnh: cảm giác thân thể, không gian. Thái dương: nghe, hiểu lời, nhận mặt, trí nhớ. Chẩm: thị giác. Nhưng mọi việc đều cần mạng nhiều vùng [[S-NM-02]].' },
  { id: 'sh-t2-6', topic: t2, front: 'Phineas Gage: điều có tư liệu và điều bị thêm thắt?', back: 'Tổn thương vỏ não trước trán do thanh sắt xuyên qua đầu [[S-SH-07]]. Nhiều chuyện về thay đổi tính cách bị phóng đại về sau; nguồn đáng tin nhất là bác sĩ Harlow; tư liệu gợi ý ông vẫn làm được việc về sau [[S-SH-33]].' },
  { id: 'sh-t2-7', topic: t2, front: 'Nghiên cứu não tách đôi (split-brain) cho thấy gì?', back: 'Ở người đã cắt thể chai để chữa động kinh, hai bán cầu có chuyên môn khác nhau; bán cầu trái hay "diễn giải" hợp lý cho hành động mà nó không gây ra (bộ diễn giải) [[S-SH-06]].' },
  { id: 'sh-t2-8', topic: t2, front: 'Có "người não trái" và "người não phải" không? Có "chỉ dùng 10% não" không?', back: 'Không. Nghiên cứu trên hơn một nghìn người không thấy ai thiên một bán cầu nói chung [[S-SH-05]]. "10% não" là ngộ nhận [[S-NM-13]]; cả hai vẫn phổ biến kể cả ở giáo viên [[S-SH-24]].' },

  // Bài 3
  { id: 'sh-t3-1', topic: t3, front: 'Bệnh nhân H.M. dạy ta điều gì về trí nhớ?', back: 'Sau khi cắt bỏ phần trong thùy thái dương hai bên (gồm phần lớn hồi hải mã), ông gần như không tạo được ký ức mới, trong khi vẫn nói chuyện bình thường và nhớ nhiều chuyện cũ [[S-SH-08]].' },
  { id: 'sh-t3-2', topic: t3, front: 'EEG và fMRI: mỗi phương pháp mạnh và yếu ở đâu?', back: 'EEG: ghi dao động điện trên da đầu, rất nhanh về thời gian, khó biết nguồn. fMRI: đo thay đổi máu giàu oxy, khá rõ vị trí, chậm và gián tiếp. Cả hai không đọc được ý nghĩ.' },
  { id: 'sh-t3-3', topic: t3, front: 'Ba điều cần nhớ khi đọc tin về hình chụp não?', back: 'Chủ yếu là tương quan, không phải nguyên nhân; một vùng tham gia nhiều việc; kết quả thường là trung bình nhóm, không nói về từng người.' },
  { id: 'sh-t3-4', topic: t3, front: 'Tính dẻo của não (neuroplasticity) là gì?', back: 'Khả năng hệ thần kinh thay đổi cấu trúc và cách hoạt động theo kinh nghiệm, học tập, tổn thương; còn ở mọi lứa tuổi nhưng có giới hạn [[S-SH-10]] [[S-SH-32]].' },
  { id: 'sh-t3-5', topic: t3, front: 'Tài xế taxi London và người tập tung hứng: hai nghiên cứu khác nhau ở thiết kế thế nào?', back: 'Taxi London: so sánh tương quan, mẫu nhỏ; hồi hải mã sau lớn hơn, càng lâu năm càng lớn [[S-SH-09]]. Tung hứng: thí nghiệm trước – sau có nhóm không tập; chất xám tăng rồi giảm khi ngừng tập [[S-SH-10]].' },
  { id: 'sh-t3-6', topic: t3, front: 'Tăng cường dài hạn (long-term potentiation, LTP)?', back: 'Sau kích thích lặp lại, xi-náp truyền tín hiệu mạnh hơn trong thời gian dài; phát hiện ở hồi hải mã thỏ (động vật) năm 1973; là cơ chế ứng viên cho việc học [[S-SH-25]].' },
  { id: 'sh-t3-7', topic: t3, front: 'Hệ số di truyền (heritability) nói về cái gì, KHÔNG nói về cái gì?', back: 'Nói về phần khác biệt giữa các người trong một quần thể, ở một môi trường, quy được cho khác biệt gen. Không nói bao nhiêu phần trăm đặc điểm của một người là do gen [[S-SH-12]].' },
  { id: 'sh-t3-8', topic: t3, front: 'Ba "định luật" di truyền hành vi của Turkheimer?', back: '(1) Mọi đặc điểm hành vi đều có phần di truyền. (2) Ảnh hưởng của việc lớn lên trong cùng gia đình thường nhỏ hơn ảnh hưởng của gen. (3) Một phần đáng kể khác biệt không giải thích được bằng gen hay gia đình [[S-SH-12]].' },
  { id: 'sh-t3-9', topic: t3, front: 'Có "gen trầm cảm" hay "gen nóng tính" không?', back: 'Không có một gen quyết định một tính cách. Các gen ứng viên kinh điển cho trầm cảm không được ủng hộ trên mẫu lớn [[S-SH-13]]; đặc điểm phức tạp liên quan rất nhiều gen nhỏ và môi trường [[S-SH-11]].' },
];
