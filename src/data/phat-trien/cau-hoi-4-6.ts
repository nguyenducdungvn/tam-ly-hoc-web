// Câu tự kiểm tra Học phần 2, chủ đề 4–6. Mỗi chủ đề >= 5 câu, >= 2 câu tình huống (kind 'th').
// topic là slug bài giảng trong src/content/phat-trien/. Đáp án: chỉ số (0 = A) trong options.
// Có thể dùng [[S-PD-xx]], [[S-ND-xx]] trong giải thích.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t4 = '04-tuoi-vi-thanh-nien';
const t5 = '05-tuoi-truong-thanh';
const t6 = '06-tuoi-gia-va-cuoi-doi';

export const questions: Question[] = [
  // ===== Bài 4: Tuổi vị thành niên =====
  {
    id: 'pq4-1', topic: t4, kind: 'kt',
    q: 'Theo Tổ chức Y tế Thế giới (WHO), tuổi vị thành niên là khoảng nào?',
    options: [
      'Từ 10 đến 19 tuổi, theo quy ước của WHO.',
      'Từ 13 đến 18 tuổi, tức là từ khi vào cấp hai đến hết cấp ba.',
      'Dưới 16 tuổi, giống hệt định nghĩa trẻ em trong luật Việt Nam.',
      'Từ 12 đến 25 tuổi.',
    ],
    answer: 0,
    explain: 'WHO định nghĩa vị thành niên là 10–19 tuổi [[S-ND-08]]. Luật Trẻ em 2016 của Việt Nam gọi người dưới 16 tuổi là trẻ em [[S-PD-30]]: hai mốc khác nhau vì phục vụ mục đích khác nhau. Khoảng 12–25 tuổi không phải định nghĩa của WHO.',
  },
  {
    id: 'pq4-2', topic: t4, kind: 'kt',
    q: 'Marcia mô tả bốn trạng thái bản sắc dựa trên hai chiều nào?',
    options: [
      'Cảm xúc và lý trí của người trẻ khi ra các quyết định quan trọng.',
      'Khám phá các lựa chọn và cam kết với một lựa chọn.',
      'Mức độ nghe lời cha mẹ và mức độ chịu ảnh hưởng của bạn bè.',
      'Dậy thì sớm hay muộn.',
    ],
    answer: 1,
    explain: 'Marcia (1966) chia trạng thái bản sắc theo hai chiều: đã khám phá các lựa chọn hay chưa, và đã cam kết với một lựa chọn hay chưa [[S-PD-13]]. Kết hợp lại được bốn trạng thái: đạt bản sắc, trì hoãn, tiếp nhận sẵn, bản sắc khuếch tán.',
  },
  {
    id: 'pq4-3', topic: t4, kind: 'th',
    q: 'Một bạn lớp 9 nói chắc chắn sẽ thi ngành y "vì cả nhà ai cũng làm y", nhưng chưa từng tự tìm hiểu nghề y hằng ngày ra sao và chưa từng nghĩ đến lựa chọn khác. Theo mô hình của Marcia, cách mô tả nào gần nhất?',
    options: [
      'Đạt bản sắc.',
      'Trì hoãn (moratorium).',
      'Tiếp nhận sẵn (foreclosure).',
      'Bản sắc khuếch tán.',
    ],
    answer: 2,
    explain: 'Đã cam kết nhưng chưa qua khám phá là "tiếp nhận sẵn" [[S-PD-13]]. Lưu ý: đây là công cụ để hiểu, không phải nhãn để chấm người khác; nối nghề gia đình có thể là lựa chọn hợp lý, điều đáng hỏi là bạn ấy đã có cơ hội tự cân nhắc chưa. Trạng thái cũng có thể thay đổi theo thời gian.',
  },
  {
    id: 'pq4-4', topic: t4, kind: 'th',
    q: 'Con 16 tuổi xin đi sinh nhật bạn đến khuya. Câu nào của mẹ gần nhất với "hỗ trợ tự chủ" theo thuyết tự quyết?',
    options: [
      '"Mười giờ phải có mặt ở nhà, không bàn cãi, bố mẹ nói là vì tốt cho con thôi."',
      '"Tùy con, con lớn rồi thì tự biết lo cho mình, mẹ không hỏi đến nữa."',
      '"Về muộn là mẹ thu điện thoại."',
      '"Mẹ lo đường về khuya. Con thấy mấy giờ là hợp lý?"',
    ],
    answer: 3,
    explain: 'Hỗ trợ tự chủ là giải thích lý do, lắng nghe quan điểm của con và cho con tham gia quyết định trong giới hạn an toàn [[S-ND-10]]. Câu đầu và câu thứ ba là kiểm soát; câu thứ hai là buông lỏng, không phải hỗ trợ tự chủ.',
  },
  {
    id: 'pq4-5', topic: t4, kind: 'kt',
    q: 'Nghiên cứu của Orben và Przybylski (2019) về công nghệ số và sức khỏe tinh thần của thanh thiếu niên nên được tóm tắt thế nào cho đúng?',
    options: [
      'Có mối liên hệ trung bình rất nhỏ; chủ đề còn tranh cãi.',
      'Đã chứng minh mạng xã hội là nguyên nhân chính gây trầm cảm ở hầu hết thanh thiếu niên.',
      'Không có liên hệ nào cả.',
      'Chỉ có hại với các em dưới 13 tuổi, còn từ 13 tuổi trở lên thì vô hại.',
    ],
    answer: 0,
    explain: 'Nghiên cứu thấy mối liên hệ trung bình rất nhỏ [[S-PD-15]]; giới nghiên cứu vẫn tranh luận về cách đo và diễn giải. Dữ liệu chủ yếu là tương quan, nên không cho phép kết luận "gây ra"; nói chắc "hủy hoại" hay "vô hại" đều vượt quá bằng chứng.',
  },
  {
    id: 'pq4-6', topic: t4, kind: 'th',
    q: 'Cậu con 14 tuổi không bận tâm bố nghĩ gì về kiểu tóc mới, nhưng một lời chê của bạn cùng lớp khiến cậu buồn cả tuần. Cách hiểu nào phù hợp nhất với bài học?',
    options: [
      'Con đang nổi loạn chống lại bố mẹ, cần xử lý thật nghiêm.',
      'Tuổi này đặc biệt nhạy với bạn bè và bối cảnh xã hội.',
      'Đây là dấu hiệu con có vấn đề tâm lý, cần được chẩn đoán ngay.',
      'Não con chưa phát triển nên con không thể suy nghĩ đúng đắn được.',
    ],
    answer: 1,
    explain: 'Tổng quan của Blakemore và Mills cho thấy não tuổi vị thành niên đặc biệt nhạy với bối cảnh xã hội và bạn bè [[S-PD-14]]. Đây là đặc điểm phát triển, không phải "vấn đề" hay "nổi loạn"; và kết quả ở mức nhóm không cho phép kết luận con "không biết nghĩ".',
  },

  // ===== Bài 5: Tuổi trưởng thành =====
  {
    id: 'pq5-1', topic: t5, kind: 'kt',
    q: 'Mô tả nào đúng nhất về khái niệm "trưởng thành mới nổi" (emerging adulthood) của Arnett?',
    options: [
      'Một giai đoạn phổ quát mà người trẻ ở mọi nền văn hóa, mọi hoàn cảnh đều trải qua giống hệt nhau.',
      'Giai đoạn khủng hoảng bắt buộc mà ai cũng phải trải qua trước khi lập gia đình.',
      'Quãng cuối tuổi teen đến khoảng hai mươi mấy, nhiều khám phá; dựa chủ yếu trên nước công nghiệp.',
      'Tên gọi khác của tuổi vị thành niên theo định nghĩa của WHO.',
    ],
    answer: 2,
    explain: 'Arnett (2000) đề xuất trưởng thành mới nổi là quãng khám phá bản sắc trong tình yêu, công việc, thế giới quan [[S-ND-11]]. Khái niệm chủ yếu dựa trên các nước công nghiệp và còn tranh luận về tính phổ quát; học phần chưa có nguồn riêng cho Việt Nam.',
  },
  {
    id: 'pq5-2', topic: t5, kind: 'kt',
    q: 'Phân tích tổng hợp của Roberts, Walton và Viechtbauer (2006) cho thấy gì về nhân cách ở tuổi trưởng thành?',
    options: [
      'Nhân cách cố định hẳn sau tuổi 30.',
      'Nhân cách chỉ thay đổi ở tuổi vị thành niên, sau đó gần như đứng yên suốt đời.',
      'Ai cũng thay đổi giống hệt nhau theo tuổi, không có khác biệt cá nhân nào.',
      'Trung bình vẫn thay đổi ở tuổi trưởng thành, theo hướng chín chắn hơn.',
    ],
    answer: 3,
    explain: 'Phân tích tổng hợp các nghiên cứu theo dõi dọc cho thấy nhân cách vẫn thay đổi ở tuổi trưởng thành, kể cả sau 30, và trung bình theo hướng chín chắn hơn [[S-PD-16]]. "Trung bình" nghĩa là xu hướng của nhóm, không phải ai cũng đổi giống nhau.',
  },
  {
    id: 'pq5-3', topic: t5, kind: 'th',
    q: 'Ông 72 tuổi mất khá lâu mới quen một ứng dụng điện thoại mới, nhưng chỉ nghe hai câu là hiểu ngay chuyện giận nhau trong họ và biết nên nói với ai trước. Khái niệm nào giúp giải thích?',
    options: [
      'Trí tuệ linh hoạt và kết tinh đi theo hai xu hướng khác nhau.',
      'Người già kém hơn người trẻ về mọi mặt của trí tuệ, chỉ là ông giấu được.',
      'Ông đang bị sa sút trí tuệ nên cần được chẩn đoán ngay lập tức.',
      'Hiệu ứng tích cực trong trí nhớ.',
    ],
    answer: 0,
    explain: 'Học cái mới, suy luận trong tình huống lạ gần với trí tuệ linh hoạt; vốn hiểu biết và kinh nghiệm gần với trí tuệ kết tinh. Hai loại này đi theo hai xu hướng khác nhau khi tuổi tăng [[S-PD-18]]. Chậm học ứng dụng mới không phải dấu hiệu sa sút trí tuệ [[S-ND-13]].',
  },
  {
    id: 'pq5-4', topic: t5, kind: 'th',
    q: 'Chú 46 tuổi phải đổi việc sau khi công ty giải thể, mấy tháng nay hay trầm ngâm. Người nhà bảo: "Khủng hoảng tuổi trung niên rồi, ai cũng thế." Nhận xét nào phù hợp với bài học?',
    options: [
      'Đúng vậy, ai đến tuổi trung niên cũng có khủng hoảng, chỉ cần chờ nó tự qua.',
      'Khủng hoảng tuổi trung niên không phải ai cũng trải qua; nên nhìn vào biến cố thật.',
      'Đó là dấu hiệu nhân cách của chú đã đóng khung, không thể thay đổi được nữa.',
      'Chú đang ở giai đoạn gần gũi và cô lập của Erikson nên mới như vậy.',
    ],
    answer: 1,
    explain: 'Tổng quan của Lachman cho thấy "khủng hoảng tuổi trung niên" không phải điều ai cũng trải qua [[S-PD-17]]. Mất việc là biến cố có thể đến ở mọi tuổi; gọi nó là "khủng hoảng tuổi trung niên" dễ bỏ qua nguyên nhân thật. Nếu buồn kéo dài ảnh hưởng sinh hoạt thì nên tìm giúp đỡ chuyên môn [[S-ND-24]].',
  },
  {
    id: 'pq5-5', topic: t5, kind: 'kt',
    q: 'Nghiên cứu theo dõi dọc Seattle của Schaie thường được nhắc để minh họa điều gì?',
    options: [
      'Trí tuệ người lớn giảm mạnh ngay từ tuổi 25 ở tất cả mọi người.',
      'Chỉ cần nghiên cứu cắt ngang là đủ.',
      'Kết quả cắt ngang và theo dõi dọc có thể khác nhau.',
      'Trí tuệ kết tinh giảm nhanh hơn trí tuệ linh hoạt khi về già.',
    ],
    answer: 2,
    explain: 'Schaie phân biệt kết quả cắt ngang và theo dõi dọc về trí tuệ người lớn [[S-PD-19]]. Nghiên cứu cắt ngang dễ lẫn khác biệt thế hệ (học vấn, hoàn cảnh lớn lên) với khác biệt do tuổi.',
  },
  {
    id: 'pq5-6', topic: t5, kind: 'th',
    q: 'Sau khi làm một bài trắc nghiệm "kiểu gắn bó" trên mạng, chị Hà nói với bạn trai: "Anh là kiểu né tránh, nên mình khó bền." Theo bài học, nhận xét nào hợp lý nhất?',
    options: [
      'Hợp lý, vì kiểu gắn bó thuở nhỏ quyết định chuyện yêu đương cả đời của mỗi người.',
      'Hợp lý, vì Hazan và Shaver đã chứng minh mỗi người thuộc đúng một kiểu cố định.',
      'Nên làm thêm trắc nghiệm cho chắc.',
      'Không nên dán nhãn người yêu; ý gắn bó ở người lớn vẫn còn được bàn luận.',
    ],
    answer: 3,
    explain: 'Hazan và Shaver đề xuất nhìn tình yêu người lớn như một quá trình gắn bó, và ý này vẫn còn được bàn luận [[S-ND-07]]. Bài trắc nghiệm trên mạng không phải công cụ đã kiểm chứng; dán nhãn người yêu dễ biến khái niệm khoa học thành lời buộc tội.',
  },

  // ===== Bài 6: Tuổi già và cuối đời =====
  {
    id: 'pq6-1', topic: t6, kind: 'kt',
    q: 'Tờ thông tin của WHO về sa sút trí tuệ (dementia) nói gì về quan hệ giữa sa sút trí tuệ và tuổi già?',
    options: [
      'Phổ biến hơn sau 65 tuổi nhưng không phải tất yếu của lão hóa.',
      'Ai sống đủ lâu cũng sẽ bị, đó là một phần hoàn toàn bình thường của tuổi già.',
      'Chỉ gặp ở người trên 85 tuổi và không bao giờ gặp ở người dưới 65 tuổi.',
      'Tên khác của chứng hay quên khi già.',
    ],
    answer: 0,
    explain: 'WHO ghi: sa sút trí tuệ phổ biến hơn sau 65 tuổi nhưng không phải hệ quả tất yếu của lão hóa [[S-ND-13]]. Thỉnh thoảng quên đồ rồi nhớ ra thường gặp ở lão hóa bình thường [[S-ND-12]]; chỉ bác sĩ mới đánh giá được một người cụ thể.',
  },
  {
    id: 'pq6-2', topic: t6, kind: 'th',
    q: 'Bà 75 tuổi thôi tham gia mấy hội nhóm, chỉ giữ vài người bạn thân và dành nhiều thời gian cho con cháu. Bà nói: "Tôi chẳng buồn gì, tôi chỉ chọn việc đáng làm." Lý thuyết nào giúp hiểu điều này?',
    options: [
      'Mô hình hai quá trình.',
      'Thuyết chọn lọc cảm xúc – xã hội.',
      'Định kiến theo tuổi mà bà đang tự áp đặt lên chính bản thân mình.',
      'Giai đoạn toàn vẹn và tuyệt vọng, trong đó bà đang ở phía tuyệt vọng.',
    ],
    answer: 1,
    explain: 'Theo thuyết chọn lọc cảm xúc – xã hội, khi thấy thời gian phía trước có hạn, người ta ưu tiên mục tiêu và quan hệ giàu ý nghĩa cảm xúc [[S-ND-15]]. Vòng quan hệ nhỏ lại có thể là chọn lọc chủ động, không nhất thiết là cô đơn. Nếu rút khỏi mọi quan hệ và buồn kéo dài thì lại khác, nên tìm giúp đỡ chuyên môn.',
  },
  {
    id: 'pq6-3', topic: t6, kind: 'th',
    q: 'Ông mắt kém dần nhưng rất yêu cờ tướng. Ông thôi đi câu cá xa để dành sức cho cờ, chiều nào cũng tập thế cờ, và nhờ cháu phóng to chữ trên điện thoại để xem ván cờ. Mô hình nào mô tả đúng cách thích nghi này?',
    options: [
      'Thuyết tự quyết của Ryan và Deci về ba nhu cầu cơ bản.',
      'Hiệu ứng tích cực trong chú ý và trí nhớ của người cao tuổi.',
      'Chọn lọc – tối ưu – bù trừ (SOC).',
      'Trưởng thành mới nổi kéo dài đến tận tuổi già.',
    ],
    answer: 2,
    explain: 'Bỏ bớt việc ít quan trọng là chọn lọc, luyện tập việc đã chọn là tối ưu, dùng công cụ để bù khả năng đã giảm là bù trừ: đó là mô hình SOC của Baltes và Baltes [[S-PD-03]].',
  },
  {
    id: 'pq6-4', topic: t6, kind: 'kt',
    q: 'Nhận định nào về "năm giai đoạn đau buồn" phù hợp với bằng chứng được nêu trong bài?',
    options: [
      'Ai cũng qua đủ năm bước theo thứ tự.',
      'Người không thấy giận dữ khi mất người thân là đang kìm nén cảm xúc nguy hiểm.',
      'Năm giai đoạn đã được chứng minh chắc chắn qua rất nhiều nghiên cứu theo dõi dọc.',
      'Không được bằng chứng ủng hộ như một trình tự mà ai cũng phải đi qua.',
    ],
    answer: 3,
    explain: 'Stroebe, Schut và Boerner (2017) cảnh báo rằng mô hình các giai đoạn không được bằng chứng ủng hộ như một trình tự bắt buộc [[S-PD-22]]. Người đau buồn không nhất thiết trải qua những cảm xúc ấy hay theo thứ tự nào.',
  },
  {
    id: 'pq6-5', topic: t6, kind: 'th',
    q: 'Sau khi người bạn thân qua đời, có buổi ông ngồi lặng cả chiều bên bàn cờ trống; hôm sau ông lại cười nói, đi ăn cưới cháu họ. Theo mô hình hai quá trình, cách hiểu nào phù hợp?',
    options: [
      'Qua lại giữa hướng về mất mát và hướng về khôi phục là bình thường.',
      'Ông đã hết thương bạn nên cả nhà không cần quan tâm thêm nữa.',
      'Ông đang mắc kẹt ở giai đoạn phủ nhận và cần được thúc sang giai đoạn tiếp theo.',
      'Ông đang che giấu nỗi buồn, cả nhà nên gặng hỏi để ông nói ra hết mọi chuyện.',
    ],
    answer: 0,
    explain: 'Mô hình hai quá trình của Stroebe và Schut mô tả sự dao động giữa hướng về mất mát và hướng về khôi phục; cả hai đều cần thiết [[S-PD-21]]. Nhiều người có khả năng phục hồi sau mất mát [[S-PD-23]]; ép nói ra hay ép "vui lên" đều không nên.',
  },
  {
    id: 'pq6-6', topic: t6, kind: 'th',
    q: 'Trong các điều con cháu để ý thấy ở bà, điều nào là lý do nên đưa bà đi khám sớm (theo hộp "Khi nào nên tìm chuyên gia")?',
    options: [
      'Thỉnh thoảng quên để kính ở đâu trong nhà, rồi một lúc sau lại tìm thấy.',
      'Lạc đường ở nơi rất quen và không nấu được món quen.',
      'Cần nhiều thời gian hơn trước để học cách dùng chiếc điện thoại mới mua.',
      'Chốc chốc quên tên người quen rồi nhớ lại.',
    ],
    answer: 1,
    explain: 'Quên đến mức ảnh hưởng sinh hoạt (không làm được việc quen thuộc, lạc ở nơi quen) là lý do nên đi khám; sa sút trí tuệ không phải điều tất yếu của tuổi già [[S-ND-13]]. Các điều còn lại thường gặp ở lão hóa bình thường [[S-ND-12]]. Đây là gợi ý để đi khám, không phải chẩn đoán.',
  },
];
