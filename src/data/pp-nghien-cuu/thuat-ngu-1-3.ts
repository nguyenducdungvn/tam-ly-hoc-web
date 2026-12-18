// Thuật ngữ Anh–Việt của Học phần 4 (Phương pháp nghiên cứu tâm lý học), chủ đề 1–3. Định dạng như src/data/sinh-hoc/thuat-ngu-1-3.ts nhưng course = 'pp-nghien-cuu'.
// Kiểu khai báo cục bộ, tương thích với Term trong src/data/thuat-ngu.ts (tệp đó gộp danh sách này vào bảng thuật ngữ chung).
// Mỗi thuật ngữ xuất hiện in đậm kèm tiếng Anh trong bài tương ứng (slug trong src/content/pp-nghien-cuu/).
// Một số thuật ngữ trùng tên Việt và tên Anh với Học phần 1, 2 (giả thuyết, tương quan, mẫu, tái lặp, thiết kế cắt ngang...) để trang /thuat-ngu/ gộp thành một mục.
export interface TermPP {
  vi: string;
  en: string;
  def: string;
  course: 'pp-nghien-cuu';
  bai: string;
}

const b1 = '01-tam-ly-hoc-biet-dieu-gi-bang-cach-nao';
const b2 = '02-do-luong-trong-tam-ly-hoc';
const b3 = '03-nghien-cuu-mo-ta-va-tuong-quan';
const k = 'pp-nghien-cuu' as const;

