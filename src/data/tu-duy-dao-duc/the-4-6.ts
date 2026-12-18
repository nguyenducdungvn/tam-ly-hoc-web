// Thẻ ghi nhớ (flashcard) Học phần 6, chủ đề 4–6. Mặt trước là câu hỏi hoặc thuật ngữ, mặt sau là đáp án ngắn.
// topic là slug bài giảng trong src/content/tu-duy-dao-duc/; có thể dùng [[S-TD-xx]], [[S-PP-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có. Nhân vật, tin nhắn, trang web trong ví dụ đều là hư cấu.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t4 = '04-tin-sai-lech-va-mang-xa-hoi';
const t5 = '05-dao-duc-nghe-tam-ly';
const t6 = '06-dao-duc-khi-dung-tam-ly-hoc-trong-doi-song';

export const cards: Card[] = [
  // Bài 4
  { id: 'td-t4-01', topic: t4, front: 'Tin sai lệch (misinformation) khác tin sai có chủ đích (disinformation) ở đâu?', back: 'Tin sai lệch: thông tin không đúng hay gây hiểu lầm, dù người truyền có biết hay không; nhiều người chia sẻ vì tin thật lòng. Tin sai có chủ đích: được tạo ra hoặc lan truyền cố ý để lừa, kiếm tiền, gây ảnh hưởng.' },
  { id: 'td-t4-02', topic: t4, front: 'Vosoughi và cộng sự (2018) thấy gì? Phạm vi của kết quả?', back: 'Trên Twitter giai đoạn 2006–2017, tin sai lan xa hơn, nhanh hơn, rộng hơn tin đúng; tin sai thường mới lạ hơn; con người góp phần nhiều hơn bot [[S-TD-06]]. Một nghiên cứu, một nền tảng, một giai đoạn.' },
  { id: 'td-t4-03', topic: t4, front: 'Ảo tưởng sự thật (illusory truth effect) là gì?', back: 'Câu được lặp lại nhiều lần dễ được đánh giá là đúng hơn, dù không có thêm bằng chứng [[S-TD-09]]. "Nghe ai cũng nói" là lặp lại, không phải bằng chứng.' },
  { id: 'td-t4-04', topic: t4, front: 'Ảnh hưởng kéo dài của tin sai (continued influence effect) là gì?', back: 'Tin sai vẫn tiếp tục ảnh hưởng đến suy nghĩ sau khi đã được đính chính, kể cả khi người ta nhớ lời đính chính [[S-TD-14]].' },
  { id: 'td-t4-05', topic: t4, front: 'Hai điều giúp lời đính chính tin sai hiệu quả hơn (Lewandowsky và cộng sự, 2012)?', back: '(1) Đưa ra một lời giải thích thay thế để lấp chỗ trống; (2) cảnh báo trước khi người ta gặp tin sai [[S-TD-14]]. Chỉ nói "sai" thì để lại lỗ hổng.' },
  { id: 'td-t4-06', topic: t4, front: 'Tiêm chủng tâm lý (psychological inoculation) là gì?', back: 'Báo trước cho người ta các thủ thuật thao túng thường gặp (như cho xem video ngắn) để họ nhận ra thủ thuật tốt hơn khi gặp ngoài đời [[S-TD-07]]. Dạy thủ thuật, không sửa từng tin.' },
  { id: 'td-t4-07', topic: t4, front: 'Nhắc chú ý độ chính xác (accuracy prompt) là gì?', back: 'Nhắc người ta nghĩ về việc một tin có chính xác không; cách này làm giảm việc chia sẻ tin sai [[S-TD-08]]. Ví dụ tự nhắc: "Đúng không? Ai nói?"' },
  { id: 'td-t4-08', topic: t4, front: 'Đọc ngang (lateral reading) khác đọc dọc (vertical reading) thế nào?', back: 'Đọc dọc: đọc kỹ chính trang đó để đánh giá. Đọc ngang: rời trang, mở thẻ mới xem nơi khác nói gì về ai đứng sau trang; người kiểm chứng chuyên nghiệp làm vậy [[S-TD-10]].' },
  { id: 'td-t4-09', topic: t4, front: 'Bốn bước trước khi chia sẻ một tin (gợi ý của bài 4)?', back: 'Dừng (đang muốn chia sẻ ngay thì chờ); gọi tên thủ thuật (gây sốc, mượn danh khoa học, hối thúc, số đông); rời trang (đọc ngang); quyết định (không chắc thì không gửi).' },

  // Bài 5
  { id: 'td-t5-01', topic: t5, front: 'Năm nguyên tắc chung trong bộ quy tắc đạo đức của APA?', back: 'Làm lợi và tránh hại; trung thực và trách nhiệm; chính trực; công bằng; tôn trọng quyền và phẩm giá con người [[S-PP-12]].' },
  { id: 'td-t5-02', topic: t5, front: 'Làm lợi và tránh hại (beneficence and nonmaleficence)?', back: 'Cố gắng mang lại điều tốt cho người mình làm việc cùng và cẩn thận để không gây hại; khi lợi ích xung đột, tìm cách giảm thiệt hại nhiều nhất [[S-PP-12]].' },
  { id: 'td-t5-03', topic: t5, front: 'Tôn trọng quyền và phẩm giá con người (respect for people\'s rights and dignity)?', back: 'Tôn trọng giá trị của mỗi người, quyền riêng tư, quyền giữ bí mật, quyền tự quyết; cẩn thận hơn với người khó tự bảo vệ; tôn trọng khác biệt văn hóa, tuổi, giới [[S-PP-12]].' },
  { id: 'td-t5-04', topic: t5, front: 'Bảo mật (confidentiality) trong nghề tâm lý có giới hạn không?', back: 'Có. Bảo mật là nền móng của niềm tin, nhưng thường có ngoại lệ, ví dụ khi có nguy cơ nghiêm trọng gây hại cho chính người ấy hay người khác. Người làm nghề nói rõ giới hạn ngay từ đầu.' },
  { id: 'td-t5-05', topic: t5, front: 'Phạm vi năng lực (boundaries of competence) và chuyển gửi (referral)?', back: 'Chỉ làm những việc mình đã được đào tạo, giám sát, có kinh nghiệm phù hợp. Vấn đề vượt ra ngoài thì chuyển gửi đến chuyên gia phù hợp; đó là chăm sóc, không phải thoái thác.' },
  { id: 'td-t5-06', topic: t5, front: 'Quan hệ kép (multiple relationships) là gì? Vì sao nên tránh?', back: 'Vừa có vai trò chuyên môn vừa có vai trò khác (người nhà, bạn, đối tác) với cùng một người. Dễ mất khách quan, khó nói thật, khó kết thúc, dễ tổn thương kép.' },
  { id: 'td-t5-07', topic: t5, front: 'Ở Việt Nam, ai được hành nghề tâm lý lâm sàng?', back: 'Theo Luật Khám bệnh, chữa bệnh 2023, Điều 26 khoản 1, tâm lý lâm sàng là chức danh phải có giấy phép hành nghề [[S-UD-04]]. Tư vấn học đường có Thông tư 18/2025/TT-BGDĐT [[S-UD-05]].' },
  { id: 'td-t5-08', topic: t5, front: 'Ba chữ "không" của người tự học tâm lý với người thân?', back: 'Không chẩn đoán, không gán nhãn, không "trị liệu". Thay vào đó: có mặt, lắng nghe, mô tả hành vi và cảm xúc của mình thay vì dán nhãn, và đồng hành khi người ấy đi gặp chuyên gia.' },
  { id: 'td-t5-09', topic: t5, front: 'Nên dùng kết quả trắc nghiệm tâm lý trên mạng thế nào?', back: 'Như gợi ý để đi hỏi chuyên gia, không phải kết luận. Danh sách dấu hiệu viết đủ rộng thì ai cũng thấy mình trong đó (hiệu ứng Barnum [[S-TD-03]]).' },

  // Bài 6
  { id: 'td-t6-01', topic: t6, front: 'Thuyết phục (persuasion) khác thao túng (manipulation) thế nào?', back: 'Thuyết phục: lý lẽ, bằng chứng, thông tin thật, người kia vẫn tự quyết. Thao túng: lợi dụng điểm yếu trong cách ta suy nghĩ, che giấu thông tin, tạo áp lực giả, thường có lợi cho người tác động.' },
  { id: 'td-t6-02', topic: t6, front: 'Bốn câu hỏi phân biệt thuyết phục và thao túng?', back: 'Thông tin có thật không? Người kia có biết mình đang bị tác động không (còn hiệu quả nếu nói thẳng ra không)? Người kia có dễ nói "không" không? Ai được lợi?' },
  { id: 'td-t6-03', topic: t6, front: 'Cú hích (nudge) và kiến trúc lựa chọn (choice architecture)?', back: 'Cú hích: sắp xếp cách các lựa chọn hiện ra để người ta dễ chọn điều tốt cho họ mà vẫn tự do chọn khác [[S-TD-20]]. Kiến trúc lựa chọn: cách các lựa chọn được bày ra; không có cách bày nào trung lập.' },
  { id: 'td-t6-04', topic: t6, front: 'Mẫu thiết kế lừa (dark patterns) là gì? Ví dụ?', back: 'Thiết kế giao diện đẩy người dùng đến quyết định họ có thể không chọn nếu biết rõ. Ví dụ ghi nhận trên các trang mua sắm: đồng hồ đếm ngược giả, lời báo "chỉ còn 1 sản phẩm" [[S-TD-12]].' },
  { id: 'td-t6-05', topic: t6, front: 'Các ý chính trong khuyến cáo của APA (11/2025) về chatbot AI và ứng dụng chăm sóc tinh thần?', back: 'Không dựa vào chatbot thay trị liệu; tránh phụ thuộc; bảo vệ thông tin riêng; chatbot không được giả làm chuyên gia; bảo vệ trẻ em và người dễ tổn thương; nâng hiểu biết về AI [[S-TD-15]].' },
  { id: 'td-t6-06', topic: t6, front: 'Sáu nguyên tắc của WHO (2021) cho AI trong y tế?', back: 'Bảo vệ quyền tự quyết; vì sức khỏe, an toàn và lợi ích chung; minh bạch, giải thích được; có trách nhiệm; bao trùm, công bằng; đáp ứng và bền vững [[S-TD-16]].' },
  { id: 'td-t6-07', topic: t6, front: 'Bốn câu hỏi về riêng tư trước khi dùng một ứng dụng hay trắc nghiệm tâm lý?', back: 'Dữ liệu lưu ở đâu? Ai được đọc, có bị bán hay chia sẻ không? Có xóa được không? Bài "miễn phí" đòi gì (số điện thoại, ảnh, danh bạ)?' },
  { id: 'td-t6-08', topic: t6, front: 'Khi tâm sự với AI không đủ: nên làm gì?', back: 'Khi có ý nghĩ làm hại bản thân, buồn kéo dài, bị bạo lực hay bắt nạt: tìm người thật (người thân, thầy cô, chuyên gia [[S-ND-24]]). Nguy hiểm đến tính mạng: gọi 113 hoặc 115 [[S-ND-27]] [[S-ND-28]]; 111 là tổng đài bảo vệ trẻ em [[S-ND-26]].' },
];
