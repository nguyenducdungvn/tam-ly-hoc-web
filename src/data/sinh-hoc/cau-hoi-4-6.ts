// Câu tự kiểm tra Học phần 3, chủ đề 4–6. Mỗi chủ đề >= 5 câu, >= 2 câu tình huống (kind 'th').
// topic là slug bài giảng trong src/content/sinh-hoc/. Đáp án: chỉ số (0 = A) trong options.
// Có thể dùng [[S-SH-xx]], [[S-NM-xx]] trong giải thích.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t4 = '04-noi-tiet-va-phan-ung-cang-thang';
const t5 = '05-giac-ngu-va-nhip-sinh-hoc';
const t6 = '06-hoat-dong-than-kinh-cap-cao';

export const questions: Question[] = [
  // ===== Bài 4: Hệ nội tiết và phản ứng căng thẳng =====
  {
    id: 'sh-4-1', topic: t4, kind: 'kt',
    q: 'Thứ tự đúng của trục HPA trong phản ứng căng thẳng là gì?',
    options: [
      'Tuyến thượng thận → tuyến yên → vùng dưới đồi.',
      'Vùng dưới đồi → tuyến yên → vỏ tuyến thượng thận.',
      'Tuyến yên → vùng dưới đồi → tủy tuyến thượng thận, rồi tiết adrenaline.',
      'Vùng dưới đồi → tuyến giáp → tuyến thượng thận.',
    ],
    answer: 1,
    explain: 'HPA là trục dưới đồi – tuyến yên – tuyến thượng thận: vùng dưới đồi tiết CRH, tuyến yên tiết ACTH, vỏ tuyến thượng thận tiết cortisol [[S-SH-16]] [[S-SH-18]]. Adrenaline đi theo đường nhanh qua hệ giao cảm và tủy thượng thận, không phải bước cuối của trục HPA.',
  },
  {
    id: 'sh-4-2', topic: t4, kind: 'kt',
    q: 'Hội chứng thích nghi chung của Selye (1936) được mô tả từ đâu?',
    options: [
      'Từ phỏng vấn nhiều công nhân nhà máy về áp lực công việc trong nhiều năm.',
      'Từ đo cortisol nước bọt của sinh viên trước và sau kỳ thi cuối năm.',
      'Từ thí nghiệm trên chuột chịu nhiều loại tác nhân gây hại khác nhau.',
      'Từ quan sát mèo phản ứng khi đối mặt với chó sủa trong phòng thí nghiệm.',
    ],
    answer: 2,
    explain: 'Selye thấy chuột chịu các tác nhân rất khác nhau (lạnh, chấn thương, vận động quá sức, chất độc) có một phản ứng chung theo ba giai đoạn báo động, kháng cự, kiệt sức [[S-SH-14]]. Đây là kết quả trên động vật; áp dụng cho người là suy rộng.',
  },
  {
    id: 'sh-4-3', topic: t4, kind: 'th',
    q: 'Theo phân tích gộp của Dickerson và Kemeny, nhiệm vụ nào dưới đây có khả năng làm cortisol tăng nhiều nhất?',
    options: [
      'Ngồi một mình giải một ô chữ rất khó, được phép dừng lại bất cứ lúc nào mình muốn.',
      'Nghe tiếng ồn khó chịu trong một phòng kín, không có ai quan sát hay chấm điểm.',
      'Xem một đoạn phim buồn ở nhà vào buổi tối, một mình.',
      'Thuyết trình trước một hội đồng chấm điểm, câu hỏi do hội đồng tự chọn, mình không biết trước.',
    ],
    answer: 3,
    explain: 'Cortisol tăng nhiều nhất khi nhiệm vụ vừa có mối đe dọa bị đánh giá về mặt xã hội vừa không kiểm soát được [[S-SH-18]]. Ba nhiệm vụ còn lại thiếu yếu tố có người đánh giá. Đây là kết quả phòng thí nghiệm, nhiệm vụ ngắn.',
  },
  {
    id: 'sh-4-4', topic: t4, kind: 'th',
    q: 'Chị H. (nhân vật hư cấu) đọc quảng cáo "trà giảm cortisol, cortisol là hormone gây béo và stress, càng thấp càng tốt". Nhận xét nào phù hợp với bài học?',
    options: [
      'Cortisol cần cho hoạt động hằng ngày; điều đáng lo là căng thẳng kéo dài không tắt, còn quảng cáo không phải bằng chứng khoa học.',
      'Hợp lý, vì cortisol càng thấp thì cơ thể càng ít căng thẳng, nên uống trà mỗi ngày sẽ có lợi lâu dài.',
      'Nên uống trong những tuần có kỳ thi hoặc buổi thuyết trình quan trọng để cortisol không tăng lên.',
      'Cortisol chủ yếu liên quan đến tiêu hóa, nên loại trà này thật ra chỉ có tác dụng với dạ dày.',
    ],
    answer: 0,
    explain: 'Các chất trung gian của căng thẳng như cortisol vừa bảo vệ vừa có thể gây hại; điều đáng lo là căng thẳng lặp lại, kéo dài [[S-SH-16]]. Bài học không khuyên dùng thuốc hay thực phẩm chức năng; quảng cáo không thay được bằng chứng.',
  },
  {
    id: 'sh-4-5', topic: t4, kind: 'kt',
    q: 'Khái niệm "tải allostatic" của McEwen chỉ điều gì?',
    options: [
      'Lượng adrenaline mà tủy thượng thận tiết ra trong vài giây đầu khi gặp nguy hiểm.',
      'Sự hao mòn khi phản ứng căng thẳng bật quá thường xuyên hoặc không tắt được.',
      'Mức chịu đựng căng thẳng bẩm sinh, khác nhau giữa người này và người khác.',
      'Tên gọi khác của giai đoạn kiệt sức trong hội chứng thích nghi chung của Selye.',
    ],
    answer: 1,
    explain: 'Tải allostatic là sự hao mòn khi căng thẳng lặp lại, không quen dần, kéo dài không tắt, hoặc khi một hệ phản ứng không đủ [[S-SH-16]]. Nó khác giai đoạn kiệt sức của Selye, vốn là mô tả từ thí nghiệm trên chuột [[S-SH-14]].',
  },
  {
    id: 'sh-4-6', topic: t4, kind: 'th',
    q: 'Sau một cú suýt va chạm khi đi xe máy, anh T. thấy tim đập mạnh và người nóng bừng gần như ngay lập tức, trước khi kịp nghĩ gì. Cơ chế nào giải thích tốt nhất phản ứng tức thì này?',
    options: [
      'Cortisol từ trục HPA, vì đường này phản ứng trong vài giây.',
      'Phản xạ có điều kiện học được từ những lần va chạm trước.',
      'Hệ thần kinh giao cảm và adrenaline từ tủy thượng thận.',
      'Tuyến giáp tiết hormone tăng chuyển hóa.',
    ],
    answer: 2,
    explain: 'Đường nhanh là hệ giao cảm và adrenaline, tác động trong vài giây; trục HPA chậm hơn, cortisol thường lên cao sau vài chục phút [[S-SH-16]] [[S-SH-18]].',
  },

  // ===== Bài 5: Giấc ngủ và nhịp sinh học =====
  {
    id: 'sh-5-1', topic: t5, kind: 'kt',
    q: 'Theo tuyên bố đồng thuận năm 2015 của các hội y học giấc ngủ Hoa Kỳ, người lớn nên ngủ bao lâu mỗi đêm?',
    options: [
      'Khoảng 5–6 giờ, nếu cơ thể đã quen dần.',
      'Từ 7 giờ trở lên, đều đặn.',
      'Khoảng 6 giờ, cộng thêm một giấc trưa ngắn.',
      'Từ 9 giờ trở lên.',
    ],
    answer: 1,
    explain: 'Người lớn nên ngủ từ 7 giờ trở lên mỗi đêm [[S-SH-20]]. Đây là khuyến nghị đồng thuận, không phải con số cứng cho từng người; trẻ em và tuổi teen được khuyến nghị nhiều hơn [[S-SH-19]].',
  },
  {
    id: 'sh-5-2', topic: t5, kind: 'kt',
    q: 'Câu nào mô tả đúng cấu trúc một đêm ngủ của người lớn?',
    options: [
      'Giấc ngủ sâu kéo dài đều suốt đêm, REM chỉ xuất hiện vài phút trước khi thức dậy.',
      'Một chu kỳ dài duy nhất trong đêm, bắt đầu bằng REM rồi chuyển dần sang ngủ sâu đến sáng.',
      'Các chu kỳ khoảng 90 phút, nhưng REM chiếm ưu thế đầu đêm còn ngủ sâu chiếm ưu thế gần sáng.',
      'Nhiều chu kỳ khoảng 90 phút; đầu đêm nhiều ngủ sâu, gần sáng nhiều REM.',
    ],
    answer: 3,
    explain: 'Một đêm gồm nhiều chu kỳ NREM–REM khoảng 90 phút; nửa đầu đêm nhiều giấc ngủ sóng chậm, nửa sau nhiều REM [[S-SH-22]].',
  },
  {
    id: 'sh-5-3', topic: t5, kind: 'th',
    q: 'Bà nói cháu 16 tuổi "lười, ngủ trưa trật, tối thì thức khuya". Theo tổng quan của Carskadon, cách hiểu nào phù hợp hơn?',
    options: [
      'Nhịp sinh học tuổi teen dịch muộn, cộng thêm bài vở, màn hình, giờ học sớm.',
      'Cháu có thể đang mắc một rối loạn giấc ngủ nặng, nên cho cháu dùng thuốc ngủ để vào nếp sớm.',
      'Đây chủ yếu là thói quen xấu, vì nhịp sinh học tuổi teen về cơ bản giống như của trẻ nhỏ.',
      'Tuổi teen cần ngủ ít hơn người lớn, nên thức khuya một chút cũng không ảnh hưởng nhiều.',
    ],
    answer: 0,
    explain: 'Carskadon mô tả "cơn bão hoàn hảo": nhịp sinh học dịch muộn, áp lực ngủ tích chậm hơn, cùng các yếu tố xã hội và giờ học sớm [[S-SH-21]]. Tuổi teen được khuyến nghị ngủ nhiều hơn người lớn [[S-SH-19]].',
  },
  {
    id: 'sh-5-4', topic: t5, kind: 'kt',
    q: 'Kết quả về hệ glymphatic của Xie và cộng sự (2013) nên được hiểu thế nào?',
    options: [
      'Nghiên cứu cho thấy ở người, ngủ đủ giấc giúp phòng ngừa được bệnh Alzheimer.',
      'Đó là nghiên cứu về nội dung giấc mơ trong giai đoạn REM ở người trưởng thành.',
      'Kết quả trên chuột; ở người còn đang nghiên cứu.',
      'Hệ này hoạt động mạnh nhất khi thức.',
    ],
    answer: 2,
    explain: 'Nghiên cứu làm trên chuột; ở người, cơ chế và tầm quan trọng của nó còn đang được nghiên cứu [[S-SH-23]]. Nhảy sang "phòng được Alzheimer" là vượt xa bằng chứng.',
  },
  {
    id: 'sh-5-5', topic: t5, kind: 'th',
    q: 'Một phụ huynh đọc tổng quan của Hale và Guan (2015) rồi nói: "Vậy là điện thoại chắc chắn gây mất ngủ cho con tôi." Nhận xét nào chính xác nhất?',
    options: [
      'Đúng, vì tổng quan đã tổng hợp các thí nghiệm chứng minh quan hệ nhân quả rõ ràng.',
      'Chưa đúng, vì tổng quan không thấy liên hệ nào giữa dùng màn hình và giấc ngủ của trẻ.',
      'Chưa đúng, vì tổng quan chỉ nghiên cứu người lớn đi làm nên không áp dụng được cho trẻ.',
      'Có liên hệ, nhưng phần lớn là tương quan, chưa nói chắc được chiều nhân quả.',
    ],
    answer: 3,
    explain: 'Hale và Guan tổng quan trên trẻ tuổi đi học và vị thành niên, thấy màn hình liên quan với đi ngủ muộn và ngủ ít hơn; phần lớn là nghiên cứu tương quan [[S-SH-27]].',
  },
  {
    id: 'sh-5-6', topic: t5, kind: 'th',
    q: 'Ông ngáy rất to; bà kể có đêm ông như ngừng thở rồi thở hắt ra, ban ngày ông hay ngủ gật trước ti vi. Cả nhà nên làm gì?',
    options: [
      'Mua thuốc ngủ ở hiệu thuốc cho ông uống để ông ngủ sâu hơn và đỡ ngáy.',
      'Nhẹ nhàng rủ ông đi khám, vì ngáy to kèm ngừng thở và buồn ngủ ban ngày có thể là dấu hiệu ngưng thở khi ngủ.',
      'Coi là bình thường, vì người cao tuổi thường ngủ nông và ngáy nhiều hơn người trẻ.',
      'Cho ông ngủ phòng riêng để bà đỡ bị ồn, còn ông cứ ngủ theo thói quen cũ.',
    ],
    answer: 1,
    explain: 'Ngáy to, ngừng thở hoặc thở hắt khi ngủ và buồn ngủ nhiều ban ngày là những dấu hiệu NHLBI liệt kê cho ngưng thở khi ngủ, cần hỏi bác sĩ [[S-SH-26]]. Bài học không khuyên tự dùng thuốc ngủ.',
  },

  // ===== Bài 6: Hoạt động thần kinh cấp cao =====
  {
    id: 'sh-6-1', topic: t6, kind: 'kt',
    q: 'Pavlov nhận giải Nobel năm 1904 cho nghiên cứu về lĩnh vực nào?',
    options: [
      'Phản xạ có điều kiện ở chó.',
      'Hai hệ thống tín hiệu ở người.',
      'Các kiểu hoạt động thần kinh và khí chất.',
      'Sinh lý tiêu hóa.',
    ],
    answer: 3,
    explain: 'Giải Nobel Sinh lý học hoặc Y học năm 1904 trao cho Pavlov vì nghiên cứu sinh lý tiêu hóa [[S-SH-28]]; phản xạ có điều kiện là hướng ông phát triển sau đó [[S-SH-29]].',
  },
  {
    id: 'sh-6-2', topic: t6, kind: 'kt',
    q: 'Theo sách "Conditioned Reflexes" của Pavlov, điều gì xảy ra với một phản xạ đã bị dập tắt nếu để một thời gian nghỉ?',
    options: [
      'Có thể tự phục hồi một phần.',
      'Thường không quay lại nếu không được ghép cặp với thức ăn lần nữa.',
      'Chuyển dần thành một phản xạ không điều kiện, giống như có sẵn từ lúc sinh.',
      'Nó mạnh hơn trước.',
    ],
    answer: 0,
    explain: 'Pavlov mô tả hiện tượng tự phục hồi (spontaneous recovery) và coi đó là bằng chứng dập tắt là một quá trình ức chế chồng lên liên kết cũ, không xóa nó [[S-SH-29]].',
  },
  {
    id: 'sh-6-3', topic: t6, kind: 'th',
    q: 'Bé B. từng bị một con chó lớn sủa dữ, giờ sợ cả những con chó nhỏ hiền lành. Theo khái niệm của Pavlov, đây gần nhất với hiện tượng nào?',
    options: [
      'Phân biệt.',
      'Dập tắt.',
      'Khái quát.',
      'Ức chế ngoài.',
    ],
    answer: 2,
    explain: 'Khái quát là khi những kích thích giống kích thích ban đầu cũng gây ra phản ứng [[S-SH-29]]. Phân biệt là ngược lại: chỉ phản ứng với kích thích gốc. Nếu nỗi sợ ảnh hưởng nhiều đến sinh hoạt, nên hỏi chuyên gia.',
  },
  {
    id: 'sh-6-4', topic: t6, kind: 'th',
    q: 'Đọc mấy chữ "me chua chấm muối ớt", Lan thấy miệng tiết nước bọt dù không có quả me nào. Theo cách giáo trình tiếng Việt trình bày, đây là ví dụ về điều gì?',
    options: [
      'Phản xạ không điều kiện, vì tiết nước bọt là phản ứng bẩm sinh.',
      'Hệ thống tín hiệu thứ hai: chữ viết làm tín hiệu thay cho vật thật.',
      'Ức chế phân biệt, vì Lan phân biệt được chữ với quả thật.',
      'Hệ thống tín hiệu thứ nhất, vì chữ viết là kích thích thị giác trực tiếp.',
    ],
    answer: 1,
    explain: 'Giáo trình gọi lời nói, chữ viết làm tín hiệu là hệ thống tín hiệu thứ hai, "tín hiệu của tín hiệu" [[S-NM-02]]. Tiết nước bọt khi thức ăn vào miệng mới là phản xạ không điều kiện.',
  },
  {
    id: 'sh-6-5', topic: t6, kind: 'th',
    q: 'Một người đọc bảng kiểu thần kinh rồi kết luận: "Con mình kiểu yếu, ưu tư, nên đừng cho thi vào trường chuyên." Nhận xét nào phù hợp với bài học?',
    options: [
      'Hợp lý, vì kiểu thần kinh là đặc điểm bẩm sinh nên khó thay đổi qua giáo dục và rèn luyện.',
      'Hợp lý, miễn là đã cho con làm một bài trắc nghiệm kiểu thần kinh trên mạng để xác nhận lại.',
      'Chưa đúng ở chỗ gọi tên: theo giáo trình, kiểu yếu tương ứng với khí chất nóng nảy chứ không phải ưu tư.',
      'Không nên: cách chia này ít dùng trong nghiên cứu hiện nay, không phải công cụ để xếp loại.',
    ],
    answer: 3,
    explain: 'Kiểu thần kinh có giá trị lịch sử và giúp đọc giáo trình tiếng Việt [[S-NM-02]], nhưng không dùng để xếp loại người hay đoán tương lai. Theo giáo trình, kiểu yếu tương ứng với khí chất ưu tư, và khí chất chịu ảnh hưởng của giáo dục, môi trường.',
  },
  {
    id: 'sh-6-6', topic: t6, kind: 'kt',
    q: 'Trong sách năm 1927 của Pavlov, "ức chế ngoài" (external inhibition) là gì?',
    options: [
      'Một kích thích lạ, mạnh, xuất hiện bất ngờ làm gián đoạn phản xạ đang diễn ra; loại ức chế này không cần học.',
      'Phản xạ yếu dần khi kích thích có điều kiện cứ xuất hiện mà không còn được củng cố.',
      'Con vật chỉ phản ứng với kích thích gốc, không còn phản ứng với kích thích giống nó.',
      'Ức chế lan tỏa rộng khắp vỏ não, theo Pavlov là cơ sở của giấc ngủ.',
    ],
    answer: 0,
    explain: 'Ức chế ngoài (giáo trình tiếng Việt gọi là ức chế không điều kiện) do kích thích lạ gây ra [[S-SH-29]] [[S-NM-02]]. Phương án B là dập tắt, C là phân biệt; cả hai thuộc ức chế trong.',
  },
];