export const terms: TermPP[] = [
  // Bài 1
  { vi: 'thiên lệch xác nhận', en: 'confirmation bias', def: 'Xu hướng tìm và diễn giải thông tin theo hướng ủng hộ điều mình đã tin.', course: k, bai: b1 },
  { vi: 'thiên lệch "biết rồi mà"', en: 'hindsight bias', def: 'Xu hướng tin rằng mình đã lường trước được kết quả sau khi đã biết nó.', course: k, bai: b1 },
  { vi: 'phương pháp khoa học', en: 'scientific method', def: 'Vòng lặp quan sát, lý thuyết, giả thuyết, kiểm tra, công bố, bình duyệt và phản biện, rồi sửa lại lý thuyết.', course: k, bai: b1 },
  { vi: 'lý thuyết', en: 'theory', def: 'Lời giải thích có tổ chức, nối nhiều quan sát lại với nhau và cho phép suy ra điều chưa quan sát.', course: k, bai: b1 },
  { vi: 'giả thuyết', en: 'hypothesis', def: 'Một nhận định đủ cụ thể để kiểm tra bằng dữ liệu, có thể bị dữ liệu cho thấy là sai.', course: k, bai: b1 },
  { vi: 'bình duyệt', en: 'peer review', def: 'Việc những người cùng chuyên môn đọc và góp ý một bài nghiên cứu trước khi tạp chí đăng.', course: k, bai: b1 },
  { vi: 'tái lặp', en: 'replication', def: 'Nhóm nghiên cứu khác làm lại và xem có thấy kết quả tương tự không.', course: k, bai: b1 },
  { vi: 'khả năng bị bác bỏ', en: 'falsifiability', def: 'Theo Popper: một lý thuyết khoa học phải hình dung được kết quả quan sát nào sẽ cho thấy nó sai.', course: k, bai: b1 },
  { vi: 'khó bị bác bỏ', en: 'unfalsifiable', def: 'Lời giải thích khớp với mọi kết quả nên không thể thiết kế thí nghiệm cho thấy nó sai.', course: k, bai: b1 },
  { vi: 'bằng chứng giai thoại', en: 'anecdotal evidence', def: 'Chuyện kể từ kinh nghiệm của một vài người; sống động, dễ nhớ nhưng không có so sánh.', course: k, bai: b1 },
  { vi: 'nghiên cứu trường hợp', en: 'case study', def: 'Tìm hiểu rất sâu một người, một gia đình hay một nhóm nhỏ.', course: k, bai: b1 },
  { vi: 'nghiên cứu tương quan', en: 'correlational study', def: 'Đo hai hay nhiều biến ở cùng những người và xem chúng có thay đổi cùng nhau không, không can thiệp.', course: k, bai: b1 },
  { vi: 'thực nghiệm', en: 'experiment', def: 'Thiết kế chủ động thay đổi một yếu tố, giữ các yếu tố khác như nhau, thường chia nhóm ngẫu nhiên, rồi so sánh.', course: k, bai: b1 },
  { vi: 'tổng quan hệ thống', en: 'systematic review', def: 'Tìm mọi nghiên cứu về một câu hỏi theo quy trình định trước rồi đánh giá chúng.', course: k, bai: b1 },
  { vi: 'phân tích gộp', en: 'meta-analysis', def: 'Dùng phép tính để gộp kết quả của nhiều nghiên cứu cùng câu hỏi thành một ước lượng chung.', course: k, bai: b1 },

  // Bài 2
  { vi: 'cấu trúc tâm lý', en: 'psychological construct', def: 'Khái niệm giúp giải thích hành vi nhưng không quan sát trực tiếp được, như trí nhớ, lo âu, sự hài lòng.', course: k, bai: b2 },
  { vi: 'biến', en: 'variable', def: 'Đặc điểm có thể nhận giá trị khác nhau ở những người hoặc thời điểm khác nhau.', course: k, bai: b2 },
  { vi: 'định nghĩa thao tác', en: 'operational definition', def: 'Mô tả cụ thể cách làm để đo một khái niệm trong một nghiên cứu.', course: k, bai: b2 },
  { vi: 'thang đo định danh', en: 'nominal scale', def: 'Con số chỉ là nhãn phân nhóm; chỉ đếm được số người mỗi nhóm (Stevens).', course: k, bai: b2 },
  { vi: 'thang đo thứ bậc', en: 'ordinal scale', def: 'Con số cho biết thứ tự hơn kém nhưng không cho biết khoảng cách (Stevens).', course: k, bai: b2 },
  { vi: 'thang đo khoảng', en: 'interval scale', def: 'Khoảng cách đều nhau nhưng không có số 0 thật, như nhiệt độ theo độ C (Stevens).', course: k, bai: b2 },
  { vi: 'thang đo tỉ lệ', en: 'ratio scale', def: 'Khoảng cách đều và có số 0 thật, nên nói "gấp đôi" có nghĩa, như số giờ ngủ (Stevens).', course: k, bai: b2 },
  { vi: 'độ tin cậy', en: 'reliability', def: 'Mức độ một cách đo cho kết quả ổn định, nhất quán khi điều được đo không đổi.', course: k, bai: b2 },
  { vi: 'độ tin cậy lặp lại', en: 'test-retest reliability', def: 'Cùng một người làm cùng bài đo ở hai thời điểm gần nhau thì kết quả có gần nhau không.', course: k, bai: b2 },
  { vi: 'độ nhất quán nội bộ', en: 'internal consistency', def: 'Các câu trong cùng một bảng hỏi, vốn đo cùng một điều, có đi cùng chiều với nhau không.', course: k, bai: b2 },
  { vi: 'độ tin cậy giữa người chấm', en: 'inter-rater reliability', def: 'Hai người đánh giá độc lập có cho kết quả giống nhau không.', course: k, bai: b2 },
  { vi: 'độ hiệu lực', en: 'validity', def: 'Mức độ một cách đo thực sự đo điều nó định đo, và kết luận rút ra từ con số ấy là đúng đắn.', course: k, bai: b2 },
  { vi: 'độ hiệu lực nội dung', en: 'content validity', def: 'Các câu hỏi có bao phủ đủ các mặt của khái niệm cần đo không.', course: k, bai: b2 },
  { vi: 'độ hiệu lực tiêu chí', en: 'criterion validity', def: 'Điểm đo có liên quan với một tiêu chí bên ngoài mà nó đáng ra phải liên quan không.', course: k, bai: b2 },
  { vi: 'độ hiệu lực cấu trúc', en: 'construct validity', def: 'Thước đo có phản ánh đúng cấu trúc tâm lý mà lý thuyết mô tả không, xét qua quan hệ với những điều khác (Cronbach và Meehl, 1955).', course: k, bai: b2 },
  { vi: 'tự báo cáo', en: 'self-report', def: 'Người tham gia tự trả lời về suy nghĩ, cảm xúc, hành vi của mình qua bảng hỏi hay phỏng vấn.', course: k, bai: b2 },
  { vi: 'thiên lệch mong muốn xã hội', en: 'social desirability bias', def: 'Xu hướng trả lời câu hỏi nhạy cảm theo hướng được xã hội chấp nhận.', course: k, bai: b2 },
  { vi: 'dịch ngược', en: 'back-translation', def: 'Nhờ người khác dịch bản đã dịch trở lại ngôn ngữ gốc mà không xem bản gốc, rồi so để tìm chỗ lệch nghĩa.', course: k, bai: b2 },

  // Bài 3
  { vi: 'nghiên cứu mô tả', en: 'descriptive research', def: 'Nghiên cứu trả lời "cái gì, bao nhiêu, ra sao", chưa trả lời "vì sao".', course: k, bai: b3 },
  { vi: 'quan sát tự nhiên', en: 'naturalistic observation', def: 'Quan sát và ghi lại hành vi ở nơi nó vẫn diễn ra, không can thiệp.', course: k, bai: b3 },
  { vi: 'nghiên cứu trường hợp', en: 'case study', def: 'Tìm hiểu rất sâu một người, một gia đình hay một nhóm nhỏ; ví dụ bệnh nhân H.M.', course: k, bai: b3 },
  { vi: 'khảo sát', en: 'survey', def: 'Hỏi nhiều người cùng một bộ câu hỏi, qua bảng hỏi hoặc phỏng vấn.', course: k, bai: b3 },
  { vi: 'tổng thể', en: 'population', def: 'Toàn bộ nhóm người mà nghiên cứu muốn kết luận về họ.', course: k, bai: b3 },
  { vi: 'mẫu', en: 'sample', def: 'Nhóm người thực sự tham gia một nghiên cứu.', course: k, bai: b3 },
  { vi: 'mẫu ngẫu nhiên', en: 'random sample', def: 'Mẫu mà mỗi người trong tổng thể đều có cơ hội như nhau được chọn.', course: k, bai: b3 },
  { vi: 'mẫu thuận tiện', en: 'convenience sample', def: 'Mẫu gồm những người dễ tiếp cận; rẻ, nhanh nhưng dễ lệch so với tổng thể.', course: k, bai: b3 },
  { vi: 'sai lệch chọn mẫu', en: 'sampling bias', def: 'Mẫu khác tổng thể một cách có hệ thống do cách chọn; mẫu lớn không sửa được.', course: k, bai: b3 },
  { vi: 'thiết kế cắt ngang', en: 'cross-sectional design', def: 'Đo cùng lúc nhiều nhóm tuổi rồi so sánh; nhanh nhưng lẫn khác biệt giữa các thế hệ.', course: k, bai: b3 },
  { vi: 'thiết kế theo dõi dọc', en: 'longitudinal design', def: 'Theo dõi cùng một nhóm người qua nhiều năm; thấy được thay đổi của chính họ nhưng tốn kém, có người bỏ cuộc.', course: k, bai: b3 },
  { vi: 'nghiên cứu tương quan', en: 'correlational study', def: 'Đo hai hay nhiều biến ở cùng những người và xem chúng có thay đổi cùng nhau không, không can thiệp.', course: k, bai: b3 },
  { vi: 'tương quan', en: 'correlation', def: 'Hai điều cùng thay đổi với nhau; chưa chắc cái này gây ra cái kia.', course: k, bai: b3 },
  { vi: 'tương quan dương', en: 'positive correlation', def: 'Biến này cao thì biến kia cũng thường cao.', course: k, bai: b3 },
  { vi: 'tương quan âm', en: 'negative correlation', def: 'Biến này cao thì biến kia thường thấp; "âm" chỉ là ngược chiều, không có nghĩa là xấu.', course: k, bai: b3 },
  { vi: 'hệ số tương quan', en: 'correlation coefficient', def: 'Con số r từ −1 đến +1: dấu cho biết chiều, độ lớn cho biết mức chặt chẽ của quan hệ theo đường thẳng.', course: k, bai: b3 },
  { vi: 'biểu đồ phân tán', en: 'scatterplot', def: 'Đồ thị mỗi người là một chấm, trục ngang là biến thứ nhất, trục dọc là biến thứ hai.', course: k, bai: b3 },
  { vi: 'chiều nhân quả ngược', en: 'reverse causation', def: 'Khi A và B đi cùng nhau vì B gây ra A, chứ không phải A gây ra B.', course: k, bai: b3 },
  { vi: 'biến thứ ba', en: 'third variable', def: 'Một yếu tố khác gây ra cả hai biến, làm chúng tương quan dù không biến nào gây ra biến kia.', course: k, bai: b3 },
];
