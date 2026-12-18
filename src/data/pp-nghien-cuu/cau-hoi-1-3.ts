// Câu tự kiểm tra Học phần 4 (Phương pháp nghiên cứu tâm lý học), chủ đề 1–3.
// Cùng cấu trúc với src/data/sinh-hoc/cau-hoi-1-3.ts. kind 'th' = câu tình huống (vận dụng).
// topic là slug bài trong src/content/pp-nghien-cuu/. Đáp án: chỉ số (0 = A) trong options.
// Kiểm tỉ lệ đáp án đúng là phương án dài nhất: npm run dem-dap-an -- src/data/pp-nghien-cuu/cau-hoi-1-3.ts
// Nhân vật, tin tức và số liệu trong câu tình huống đều là hư cấu.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t1 = '01-tam-ly-hoc-biet-dieu-gi-bang-cach-nao';
const t2 = '02-do-luong-trong-tam-ly-hoc';
const t3 = '03-nghien-cuu-mo-ta-va-tuong-quan';

export const questions: Question[] = [
  // ===== Bài 1: Tâm lý học biết điều gì bằng cách nào =====
  {
    id: 'pp-1-1', topic: t1, kind: 'kt',
    q: 'Thiên lệch xác nhận (confirmation bias) là gì?',
    options: [
      'Xu hướng tin rằng mình đã đoán trước được kết quả sau khi biết kết quả ấy.',
      'Xu hướng tìm và diễn giải thông tin theo hướng ủng hộ điều mình đã tin.',
      'Xu hướng làm theo ý kiến số đông trong nhóm để tránh va chạm với người khác.',
      'Xu hướng đánh giá thấp những thông tin đến từ người lạ trên mạng xã hội.',
    ],
    answer: 1,
    explain: 'Nickerson (1998) mô tả thiên lệch xác nhận là hiện tượng phổ biến, xuất hiện dưới nhiều dạng: ta tìm và diễn giải bằng chứng nghiêng về điều đã tin [[S-PP-01]]. Phương án A là thiên lệch "biết rồi mà" [[S-NM-12]].',
  },
  {
    id: 'pp-1-2', topic: t1, kind: 'kt',
    q: 'Theo ý của Popper, một nhận định có "khả năng bị bác bỏ" (falsifiability) nghĩa là gì?',
    options: [
      'Nhận định đã được nhiều thí nghiệm xác nhận nên rất khó bị ai bác bỏ.',
      'Nhận định được đông đảo nhà khoa học đồng ý trong một thời gian dài.',
      'Có thể hình dung một kết quả mà nếu xảy ra thì nhận định là sai.',
      'Nhận định đã qua bình duyệt của đồng nghiệp trước khi được công bố.',
    ],
    answer: 2,
    explain: 'Popper đề xuất rằng lý thuyết khoa học phải "dám" bị dữ liệu cho thấy là sai [[S-PP-23]]. Lời giải thích khớp với mọi kết quả thì không kiểm tra được. Việc lấy tiêu chí này làm ranh giới duy nhất của khoa học vẫn còn được tranh luận.',
  },
  {
    id: 'pp-1-3', topic: t1, kind: 'kt',
    q: 'Phép thử then chốt nào cho thấy con ngựa Hans "thông minh" thật ra không biết tính?',
    options: [
      'Để người hỏi không biết đáp án; khi đó Hans không còn trả lời đúng.',
      'Cho Hans làm phép nhân lớn và thấy nó chỉ làm đúng các phép cộng nhỏ.',
      'Ngừng cho Hans ăn thưởng và thấy nó gõ móng sai ngay từ câu đầu.',
      'Thay ông von Osten bằng người lạ và thấy Hans từ chối trả lời.',
    ],
    answer: 0,
    explain: 'Pfungst thấy Hans thất bại khi người hỏi không biết đáp án: con ngựa dựa vào tín hiệu vô ý của người hỏi [[S-PP-06]]. Đây là mầm mống của cách làm "mù" (bài 4).',
  },
  {
    id: 'pp-1-4', topic: t1, kind: 'th',
    q: 'Bà Tâm bán vải ở chợ (hư cấu) tin rằng "hôm nào mặc áo đỏ là bán đắt hàng, tôi thấy rõ lắm". Cách nào kiểm tra niềm tin này tốt nhất?',
    options: [
      'Hỏi thêm các bà bán hàng khác trong chợ xem họ có cùng cảm nhận không.',
      'Nhớ lại những ngày bán đắt nhất năm ngoái xem hôm ấy đã mặc áo màu gì.',
      'Ghi doanh thu mọi ngày cùng màu áo trong vài tháng rồi so sánh.',
      'Tìm đọc trên mạng một bài viết về ý nghĩa may mắn của màu đỏ.',
    ],
    answer: 2,
    explain: 'Ghi đủ mọi ngày (cả ngày đỏ mà bán ế, ngày màu khác mà bán đắt) giúp tránh thiên lệch xác nhận [[S-PP-01]] và việc chỉ nhớ những ngày dễ nhớ [[S-UD-03]]. Nhớ lại hay hỏi cảm nhận người khác vẫn dựa vào trí nhớ có chọn lọc.',
  },
  {
    id: 'pp-1-5', topic: t1, kind: 'th',
    q: 'Ông Hải (hư cấu) chia sẻ: "Bố tôi uống trà đặc mỗi ngày, sống đến chín mươi lăm tuổi. Vậy trà đặc giúp sống thọ." Đây là loại bằng chứng nào?',
    options: [
      'Bằng chứng giai thoại: chuyện của một người, không có nhóm so sánh.',
      'Nghiên cứu tương quan, vì đã có hai biến là uống trà và tuổi thọ.',
      'Thực nghiệm, vì người bố đã chủ động uống trà đều đặn nhiều năm liền.',
      'Phân tích gộp, vì đã gộp nhiều năm kinh nghiệm sống của cả gia đình.',
    ],
    answer: 0,
    explain: 'Chuyện của một người là bằng chứng giai thoại, bậc thấp nhất của thang bằng chứng: không có số liệu nhiều người, không có nhóm so sánh, và người ta dễ nhớ những ví dụ khớp với niềm tin [[S-PP-01]]. Không có nghĩa trà có hại hay có lợi; chỉ là câu chuyện này chưa đủ để kết luận.',
  },
  {
    id: 'pp-1-6', topic: t1, kind: 'th',
    q: 'Một khóa học "chữa lành năng lượng" (hư cấu) quảng cáo: "Ai thấy khá hơn là nhờ năng lượng; ai chưa thấy gì là do chưa đủ tin." Nhận xét nào phù hợp nhất với bài học?',
    options: [
      'Lời giải thích đúng, vì đã có nhiều học viên thấy khá hơn sau khóa học.',
      'Lời giải thích khớp với mọi kết quả nên không kiểm tra được.',
      'Cần thêm vài lời chứng thực của học viên cũ thì mới đánh giá được.',
      'Lời giải thích đúng với người tin, và chỉ sai với người không tin.',
    ],
    answer: 1,
    explain: 'Khi mọi kết quả đều được giải thích là phù hợp, nhận định không có khả năng bị bác bỏ [[S-PP-23]]. Lời chứng thực của học viên là bằng chứng giai thoại, thêm bao nhiêu cũng không thay được một phép kiểm tra có so sánh.',
  },

  // ===== Bài 2: Đo lường trong tâm lý học =====
  {
    id: 'pp-2-1', topic: t2, kind: 'kt',
    q: 'Định nghĩa thao tác (operational definition) là gì?',
    options: [
      'Mô tả cụ thể cách làm để đo một khái niệm trong một nghiên cứu.',
      'Cách từ điển tiếng Việt giải thích một khái niệm tâm lý học.',
      'Kế hoạch các phép tính thống kê sẽ dùng sau khi đã có dữ liệu.',
      'Định nghĩa do hội đồng chuyên gia thống nhất và công nhận chính thức.',
    ],
    answer: 0,
    explain: 'Định nghĩa thao tác trả lời câu "đo bằng cách làm cụ thể nào", ví dụ trí nhớ trong thử nghiệm của Erickson là kết quả một bài trí nhớ không gian [[S-SH-32]]. Mỗi định nghĩa thao tác chỉ nắm được một phần của khái niệm.',
  },
  {
    id: 'pp-2-2', topic: t2, kind: 'kt',
    q: 'Theo cách chia bốn thang đo của Stevens, ví dụ nào thuộc thang đo tỉ lệ (ratio scale)?',
    options: [
      'Nhiệt độ phòng học tính theo độ C.',
      'Số giờ ngủ mỗi đêm của một người.',
      'Xếp hạng thi đua của các lớp trong trường.',
      'Mã số phòng ban trong một công ty.',
    ],
    answer: 1,
    explain: 'Thang tỉ lệ có khoảng cách đều và số 0 thật, nên nói "gấp đôi" có nghĩa: ngủ 8 tiếng gấp đôi 4 tiếng [[S-PP-02]]. Độ C là thang khoảng (0 °C không phải "không có nhiệt"), xếp hạng là thứ bậc, mã phòng ban là định danh.',
  },
  {
    id: 'pp-2-3', topic: t2, kind: 'kt',
    q: 'Một chiếc cân lần nào cũng cho kết quả nặng hơn thực tế đúng 2 kg. Nhận định nào đúng về chiếc cân này?',
    options: [
      'Độ hiệu lực cao nhưng độ tin cậy kém, vì kết quả lệch khỏi thực tế.',
      'Kém cả độ tin cậy lẫn độ hiệu lực, vì sai số lên tới 2 kg mỗi lần.',
      'Tốt cả hai mặt, vì sai lệch lặp lại đều đặn như nhau qua các lần cân.',
      'Độ tin cậy cao nhưng độ hiệu lực kém.',
    ],
    answer: 3,
    explain: 'Kết quả ổn định (tin cậy) nhưng ổn định ở chỗ sai (không đúng cân nặng thật): giống các phát bắn chụm lại nhưng lệch tâm. Độ tin cậy là điều kiện cần nhưng chưa đủ cho độ hiệu lực [[S-NM-02]].',
  },
  {
    id: 'pp-2-4', topic: t2, kind: 'th',
    q: 'Anh Tùng (hư cấu) làm khảo sát nội bộ, yêu cầu ghi họ tên và gửi về phòng nhân sự, có câu "Bạn có hài lòng với quản lý trực tiếp không?". 90% chọn "Có". Điều đáng lo nhất khi đọc con số này là gì?',
    options: [
      'Câu hỏi Có/Không thuộc thang tỉ lệ nên không được tính phần trăm.',
      'Người trả lời không ẩn danh nên dễ chọn câu trả lời "an toàn".',
      'Tỉ lệ 90% cao bất thường nên nhiều khả năng do nhập liệu nhầm.',
      'Khảo sát nên hỏi thêm tuổi và quê quán thì kết quả mới chính xác.',
    ],
    answer: 1,
    explain: 'Với câu hỏi nhạy cảm, người trả lời có xu hướng nói theo hướng được chấp nhận: thiên lệch mong muốn xã hội [[S-PP-04]]. Ẩn danh thường được xem là giúp giảm thiên lệch này. Câu Có/Không là thang định danh, vẫn đếm phần trăm được.',
  },
  {
    id: 'pp-2-5', topic: t2, kind: 'th',
    q: 'Chị Nhàn (hư cấu) muốn dùng một bảng hỏi tiếng Anh về căng thẳng để hỏi phụ huynh trong xã mình. Cách làm nào phù hợp nhất?',
    options: [
      'Dịch bằng công cụ tự động rồi dùng ngay điểm chuẩn của bản gốc để xếp mức.',
      'Dịch, nhờ người khác dịch ngược, hỏi thử vài người, rồi kiểm tra lại.',
      'Giữ nguyên tiếng Anh để khỏi sai nghĩa và nhờ con cháu đọc giúp ông bà.',
      'Bỏ bớt những câu khó dịch, giữ các câu còn lại và cách chấm của bản gốc.',
    ],
    answer: 1,
    explain: 'Dịch bảng hỏi không chỉ là dịch chữ: cần dịch ngược để tìm chỗ lệch nghĩa, hỏi thử xem người Việt hiểu thế nào, rồi kiểm tra lại độ tin cậy và độ hiệu lực trên người Việt; điểm chuẩn nước ngoài không áp thẳng được (nhận định chung trong bài, liên hệ mẫu WEIRD [[S-NM-11]]).',
  },
  {
    id: 'pp-2-6', topic: t2, kind: 'th',
    q: 'Em gái bạn làm bài "Test trầm cảm 2 phút" trên mạng, ra kết quả "trầm cảm nặng" và rất hoảng. Phản hồi nào phù hợp nhất?',
    options: [
      'Bảo em làm lại vài lần nữa rồi lấy kết quả trung bình cho chính xác hơn.',
      'Bảo em đừng tin mấy bài test vớ vẩn trên mạng, rồi chuyển sang chuyện khác cho em vui.',
      'Tìm một bài test khác cho kết quả nhẹ hơn để em yên tâm đi ngủ.',
      'Bài test không phải chẩn đoán; hỏi em đang thấy thế nào, nếu cần cùng đi gặp chuyên gia.',
    ],
    answer: 3,
    explain: 'Bài test trên mạng không phải công cụ chẩn đoán (nhận định chung trong bài). Không nên gạt đi cảm xúc của em, cũng không dựa vào bài test để kết luận theo hướng nào. Nếu em buồn bã kéo dài, mất ngủ nhiều tuần hay có ý nghĩ làm hại bản thân, hãy tìm bác sĩ hoặc chuyên gia tâm lý.',
  },

  // ===== Bài 3: Nghiên cứu mô tả và tương quan =====
  {
    id: 'pp-3-1', topic: t3, kind: 'kt',
    q: 'Mẫu thuận tiện (convenience sample) là gì?',
    options: [
      'Mẫu bốc thăm từ danh sách toàn bộ tổng thể cần nghiên cứu.',
      'Mẫu gồm những người được theo dõi lặp lại qua nhiều năm liền.',
      'Mẫu đủ lớn để kết quả gần như không còn bị may rủi chi phối nữa.',
      'Mẫu gồm những người dễ tiếp cận, như người theo dõi một trang mạng.',
    ],
    answer: 3,
    explain: 'Mẫu thuận tiện rẻ và nhanh nhưng dễ lệch so với tổng thể. Ở tầm cả ngành, việc phần lớn nghiên cứu lấy người tham gia từ các xã hội WEIRD cũng hạn chế việc khái quát [[S-NM-11]].',
  },
  {
    id: 'pp-3-2', topic: t3, kind: 'kt',
    q: 'So sánh hai hệ số tương quan r = −0,7 và r = +0,3. Nhận định nào đúng?',
    options: [
      'r = +0,3 cho thấy quan hệ chặt hơn, vì đây là tương quan dương.',
      'r = −0,7 cho thấy 70% số người có hai kết quả ngược chiều nhau.',
      'r = −0,7 chặt hơn; hai biến đi ngược chiều nhau.',
      'Không thể so sánh được, vì hai hệ số này mang dấu khác nhau.',
    ],
    answer: 2,
    explain: 'Dấu cho biết chiều, độ lớn (bỏ dấu) cho biết mức chặt chẽ: 0,7 lớn hơn 0,3. r không phải tỉ lệ phần trăm người, và nói về cả nhóm chứ không về từng người (nhận định chung, xem giáo trình [[S-NM-02]]).',
  },
  {
    id: 'pp-3-3', topic: t3, kind: 'kt',
    q: 'Vì sao so sánh cắt ngang người 70 tuổi với người 30 tuổi hôm nay có thể làm sai kết luận về tác động của tuổi già?',
    options: [
      'Vì người lớn tuổi thường bỏ cuộc giữa chừng trong các nghiên cứu dài.',
      'Vì nó trộn tác động của tuổi với khác biệt giữa các thế hệ.',
      'Vì phải đo một người nhiều lần nên người ấy dần quen với bài kiểm tra.',
      'Vì người trẻ thường trả lời theo hướng được xã hội chấp nhận nhiều hơn.',
    ],
    answer: 1,
    explain: 'Hai nhóm tuổi lớn lên trong những thời kỳ khác nhau (trường lớp, công nghệ). Kết quả cắt ngang và theo dõi dọc có thể khác nhau về cùng câu hỏi [[S-PD-19]]. Bỏ cuộc và quen bài là điểm yếu của thiết kế theo dõi dọc.',
  },
  {
    id: 'pp-3-4', topic: t3, kind: 'th',
    q: 'Một bài đăng (hư cấu) viết: "Nước nào ăn nhiều sô-cô-la thì có nhiều người đoạt giải Nobel hơn. Hãy cho con ăn sô-cô-la mỗi ngày!" Lời phản biện nào hợp lý nhất?',
    options: [
      'Sô-cô-la có nhiều đường nên khó có thể tốt cho trí não của trẻ em.',
      'Giải Nobel được trao theo từng lĩnh vực riêng nên không thể đem so sánh giữa các nước với nhau.',
      'Mức giàu của quốc gia có thể kéo cả hai lên; số liệu cả nước không nói về từng người.',
      'Cần chờ thêm vài năm nữa xem tương quan này còn giữ được hay không.',
    ],
    answer: 2,
    explain: 'Bài của Messerli (2012) về sô-cô-la và giải Nobel là ví dụ tương quan giữa các quốc gia, được PubMed xếp vào chủ đề hài hước [[S-PP-22]]. Biến thứ ba (mức giàu có) và việc suy từ số liệu cả nước sang từng người là hai lỗ hổng chính (phân tích của bài học).',
  },
  {
    id: 'pp-3-5', topic: t3, kind: 'th',
    q: 'Cô Duyên (hư cấu) thấy học sinh ngồi bàn đầu có điểm cao hơn, nên định cho cả lớp luân phiên lên bàn đầu để nâng điểm. Điều cần cân nhắc trước tiên là gì?',
    options: [
      'Thu thêm số liệu một học kỳ nữa để kết luận về chỗ ngồi vững hơn hẳn trước khi đổi.',
      'Nên đổi chỗ ngay vì tương quan giữa vị trí ngồi và điểm số đã khá rõ.',
      'Em chăm học có thể tự chọn bàn đầu; tương quan chưa cho biết chỗ ngồi gây ra điểm.',
      'Nên hỏi ý kiến phụ huynh vì họ hiểu con mình hơn giáo viên chủ nhiệm.',
    ],
    answer: 2,
    explain: 'Có thể có chiều nhân quả ngược (em vốn chăm học chọn ngồi bàn đầu) hoặc biến thứ ba (thị lực, sự quan tâm của gia đình). Muốn biết chỗ ngồi có gây ra thay đổi không, cần thiết kế có can thiệp và so sánh (bài 4). Như nghiên cứu tài xế taxi, tương quan chưa đủ để kết luận nhân quả [[S-SH-09]].',
  },
  {
    id: 'pp-3-6', topic: t3, kind: 'th',
    q: 'Một trang mạng về nuôi con (hư cấu) khảo sát 10.000 người theo dõi trang rồi viết: "Kết quả phản ánh chính xác suy nghĩ của phụ huynh Việt Nam." Nhận xét nào đúng?',
    options: [
      'Mẫu lớn giảm may rủi nhưng không sửa được việc mẫu chỉ gồm người theo dõi trang.',
      'Đúng, vì mười nghìn người là một mẫu đủ lớn để đại diện cho phụ huynh cả nước.',
      'Cần ít nhất một trăm nghìn người thì mới kết luận về cả nước được.',
      'Kết quả khó dùng được vì khảo sát trực tuyến thường kém trung thực hơn khảo sát giấy.',
    ],
    answer: 0,
    explain: 'Đây là mẫu thuận tiện, tự chọn: chỉ những người theo dõi trang và muốn trả lời. Mẫu lớn không sửa được sai lệch chọn mẫu; kết quả chỉ nói về những người đã trả lời (nhận định chung trong bài; liên hệ giới hạn mẫu [[S-NM-11]]).',
  },
];
