// Câu tự kiểm tra Học phần 1. Mỗi chủ đề >= 5 câu; kind 'th' = câu tình huống (vận dụng).
// Chủ đề (topic) là slug bài giảng trong src/content/nhap-mon/. Đáp án: chỉ số (0 = A) trong options.
// Có thể dùng [[S-NM-xx]] trong giải thích.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export const questions: Question[] = [
  // ===== Bài 1: Tâm lý học là gì =====
  {
    id: 'q1-1', topic: '01-tam-ly-hoc-la-gi', kind: 'kt',
    q: 'Cách mô tả nào sau đây gần nhất với định nghĩa tâm lý học trong các giáo trình nhập môn?',
    options: [
      'Nghiên cứu cách đọc ý nghĩ và đoán tính cách của người khác.',
      'Nghệ thuật chữa các bệnh về tinh thần bằng trò chuyện.',
      'Khoa học nghiên cứu hành vi và các quá trình tinh thần.',
      'Tập hợp những lời khuyên về cách sống hạnh phúc.',
    ],
    answer: 2,
    explain: 'Các giáo trình nhập môn thường định nghĩa tâm lý học là khoa học nghiên cứu hành vi và các quá trình tinh thần [[S-NM-02]]. Đọc ý nghĩ và bói tính cách không phải là tâm lý học; trị liệu chỉ là một nhánh ứng dụng; lời khuyên sống thì không nhất thiết dựa trên bằng chứng.',
  },
  {
    id: 'q1-2', topic: '01-tam-ly-hoc-la-gi', kind: 'kt',
    q: 'Câu nào sau đây có thể trở thành một giả thuyết khoa học trong tâm lý học?',
    options: [
      'Học sinh ngủ đủ giấc nhớ bài tốt hơn học sinh ngủ thiếu, khi đo bằng cùng một bài kiểm tra.',
      'Con người sinh ra vốn thiện, có điều chưa gặp hoàn cảnh phù hợp để bộc lộ, và không có cách nào kiểm tra điều đó.',
      'Mỗi người có một số phận định sẵn mà không thể kiểm tra.',
      'Tâm hồn con người là điều không thể đo lường.',
    ],
    answer: 0,
    explain: 'Một giả thuyết khoa học phải đủ cụ thể để dữ liệu có thể cho thấy nó sai. Câu đúng nêu rõ cách đo (cùng một bài kiểm tra) và có thể so sánh hai nhóm. Ba câu còn lại không có cách nào cho thấy chúng sai.',
  },
  {
    id: 'q1-3', topic: '01-tam-ly-hoc-la-gi', kind: 'th',
    q: 'Trước trận chung kết, hầu hết bạn bè của anh Nam nói "khó đoán lắm". Đội anh ủng hộ thua. Sau trận, nhiều người nói: "Tôi biết ngay mà, đội đó yếu hàng thủ." Hiện tượng này gần nhất với điều gì?',
    options: [
      'Hiệu ứng điều kiện hóa cổ điển.',
      'Nguyên tắc khép kín của Gestalt.',
      'Nội quan có huấn luyện.',
      'Thiên lệch "biết rồi mà" (hindsight bias).',
    ],
    answer: 3,
    explain: 'Sau khi biết kết quả, người ta có xu hướng tin rằng mình hoặc ai cũng đã lường trước được [[S-NM-12]]. Các lựa chọn còn lại là những khái niệm khác của ngành, không liên quan đến việc "nhìn lại" kết quả.',
  },
  {
    id: 'q1-4', topic: '01-tam-ly-hoc-la-gi', kind: 'kt',
    q: 'Phát biểu "con người chỉ dùng khoảng 10% bộ não" được xem là gì trong giới nghiên cứu?',
    options: [
      'Kết quả vững đã được nhiều nhóm xác nhận.',
      'Một ngộ nhận phổ biến.',
      'Một giả thuyết đang được kiểm tra, chưa ngã ngũ.',
      'Một phát hiện mới của khoa học thần kinh.',
    ],
    answer: 1,
    explain: 'Đây là một trong những ngộ nhận phổ biến về tâm lý học và não bộ [[S-NM-13]]. Ta dùng cả bộ não; các vùng khác nhau hoạt động vào những lúc khác nhau.',
  },
  {
    id: 'q1-5', topic: '01-tam-ly-hoc-la-gi', kind: 'th',
    q: 'Một bài đăng viết: "Nghiên cứu cho thấy người dậy sớm thành công hơn, hãy dậy sớm để thành công!" Đâu là phản ứng thận trọng nhất theo tinh thần của bài 1?',
    options: [
      'Tin ngay vì có chữ "nghiên cứu cho thấy".',
      'Hỏi: nghiên cứu nào, mẫu là ai, "thành công" đo bằng gì, có yếu tố thứ ba không (tương quan chưa chắc là nhân quả).',
      'Bác bỏ ngay, vì dậy sớm hay dậy muộn là thói quen riêng của mỗi người, nên nghiên cứu về giấc ngủ và thành công không đáng đọc.',
      'Chia sẻ cho cả nhà để cả nhà cùng làm theo.',
    ],
    answer: 1,
    explain: 'Tâm lý học đòi hỏi câu hỏi cụ thể, đo lường rõ ràng, chú ý đến mẫu, và phân biệt tương quan với nhân quả. Tin hay bác bỏ ngay đều bỏ qua bước kiểm tra này.',
  },
  {
    id: 'q1-6', topic: '01-tam-ly-hoc-la-gi', kind: 'th',
    q: 'Một nghiên cứu cho thấy, trung bình, người ngủ đủ giấc nhớ bài tốt hơn người ngủ thiếu. Bác Sơn ngủ rất đủ nhưng hay quên. Điều này cho thấy gì?',
    options: [
      'Nghiên cứu này có thể sai, vì đã có một người không khớp.',
      'Giấc ngủ không liên quan gì đến trí nhớ.',
      'Bác Sơn nhất định có vấn đề về trí nhớ, nên con cháu cần tự chẩn đoán cho bác ngay tại nhà.',
      'Kết quả nói về xu hướng của nhóm, không phải quy luật đúng với từng người.',
    ],
    answer: 3,
    explain: 'Hầu hết kết quả tâm lý học là xu hướng chung của một nhóm. Một trường hợp ngoại lệ không làm sai xu hướng, và cũng không đủ để gán nhãn cho một người.',
  },

  // ===== Bài 2: Khởi đầu khoa học =====
  {
    id: 'q2-1', topic: '02-khoi-dau-khoa-hoc', kind: 'kt',
    q: 'Phòng thí nghiệm của Wundt thường được kể là "đầu tiên" vì lý do nào?',
    options: [
      'Đó là phòng thí nghiệm thường trực dành cho nghiên cứu và đào tạo, lập ở Leipzig năm 1879.',
      'Đó là nơi đầu tiên trên thế giới có người đo giác quan bằng thí nghiệm, trước cả các công trình của Weber, Fechner và Helmholtz.',
      'Đó là nơi lập ra Hội Tâm lý học Hoa Kỳ.',
      'Đó là nơi ra đời phân tâm học.',
    ],
    answer: 0,
    explain: 'Theo bài giới thiệu của Green, phòng thí nghiệm ở Leipzig (1879) được coi là đầu tiên vì tính thường trực, dành cho cả nghiên cứu và đào tạo [[S-NM-03]]. Các thí nghiệm về giác quan đã có trước đó.',
  },
  {
    id: 'q2-2', topic: '02-khoi-dau-khoa-hoc', kind: 'kt',
    q: 'Vì sao nói "Wundt lập phòng thí nghiệm tâm lý học đầu tiên" là một cách kể đơn giản hóa?',
    options: [
      'Vì thực ra Wundt chưa bao giờ lập phòng thí nghiệm nào.',
      'Vì phòng thí nghiệm đó thực ra được lập sau năm 1900, tức là sau khi phân tâm học và nhiều phòng thí nghiệm khác đã ra đời ở châu Âu.',
      'Vì Weber, Fechner, Helmholtz đã làm thí nghiệm liên quan từ trước, và James có phòng trình diễn cho giảng dạy từ năm 1874.',
      'Vì Wundt không thuộc giới nghiên cứu tâm lý học.',
    ],
    answer: 2,
    explain: 'Nguồn nêu rằng Weber, Fechner, Helmholtz đã làm trước, và James có phòng trình diễn năm 1874; vì vậy "đầu tiên" chỉ đúng theo nghĩa hẹp (thường trực, nghiên cứu và đào tạo) [[S-NM-03]].',
  },
  {
    id: 'q2-3', topic: '02-khoi-dau-khoa-hoc', kind: 'th',
    q: 'Bạn xem một video nói: "Năm 1879, Wundt phát minh ra tâm lý học; trước đó chưa ai từng làm thí nghiệm về tâm trí." Cách đánh giá hợp lý nhất là gì?',
    options: [
      'Đúng, vì video và sách phổ thông đều kể như vậy.',
      'Sai, vì Wundt không có vai trò gì trong lịch sử ngành.',
      'Không thể đánh giá được, vì chuyện xảy ra từ thế kỷ 19, tài liệu đã thất lạc gần hết, và lịch sử ngành nào cũng là cách kể của người đi sau, không còn dữ kiện nào để kiểm chứng.',
      'Hỏi lại "đầu tiên" theo tiêu chí nào: 1879 là mốc của một phòng thí nghiệm thường trực; thí nghiệm về giác quan đã có trước đó, nên "phát minh" và "chưa ai" là quá đà.',
    ],
    answer: 3,
    explain: 'Mốc 1879 có thật nhưng gắn với một tiêu chí hẹp; nguồn cho thấy các thí nghiệm liên quan đã có trước [[S-NM-03]]. Đánh giá tốt là nêu tiêu chí và chỉ ra chỗ quá đà, không tin cũng không bác bỏ toàn bộ.',
  },
  {
    id: 'q2-4', topic: '02-khoi-dau-khoa-hoc', kind: 'kt',
    q: 'Hội Tâm lý học Hoa Kỳ (APA) được thành lập khi nào và có bao nhiêu thành viên ban đầu?',
    options: [
      'Năm 1879, 10 thành viên.',
      'Tháng 7/1892, 31 thành viên.',
      'Năm 1905, 100 thành viên.',
      'Năm 1913, 31 thành viên.',
    ],
    answer: 1,
    explain: 'APA thành lập tháng 7/1892, chủ tịch đầu tiên là G. Stanley Hall, có 31 thành viên ban đầu [[S-NM-04]].',
  },
  {
    id: 'q2-5', topic: '02-khoi-dau-khoa-hoc', kind: 'kt',
    q: 'Điều nào về Mary Whiton Calkins được ghi trong tiểu sử chính thức của APA?',
    options: [
      'Bà lập phòng thí nghiệm đầu tiên ở Leipzig.',
      'Bà là người sáng lập phân tâm học.',
      'Bà học với James ở Harvard, bị từ chối cấp bằng tiến sĩ vì là phụ nữ, nhưng sau đó là nữ chủ tịch APA đầu tiên (1905).',
      'Bà là chủ tịch đầu tiên của APA khi hội được thành lập năm 1892, rồi sau đó sang Leipzig làm việc trong phòng thí nghiệm của Wundt.',
    ],
    answer: 2,
    explain: 'Tiểu sử của APA ghi như vậy [[S-NM-05]]. Chủ tịch đầu tiên năm 1892 là G. Stanley Hall [[S-NM-04]].',
  },
  {
    id: 'q2-6', topic: '02-khoi-dau-khoa-hoc', kind: 'th',
    q: 'Một nhà nghiên cứu tự hỏi: "Trí nhớ và thói quen giúp con người thích nghi với đời sống thực như thế nào?" Câu hỏi này gần với cách nhìn nào hơn?',
    options: [
      'Chức năng luận, vì nó hỏi tâm trí và hành vi giúp con người làm được gì.',
      'Cấu trúc luận, vì nó chia ý thức thành các thành phần.',
      'Gestalt, vì nó nói về chuyển động biểu kiến.',
      'Phân tâm học, vì nó bàn về giấc mơ.',
    ],
    answer: 0,
    explain: 'Cấu trúc luận hỏi ý thức gồm những thành phần nào; chức năng luận hỏi tâm trí và hành vi có chức năng gì trong thích nghi. Câu hỏi trên thuộc loại thứ hai. (Cách phân loại này là nhận định chung của giáo trình nhập môn.)',
  },

  // ===== Bài 3: Phân tâm học và Gestalt =====
  {
    id: 'q3-1', topic: '03-phan-tam-hoc-va-gestalt', kind: 'kt',
    q: 'Tác phẩm nào của Freud, xuất bản năm 1900, thường được nhắc đến như một mốc của phân tâm học?',
    options: ['Giải mộng (Die Traumdeutung).', 'Các nguyên lý của tâm lý học.', 'Phản xạ có điều kiện.', 'Hành vi của sinh vật.'],
    answer: 0,
    explain: 'Die Traumdeutung (Giải mộng), 1900 [[S-NM-16]]. Các tác phẩm khác thuộc về James (1890), Pavlov (1927) và Skinner (1938).',
  },
  {
    id: 'q3-2', topic: '03-phan-tam-hoc-va-gestalt', kind: 'kt',
    q: 'Nghiên cứu năm 1912 nào thường được coi là khởi đầu của trường phái Gestalt?',
    options: [
      'Nghiên cứu về tháp nhu cầu.',
      'Nghiên cứu về điều kiện hóa cổ điển.',
      'Nghiên cứu về chuyển động biểu kiến của Wertheimer.',
      'Nghiên cứu về lặp lại 100 thí nghiệm.',
    ],
    answer: 2,
    explain: 'Wertheimer (1912) nghiên cứu chuyển động biểu kiến, thường được coi là điểm khởi đầu của Gestalt [[S-NM-16]].',
  },
  {
    id: 'q3-3', topic: '03-phan-tam-hoc-va-gestalt', kind: 'th',
    q: 'Dây đèn nháy dịp Tết: từng bóng chỉ sáng lên rồi tắt lần lượt, nhưng ta thấy "ánh sáng chạy" dọc dây. Hiện tượng này liên quan nhất đến điều gì?',
    options: [
      'Cơ chế phòng vệ của vô thức.',
      'Chuyển động biểu kiến, một hiện tượng gắn với Gestalt.',
      'Củng cố bằng phần thưởng.',
      'Thiên lệch "biết rồi mà".',
    ],
    answer: 1,
    explain: 'Ta thấy chuyển động dù không có vật nào chạy: chuyển động chỉ hiện ra khi nhìn cả chuỗi. Đó là ý tưởng chính của nghiên cứu chuyển động biểu kiến và tinh thần Gestalt [[S-NM-16]].',
  },
  {
    id: 'q3-4', topic: '03-phan-tam-hoc-va-gestalt', kind: 'kt',
    q: 'Vì sao nhiều khái niệm cụ thể của Freud bị phê bình là khó kiểm chứng?',
    options: [
      'Vì Freud chưa viết gì về giấc mơ.',
      'Vì chúng được xây dựng từ các ca ở Việt Nam.',
      'Vì các khái niệm ấy đã bị chứng minh là sai từ lâu, nên ngày nay giới nghiên cứu không còn ai muốn bỏ công kiểm chứng lại nữa.',
      'Vì lời giải thích có thể "khớp" cả những kết quả trái ngược nhau, nên khó thiết kế thí nghiệm cho thấy nó sai.',
    ],
    answer: 3,
    explain: 'Đây là phê bình về tính "khó bị bác bỏ" (unfalsifiable). Đây là nhận định chung của giáo trình nhập môn, chưa gắn nguồn riêng; ta cũng không nói tất cả ý của Freud đều đã bị chứng minh sai.',
  },
  {
    id: 'q3-5', topic: '03-phan-tam-hoc-va-gestalt', kind: 'th',
    q: 'Chị Lan vừa học về "cơ chế phòng vệ". Khi mẹ nói gắt về chuyện dọn nhà, chị nghĩ: "Mẹ đang phòng vệ vì bị chạm vào vấn đề tâm lý." Cách ứng xử nào phù hợp hơn với tinh thần của bài?',
    options: [
      'Nói thẳng với mẹ rằng mẹ đang dùng cơ chế phòng vệ.',
      'Âm thầm ghi lại các biểu hiện của mẹ trong vài tuần, so với sách để tự chẩn đoán xem mẹ đang dùng cơ chế phòng vệ nào, rồi mới góp ý cho mẹ.',
      'Không gán nhãn mẹ bằng khái niệm chưa kiểm chứng; nếu mẹ sẵn lòng, hỏi nhẹ nhàng xem mẹ đang lo gì, và dừng nếu mẹ không muốn nói.',
      'Bảo cả nhà rằng mẹ cần đi trị liệu vì phòng vệ.',
    ],
    answer: 2,
    explain: 'Các khái niệm của Freud là cách nhìn để suy ngẫm, không phải công cụ chẩn đoán người thân. Việc gán nhãn dễ sai và dễ làm tổn thương; hỏi thăm tự nguyện và tôn trọng quyền dừng là cách tốt hơn.',
  },
  {
    id: 'q3-6', topic: '03-phan-tam-hoc-va-gestalt', kind: 'th',
    q: 'Giả sử ai đó nói: "Nếu con ít về thăm nhà thì do xung đột vô thức, và nếu con về thăm nhiều thì cũng do xung đột vô thức." Đây minh họa vấn đề gì?',
    options: [
      'Đây là điều kiện hóa thao tác.',
      'Đây là bằng chứng mạnh cho giả thuyết vô thức, vì cùng một lời giải thích đã đúng được với cả hai kiểu hành vi trái ngược nhau của người con.',
      'Đây là nguyên tắc "gần nhau" của Gestalt.',
      'Lời giải thích giải thích được mọi kết quả nên khó bị bác bỏ, và vì thế không cho ta thêm thông tin kiểm tra được.',
    ],
    answer: 3,
    explain: 'Khi một lời giải thích luôn "đúng" bất kể kết quả, nó không cho ta biết gì kiểm tra được. Ta đã gặp điểm này ở bài 1 (lẽ thường) và bài 3 (phê bình Freud). Tình huống trên là hư cấu để minh họa cách lý giải của phân tâm học; đừng dùng cách này để "phân tích" người thân.',
  },

  // ===== Bài 4: Hành vi chủ nghĩa và nhân văn =====
  {
    id: 'q4-1', topic: '04-hanh-vi-va-nhan-van', kind: 'kt',
    q: 'Bài báo năm 1913 của Watson, thường được coi là tuyên ngôn của hành vi chủ nghĩa, chủ trương điều gì?',
    options: [
      'Tâm lý học nên là ngành khách quan, nghiên cứu hành vi quan sát được.',
      'Tâm lý học nên dựa chủ yếu vào nội quan về ý thức.',
      'Tâm lý học nên tập trung vào giấc mơ.',
      'Tâm lý học nên nghiên cứu nhu cầu tự thể hiện.',
    ],
    answer: 0,
    explain: 'Bài báo Psychology as the behaviorist views it (1913) được coi là tuyên ngôn của hướng hành vi [[S-NM-06]]. Ý chính được giáo trình tóm tắt là nghiên cứu khách quan hành vi quan sát được.',
  },
  {
    id: 'q4-2', topic: '04-hanh-vi-va-nhan-van', kind: 'kt',
    q: 'Điều kiện hóa cổ điển và điều kiện hóa thao tác khác nhau chủ yếu ở điểm nào?',
    options: [
      'Cổ điển áp dụng cho người vì cần đến lời nói, còn thao tác dành cho động vật như chuột và chim bồ câu trong phòng thí nghiệm của Skinner.',
      'Cổ điển liên kết hai kích thích với nhau (ví dụ tiếng chuông và thức ăn); thao tác nhấn mạnh hậu quả của hành vi (củng cố, trừng phạt).',
      'Cổ điển nói về suy nghĩ, thao tác nói về cảm xúc.',
      'Hai khái niệm này là một, khác nhau ở tên gọi.',
    ],
    answer: 1,
    explain: 'Pavlov (1927) gắn với điều kiện hóa cổ điển, Skinner (1938) gắn với điều kiện hóa thao tác [[S-NM-16]]. Cách phân biệt trên là cách trình bày chung của giáo trình.',
  },
  {
    id: 'q4-3', topic: '04-hanh-vi-va-nhan-van', kind: 'th',
    q: 'Lũ trẻ trong xóm nhiều lần được ăn kem mỗi khi nghe tiếng nhạc xe kem. Giờ chỉ cần nghe nhạc, chúng đã chạy ra cửa háo hức. Đây là ví dụ của gì?',
    options: ['Nội quan.', 'Điều kiện hóa cổ điển.', 'Nguyên tắc khép kín.', 'Thiên lệch nhận thức muộn.'],
    answer: 1,
    explain: 'Tiếng nhạc (kích thích trung tính) được lặp lại cùng với phần thưởng tự nhiên (kem), dần dần tự gây ra phản ứng. Đây là cơ chế của điều kiện hóa cổ điển.',
  },
  {
    id: 'q4-4', topic: '04-hanh-vi-va-nhan-van', kind: 'th',
    q: 'Cô giáo mỉm cười và khen mỗi khi Bin tự giơ tay phát biểu; Bin giơ tay nhiều dần. Đây là ví dụ của gì, và lưu ý nào đúng?',
    options: [
      'Củng cố trong điều kiện hóa thao tác; điều làm hành vi tăng lên mới là củng cố, và có thể khác nhau ở mỗi em.',
      'Điều kiện hóa cổ điển; nụ cười của cô là kích thích trung tính, và lời khen có tác dụng như nhau với các em trong lớp.',
      'Trừng phạt; vì Bin bị chú ý.',
      'Tự thể hiện theo Maslow, và đã được chứng minh.',
    ],
    answer: 0,
    explain: 'Hành vi được theo sau bởi hậu quả dễ chịu có xu hướng tăng lên (củng cố). Điều gì có tác dụng củng cố thì khác nhau giữa người với người, nên kết quả chỉ là xu hướng, không bảo đảm.',
  },
  {
    id: 'q4-5', topic: '04-hanh-vi-va-nhan-van', kind: 'kt',
    q: 'Cách mô tả nào về "tháp nhu cầu Maslow" phù hợp nhất với tinh thần của bài?',
    options: [
      'Một quy luật đã được chứng minh qua nhiều thí nghiệm: nhu cầu bậc dưới phải được đáp ứng đủ hết thì con người mới có nhu cầu bậc trên.',
      'Một danh sách nhu cầu rút ra từ khảo sát người Việt.',
      'Một thuyết đã bị bác bỏ, không còn giá trị gì.',
      'Một mô hình lịch sử có ích để suy nghĩ; hình kim tự tháp do người sau vẽ, và bằng chứng cho thứ bậc cứng còn yếu.',
    ],
    answer: 3,
    explain: 'Bài báo gốc là Maslow (1943) [[S-NM-07]]. Hình tháp do người sau vẽ, và bằng chứng cho thứ bậc cứng yếu, nên chỉ nên xem là mô hình lịch sử. Ta cũng không nói nó "hoàn toàn vô giá trị".',
  },
  {
    id: 'q4-6', topic: '04-hanh-vi-va-nhan-van', kind: 'th',
    q: 'Một bài thuyết trình nói: "Theo tháp Maslow, muốn nhân viên hăng hái thì chỉ cần đáp ứng đủ tầng nhu cầu X, chắc chắn họ sẽ làm việc tốt hơn." Phản ứng hợp lý là gì?',
    options: [
      'Chấp nhận, vì tháp Maslow là quy luật khoa học đã được kiểm chứng ở nhiều nền văn hóa, nên việc cần làm là xác định đúng tầng nhu cầu của từng nhân viên.',
      'Bác bỏ vì Maslow chưa từng viết về nhu cầu.',
      'Nghi ngờ kết luận chắc chắn đó: bằng chứng cho thứ bậc cứng còn yếu, nên chỉ nên coi đây là gợi ý để thử, không phải quy luật.',
      'Không cần phân tích gì thêm.',
    ],
    answer: 2,
    explain: 'Maslow có bài báo năm 1943 về nhu cầu [[S-NM-07]], nhưng bằng chứng cho thứ bậc cứng còn yếu; do đó kết luận "chắc chắn" là quá đà.',
  },
  {
    id: 'q4-7', topic: '04-hanh-vi-va-nhan-van', kind: 'kt',
    q: 'Rogers (cuốn Client-Centered Therapy, 1951) thường được gắn với ý tưởng nào?',
    options: [
      'Tri giác là cộng các mảnh cảm giác rời rạc.',
      'Hành vi được định hình bởi hậu quả.',
      'Giấc mơ che giấu ham muốn vô thức.',
      'Nhà trị liệu nên lắng nghe, đồng cảm và chấp nhận người đối diện không phán xét, để họ tự tìm hướng đi.',
    ],
    answer: 3,
    explain: 'Đây là cách giáo trình thường tóm tắt hướng của Rogers [[S-NM-16]]. Các ý còn lại thuộc về hành vi chủ nghĩa, phân tâm học và cấu trúc luận.',
  },

  // ===== Bài 5: Các góc nhìn hiện đại =====
  {
    id: 'q5-1', topic: '05-cac-goc-nhin-hien-dai', kind: 'kt',
    q: 'Cuốn Cognitive Psychology (1967) của Neisser thường được nhắc đến như mốc của giai đoạn nào?',
    options: ['Cấu trúc luận.', 'Hành vi chủ nghĩa.', 'Cách mạng nhận thức.', 'Gestalt.'],
    answer: 2,
    explain: 'Neisser (1967) thường được coi là mốc của cách mạng nhận thức [[S-NM-16]], khi ngành quay lại nghiên cứu quá trình tinh thần bằng phương pháp khách quan.',
  },
  {
    id: 'q5-2', topic: '05-cac-goc-nhin-hien-dai', kind: 'kt',
    q: 'Mô hình sinh học, tâm lý, xã hội (biopsychosocial) của Engel (1977) ban đầu được viết cho lĩnh vực nào, và giá trị chính của nó là gì?',
    options: [
      'Viết cho giáo dục; nhắc rằng yếu tố xã hội như gia đình, nhà trường và bạn bè định hình cách một người học tập.',
      'Viết cho y học; nhắc rằng một hiện tượng thường chịu ảnh hưởng của nhiều nhóm yếu tố cùng lúc.',
      'Viết cho phân tâm học; nhắc rằng vô thức chi phối hành vi.',
      'Viết cho thống kê; nhắc cách tính trung bình.',
    ],
    answer: 1,
    explain: 'Bài báo của Engel có tựa đề nói về một mô hình y học mới [[S-NM-09]], về sau được mang sang các ngành khác. Giá trị lớn là chống giải thích bằng một nguyên nhân.',
  },
  {
    id: 'q5-3', topic: '05-cac-goc-nhin-hien-dai', kind: 'th',
    q: 'Một bản tin viết: "Hình quét não cho thấy vùng X sáng lên, vậy là chúng tôi đã đọc được ý nghĩ của người này." Điều nào hợp lý nhất?',
    options: [
      'Cẩn thận: hình quét não phản ánh hoạt động ở mức vùng, thường là trung bình của nhiều người; thấy vùng nào sáng chưa phải là giải thích, càng không phải "đọc" ý nghĩ.',
      'Tin chắc rằng khoa học đã đọc được ý nghĩ, vì máy quét não hiện đại ghi lại được từng ý nghĩ riêng của mỗi người theo thời gian thực, giống như đọc một trang sách mở sẵn.',
      'Bác bỏ nghiên cứu về não vì máy móc hay sai.',
      'Cho rằng não không liên quan gì đến hành vi.',
    ],
    answer: 0,
    explain: 'Đây là nhận định chung của giáo trình. Điều quan trọng là giữ câu hỏi về bằng chứng khi gặp hình ảnh khoa học hấp dẫn. Bác bỏ mọi nghiên cứu về não cũng quá đà.',
  },
  {
    id: 'q5-4', topic: '05-cac-goc-nhin-hien-dai', kind: 'th',
    q: 'Một học sinh (nhân vật hư cấu) hay ngủ gật trong giờ sáng. Cách tiếp cận nào phù hợp nhất với tinh thần "nhiều góc nhìn"?',
    options: [
      'Hỏi từ nhiều góc: giấc ngủ và sức khỏe, cách học và sự tập trung, cảm nhận của em, lịch học thêm và kỳ vọng gia đình; rồi trò chuyện với em, trao đổi với giáo viên.',
      'Kết luận ngay em nghiện điện thoại, vì học sinh bây giờ hay thức khuya lướt mạng; thu điện thoại mỗi tối là đủ để em không còn ngủ gật trong các tiết học buổi sáng ở trường.',
      'Kết luận ngay em lười.',
      'Chẩn đoán em mắc một rối loạn tâm thần.',
    ],
    answer: 0,
    explain: 'Nhìn nhiều góc cho ta câu hỏi hay hơn, không phải chẩn đoán. Nếu lo ngại về sức khỏe hoặc tinh thần, nên nhờ chuyên gia đánh giá thay vì tự kết luận.',
  },
  {
    id: 'q5-5', topic: '05-cac-goc-nhin-hien-dai', kind: 'kt',
    q: 'Vì sao các giả thuyết tiến hóa về hành vi người được xếp vào loại "còn tranh cãi"?',
    options: [
      'Vì chúng đã bị chứng minh là sai.',
      'Vì chúng không liên quan gì đến sinh học, mà dựa vào những câu chuyện về tổ tiên được truyền miệng từ đời này sang đời khác.',
      'Vì chúng nói về động vật, không về người.',
      'Vì chúng dễ kể thành những câu chuyện nghe hợp lý cho gần như mọi hành vi, mà khó kiểm tra bằng dữ liệu.',
    ],
    answer: 3,
    explain: 'Đây là phê bình chung của giáo trình đối với nhiều giả thuyết tiến hóa; góc nhìn này nên được xem là nguồn câu hỏi hay, cần đi kèm bằng chứng.',
  },
  {
    id: 'q5-6', topic: '05-cac-goc-nhin-hien-dai', kind: 'th',
    q: 'Sau khi học về nhiều góc nhìn, bạn của bạn nói: "Vậy là ai giải thích thế nào cũng đúng như nhau." Bạn nên đáp thế nào?',
    options: [
      'Đồng ý: mỗi góc nhìn đều đúng như nhau, nên khi gặp chuyện trong nhà cứ chọn góc nào mình thấy hợp lý nhất mà giải thích, không cần tìm thêm bằng chứng nào khác nữa.',
      'Không hẳn: nhiều góc giúp ta thấy nhiều yếu tố, nhưng mỗi giải thích vẫn cần bằng chứng, và nhiều yếu tố cùng tác động chưa cho biết yếu tố nào quan trọng hơn.',
      'Bỏ các góc khác, giữ góc sinh học.',
      'Cho rằng góc văn hóa đúng hơn cả.',
    ],
    answer: 1,
    explain: 'Đa góc nhìn không đồng nghĩa với "cái gì cũng đúng". Để biết yếu tố nào quan trọng hơn trong trường hợp nào, cần nghiên cứu cụ thể.',
  },

  // ===== Bài 6: Tâm lý học hôm nay =====
  {
    id: 'q6-1', topic: '06-tam-ly-hoc-hom-nay', kind: 'kt',
    q: 'Theo nguồn của dự án, nghề nào sau đây ở Việt Nam là chức danh chuyên môn phải có giấy phép hành nghề?',
    options: ['Bất kỳ ai học trên website này.', 'Người đọc nhiều sách tâm lý.', 'Tâm lý lâm sàng.', 'Người chia sẻ bài về tâm lý trên mạng.'],
    answer: 2,
    explain: 'Luật Khám bệnh, chữa bệnh 2023, Điều 26 khoản 1, ghi "tâm lý lâm sàng" là chức danh chuyên môn phải có giấy phép hành nghề (theo bài tóm tắt) [[S-UD-04]].',
  },
  {
    id: 'q6-2', topic: '06-tam-ly-hoc-hom-nay', kind: 'kt',
    q: 'Dự án của Open Science Collaboration (2015) lặp lại 100 nghiên cứu tâm lý học. Kết quả, nêu ở mức định tính, là gì?',
    options: [
      'Gần như toàn bộ nghiên cứu lặp lại được.',
      'Không nghiên cứu nào lặp lại được.',
      'Tỉ lệ nghiên cứu cho kết quả có ý nghĩa khi lặp lại thấp hơn nhiều so với nghiên cứu gốc.',
      'Dự án lặp lại các nghiên cứu về phân tâm học.',
    ],
    answer: 2,
    explain: 'Kết quả định tính được ghi trong nguồn: tỉ lệ có ý nghĩa thấp hơn nhiều so với bản gốc [[S-NM-10]]. Điều này không có nghĩa là mọi nghiên cứu đều sai.',
  },
  {
    id: 'q6-3', topic: '06-tam-ly-hoc-hom-nay', kind: 'th',
    q: 'Một cuốn sách quảng cáo: "Chỉ cần đổi tư duy, cuộc đời bạn sẽ thay đổi hoàn toàn trong 7 ngày." Phản ứng nào phù hợp với những gì ta biết về tâm lý học tích cực và tư duy phát triển?',
    options: [
      'Tin ngay vì sách rất bán chạy.',
      'Hỏi về bằng chứng: nghiên cứu nào, mẫu ai, hiệu quả lớn hay nhỏ, đã có ai làm lại chưa; ví dụ thử nghiệm quốc gia về tư duy phát triển cho thấy hiệu quả nhỏ.',
      'Cho rằng nghiên cứu về hạnh phúc và tâm lý học tích cực đều vô giá trị, vì hạnh phúc là cảm nhận riêng của mỗi người nên khoa học không thể đo được, và vì thế cũng chẳng cần đọc.',
      'Cho rằng "tư duy" không liên quan gì đến hành vi.',
    ],
    answer: 1,
    explain: 'Tâm lý học tích cực có giá trị nhưng lời hứa quá đà thì cần kiểm chứng [[S-NM-08]]. Thử nghiệm quốc gia về tư duy phát triển cho thấy hiệu quả nhỏ [[S-ND-18]], phân tích tổng hợp cho thấy tác dụng yếu [[S-ND-19]].',
  },
  {
    id: 'q6-4', topic: '06-tam-ly-hoc-hom-nay', kind: 'kt',
    q: 'Giới hạn "WEIRD" trong nghiên cứu tâm lý học nói về điều gì?',
    options: [
      'Phần lớn người tham gia nghiên cứu đến từ các xã hội phương Tây, nên việc khái quát sang mọi văn hóa cần thận trọng.',
      'Phần lớn nghiên cứu được làm với động vật.',
      'Các nghiên cứu này không có đo lường.',
      'Phần lớn nghiên cứu làm ở Việt Nam.',
    ],
    answer: 0,
    explain: 'Henrich, Heine và Norenzayan chỉ ra mẫu nghiên cứu lệch về xã hội phương Tây và cảnh báo việc khái quát [[S-NM-11]].',
  },
  {
    id: 'q6-5', topic: '06-tam-ly-hoc-hom-nay', kind: 'kt',
    q: 'Theo tổng quan của Dunlosky và cộng sự, nhóm kỹ thuật học nào được đánh giá hữu ích cao?',
    options: [
      'Tô đậm và đọc lại nhiều lần.',
      'Học dồn một đêm trước kỳ thi.',
      'Nghe lại bài giảng nhiều lần.',
      'Tự kiểm tra (practice testing) và học giãn cách (distributed practice).',
    ],
    answer: 3,
    explain: 'Tự kiểm tra và học giãn cách được xếp hữu ích cao; đọc lại và tô đậm hữu ích thấp [[S-NM-15]]. (Dự án chưa đọc toàn văn nên chi tiết cần xem bản gốc.)',
  },
  {
    id: 'q6-6', topic: '06-tam-ly-hoc-hom-nay', kind: 'th',
    q: 'Một giáo viên muốn chia lớp thành nhóm "học nhìn", "học nghe", "học làm" và dạy riêng theo từng nhóm để học tốt hơn. Bạn sẽ góp ý gì?',
    options: [
      'Khen, vì dạy theo phong cách nhìn, nghe, làm của từng học sinh là phương pháp đã được nhiều nghiên cứu chứng minh, nên chia nhóm càng sớm thì cả lớp càng học tốt hơn hẳn.',
      'Nêu rằng tổng quan của Pashler và cộng sự thấy bằng chứng cho việc dạy theo "phong cách học" còn thiếu; nên chọn cách dạy hợp nội dung, dùng tự kiểm tra và giãn cách.',
      'Bảo giáo viên bỏ hết hình ảnh khỏi bài giảng.',
      'Bảo giáo viên dùng đúng một cách dạy cho cả lớp, không thay đổi.',
    ],
    answer: 1,
    explain: 'Bằng chứng cho việc dạy theo phong cách học là thiếu [[S-NM-14]]. Điều này không cấm người học có sở thích cách tiếp nhận thông tin.',
  },
  {
    id: 'q6-7', topic: '06-tam-ly-hoc-hom-nay', kind: 'th',
    q: 'Một người bạn nói: "Mình học xong website này là có thể nhận tư vấn tâm lý trị liệu có thu phí." Nhận định nào đúng?',
    options: [
      'Đúng, vì website có đầy đủ kiến thức.',
      'Đúng, nếu làm đủ câu hỏi tự kiểm tra, đạt tiêu chí của cả 22 học phần và đánh dấu "Đã xong" trên lộ trình, vì như vậy là đã học tương đương chương trình cử nhân.',
      'Sai: website không cấp bằng và không đủ điều kiện hành nghề; tâm lý lâm sàng cần giấy phép hành nghề, và tư vấn học đường có quy định riêng.',
      'Đúng nếu nhớ hết thuật ngữ.',
    ],
    answer: 2,
    explain: 'Tâm lý lâm sàng cần giấy phép hành nghề [[S-UD-04]]; tư vấn học đường có thông tư riêng [[S-UD-05]]. Website chỉ phục vụ hiểu biết và không cấp bằng.',
  },
];
