// Thẻ ghi nhớ (flashcard) Học phần 2, chủ đề 4–6. Mặt trước là câu hỏi hoặc thuật ngữ, mặt sau là đáp án ngắn.
// topic là slug bài giảng trong src/content/phat-trien/; có thể dùng [[S-PD-xx]] ở mặt sau.
// id của thẻ là khóa trong lịch ôn đã lưu, đừng đổi id của thẻ đã có.
export interface Card {
  id: string;
  topic: string;
  front: string;
  back: string;
}

const t4 = '04-tuoi-vi-thanh-nien';
const t5 = '05-tuoi-truong-thanh';
const t6 = '06-tuoi-gia-va-cuoi-doi';

export const cards: Card[] = [
  // Bài 4
  { id: 'pc4-1', topic: t4, front: 'Vị thành niên (adolescence) theo WHO là độ tuổi nào? Luật Trẻ em Việt Nam gọi ai là trẻ em?', back: 'WHO: 10–19 tuổi [[S-ND-08]]. Luật Trẻ em 2016: người dưới 16 tuổi [[S-PD-30]]. Mốc tuổi là quy ước, không phải ranh giới sinh học.' },
  { id: 'pc4-2', topic: t4, front: 'Vì sao tuổi vị thành niên được bàn như một giai đoạn nhạy cảm (sensitive period) với bối cảnh xã hội?', back: 'Tổng quan của Blakemore và Mills tổng hợp bằng chứng rằng não tuổi này đặc biệt nhạy với bối cảnh xã hội, nhất là bạn bè [[S-PD-14]].' },
  { id: 'pc4-3', topic: t4, front: 'Căng thẳng nổi bật của tuổi vị thành niên theo Erikson?', back: 'Bản sắc và mơ hồ vai trò (identity vs. role confusion) [[S-ND-25]]. Một thời gian chưa rõ ràng, thử nhiều vai, là bình thường.' },
  { id: 'pc4-4', topic: t4, front: 'Hai chiều trong mô hình trạng thái bản sắc của Marcia?', back: 'Khám phá (exploration) và cam kết (commitment) [[S-PD-13]].' },
  { id: 'pc4-5', topic: t4, front: 'Bốn trạng thái bản sắc của Marcia?', back: 'Đạt bản sắc (đã khám phá, đã cam kết); trì hoãn (đang khám phá, chưa cam kết); tiếp nhận sẵn (cam kết, chưa khám phá); bản sắc khuếch tán (chưa khám phá, chưa cam kết) [[S-PD-13]].' },
  { id: 'pc4-6', topic: t4, front: 'Ba nhu cầu tâm lý cơ bản theo thuyết tự quyết (self-determination theory)?', back: 'Tự chủ (autonomy), năng lực (competence), gắn kết (relatedness) [[S-ND-10]].' },
  { id: 'pc4-7', topic: t4, front: 'Hỗ trợ tự chủ (autonomy support) khác buông lỏng ở chỗ nào?', back: 'Vẫn có giới hạn, nhưng giới hạn được giải thích, quan điểm của con được lắng nghe và con được tham gia quyết định [[S-ND-10]].' },
  { id: 'pc4-8', topic: t4, front: 'Mạng xã hội và sức khỏe tinh thần tuổi teen: nên tóm tắt bằng chứng thế nào?', back: 'Còn tranh cãi. Một phân tích lớn thấy mối liên hệ trung bình rất nhỏ [[S-PD-15]]; dữ liệu chủ yếu tương quan, không cho phép nói chắc "hủy hoại" hay "vô hại".' },

  // Bài 5
  { id: 'pc5-1', topic: t5, front: 'Trưởng thành mới nổi (emerging adulthood) là gì?', back: 'Khái niệm của Arnett: quãng cuối tuổi teen đến khoảng hai mươi mấy, khám phá trong tình yêu, công việc, thế giới quan [[S-ND-11]]. Chủ yếu dựa trên nước công nghiệp, còn tranh luận về tính phổ quát.' },
  { id: 'pc5-2', topic: t5, front: 'Hai căng thẳng của tuổi trưởng thành theo Erikson?', back: 'Gần gũi và cô lập (intimacy vs. isolation); sáng tạo và trì trệ (generativity vs. stagnation) [[S-ND-25]].' },
  { id: 'pc5-3', topic: t5, front: '"Sáng tạo" (generativity) trong mô hình Erikson nghĩa là gì?', back: 'Chăm lo cho thế hệ sau và đóng góp vượt ra ngoài bản thân: nuôi dạy con cháu, kèm người trẻ, làm việc có ích cho cộng đồng [[S-ND-25]].' },
  { id: 'pc5-4', topic: t5, front: 'Hazan và Shaver (1987) đề xuất gì?', back: 'Nhìn tình yêu lãng mạn ở người lớn như một quá trình gắn bó [[S-ND-07]]. Ý này còn được bàn luận; không dùng để dán nhãn người yêu.' },
  { id: 'pc5-5', topic: t5, front: 'Nhân cách có "đóng khung" sau tuổi 30 không?', back: 'Không. Phân tích tổng hợp của Roberts và cộng sự: trung bình vẫn thay đổi ở tuổi trưởng thành, theo hướng chín chắn hơn [[S-PD-16]].' },
  { id: 'pc5-6', topic: t5, front: 'Trí tuệ linh hoạt (fluid) khác trí tuệ kết tinh (crystallized) thế nào?', back: 'Linh hoạt: suy luận, giải quyết vấn đề mới. Kết tinh: vốn hiểu biết, từ ngữ, kinh nghiệm tích lũy. Hai loại đi theo hai xu hướng khác nhau khi tuổi tăng [[S-PD-18]].' },
  { id: 'pc5-7', topic: t5, front: 'Nghiên cứu Seattle của Schaie nhắc ta điều gì về cách nghiên cứu?', back: 'Kết quả cắt ngang và theo dõi dọc về trí tuệ người lớn có thể khác nhau; cắt ngang dễ lẫn khác biệt thế hệ với khác biệt do tuổi [[S-PD-19]].' },
  { id: 'pc5-8', topic: t5, front: '"Khủng hoảng tuổi trung niên" có phải tất yếu?', back: 'Không. Tổng quan của Lachman: không phải ai cũng trải qua [[S-PD-17]]. Đây là ngộ nhận phổ biến [[S-NM-13]].' },

  // Bài 6
  { id: 'pc6-1', topic: t6, front: 'Người cao tuổi theo luật Việt Nam là ai?', back: 'Công dân Việt Nam từ đủ 60 tuổi trở lên (Luật Người cao tuổi 2009) [[S-PD-29]].' },
  { id: 'pc6-2', topic: t6, front: 'WHO nói gì về sự đa dạng ở người cao tuổi?', back: 'Người cao tuổi rất khác nhau; phần lớn khác biệt do môi trường sống và đặc điểm cá nhân [[S-PD-28]]. Không có "người già điển hình".' },
  { id: 'pc6-3', topic: t6, front: 'Lão hóa nhận thức bình thường (normal cognitive aging): mọi chức năng đều giảm?', back: 'Không. Một số chức năng có xu hướng giảm, một số khác được giữ khá tốt [[S-ND-12]].' },
  { id: 'pc6-4', topic: t6, front: 'Sa sút trí tuệ (dementia) có phải tất yếu của tuổi già?', back: 'Không. WHO: phổ biến hơn sau 65 tuổi nhưng không phải hệ quả tất yếu của lão hóa [[S-ND-13]]. Quên ảnh hưởng sinh hoạt thì nên đi khám.' },
  { id: 'pc6-5', topic: t6, front: 'Thuyết chọn lọc cảm xúc – xã hội (socioemotional selectivity theory)?', back: 'Khi thấy thời gian phía trước có hạn, người ta ưu tiên mục tiêu và quan hệ giàu ý nghĩa cảm xúc [[S-ND-15]].' },
  { id: 'pc6-6', topic: t6, front: 'Hiệu ứng tích cực (positivity effect)?', back: 'Người cao tuổi có xu hướng chú ý và ghi nhớ thông tin tích cực nhiều hơn so với người trẻ [[S-PD-20]]. Là xu hướng nhóm.' },
  { id: 'pc6-7', topic: t6, front: 'Ba thành phần của mô hình SOC (Baltes và Baltes)?', back: 'Chọn lọc (selection), tối ưu (optimization), bù trừ (compensation) [[S-PD-03]].' },
  { id: 'pc6-8', topic: t6, front: 'Định kiến theo tuổi (ageism) theo WHO?', back: 'Khuôn mẫu, định kiến và phân biệt đối xử với người khác hoặc với chính mình dựa trên tuổi [[S-ND-14]].' },
  { id: 'pc6-9', topic: t6, front: '"Năm giai đoạn đau buồn" có phải trình tự bắt buộc?', back: 'Không. Không được bằng chứng ủng hộ như một trình tự bắt buộc [[S-PD-22]].' },
  { id: 'pc6-10', topic: t6, front: 'Mô hình hai quá trình (dual process model) khi mất người thân?', back: 'Người đau buồn dao động qua lại giữa hướng về mất mát và hướng về khôi phục; cả hai đều cần [[S-PD-21]].' },
  { id: 'pc6-11', topic: t6, front: 'Bonanno (2004) nhắc điều gì về khả năng phục hồi (resilience)?', back: 'Ta có thể đã đánh giá thấp khả năng phục hồi: nhiều người vẫn giữ được hoạt động tương đối ổn định sau mất mát [[S-PD-23]].' },
  { id: 'pc6-12', topic: t6, front: 'Hồi tưởng (reminiscence) có luôn dễ chịu không?', back: 'Không. Hồi tưởng có nhiều chức năng; có thể đem niềm vui nhưng cũng khơi nỗi buồn, nên để người kể chọn chuyện và dừng khi mệt [[S-PD-25]]; Butler (1963) xem nhìn lại cuộc đời là quá trình tự nhiên [[S-PD-24]].' },
];
