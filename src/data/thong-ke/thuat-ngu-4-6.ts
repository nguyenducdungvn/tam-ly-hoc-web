// Thuật ngữ Anh–Việt của Học phần 5, chủ đề 4–6 (các thuật ngữ in đậm kèm tiếng Anh trong bài).
// bai là slug bài trong src/content/thong-ke/. Kiểu khai báo cục bộ; src/data/thuat-ngu.ts gộp danh sách này vào bảng thuật ngữ chung.
// Thuật ngữ đã có ở học phần khác (tổng thể, mẫu, cỡ mẫu, lực thống kê, độ lớn hiệu ứng, phân tích gộp) dùng đúng tên Việt và tên Anh
// như ở đó để bảng thuật ngữ gộp được.
export interface TermTK {
  vi: string;
  en: string;
  def: string;
  course: 'thong-ke';
  bai: string;
}

const b4 = '04-mau-tong-the-va-khoang-tin-cay';
const b5 = '05-kiem-dinh-gia-thuyet-va-gia-tri-p';
const b6 = '06-do-lon-hieu-ung-va-doc-con-so-trong-tin';
const k = 'thong-ke' as const;

export const terms: TermTK[] = [
  // Bài 4
  { vi: 'tổng thể', en: 'population', def: 'Toàn bộ nhóm người mà nghiên cứu muốn kết luận về họ.', course: k, bai: b4 },
  { vi: 'mẫu', en: 'sample', def: 'Nhóm người thực sự tham gia một nghiên cứu.', course: k, bai: b4 },
  { vi: 'cỡ mẫu', en: 'sample size', def: 'Số người (hoặc đơn vị) tham gia một nghiên cứu.', course: k, bai: b4 },
  { vi: 'sai số lấy mẫu', en: 'sampling error', def: 'Chênh lệch giữa con số của mẫu và giá trị thật của tổng thể, sinh ra do may rủi khi chỉ hỏi một phần; nhỏ đi khi mẫu lớn lên.', course: k, bai: b4 },
  { vi: 'phân bố mẫu', en: 'sampling distribution', def: 'Phân bố của một con số (như trung bình) qua rất nhiều lần lấy mẫu cùng cỡ; cho biết một lần lấy mẫu có thể trượt xa giá trị thật đến đâu.', course: k, bai: b4 },
  { vi: 'sai số chuẩn', en: 'standard error', def: 'Độ rộng của phân bố mẫu; với trung bình, bằng độ lệch chuẩn chia căn bậc hai của cỡ mẫu.', course: k, bai: b4 },
  { vi: 'luật số nhỏ', en: 'law of small numbers', def: 'Tên Tversky và Kahneman đặt cho niềm tin sai rằng mẫu nhỏ cũng phản ánh tổng thể gần như mẫu lớn.', course: k, bai: b4 },
  { vi: 'khoảng tin cậy', en: 'confidence interval', def: 'Khoảng quanh con số ước lượng; khoảng tin cậy 95% do một phương pháp mà nếu lặp lại nhiều lần sẽ bắt được giá trị thật trong khoảng 95% số lần.', course: k, bai: b4 },
  { vi: 'biên sai số', en: 'margin of error', def: 'Phần cộng trừ quanh con số ước lượng để tạo khoảng tin cậy, như "±3%" trong tin thăm dò; chỉ tính sai số lấy mẫu.', course: k, bai: b4 },
  { vi: 'trí tuệ đám đông', en: 'wisdom of crowds', def: 'Hiện tượng trung bình hay trung vị của nhiều ước đoán độc lập thường gần sự thật hơn phần lớn từng ước đoán; cần các ước đoán độc lập.', course: k, bai: b4 },

  // Bài 5
  { vi: 'kiểm định giả thuyết', en: 'hypothesis testing', def: 'Cách suy luận: tạm giả sử "không có gì đặc biệt", rồi xem dữ liệu đã thấy có hiếm trong giả định đó không.', course: k, bai: b5 },
  { vi: 'giả thuyết không', en: 'null hypothesis', def: 'Giả thuyết rằng không có khác biệt hay không có liên hệ; chữ "không" là một phần của tên gọi.', course: k, bai: b5 },
  { vi: 'giả thuyết đối', en: 'alternative hypothesis', def: 'Giả thuyết rằng có khác biệt hay có liên hệ, tức điều nhà nghiên cứu đang nghi.', course: k, bai: b5 },
  { vi: 'giá trị p', en: 'p-value', def: 'Xác suất, nếu giả thuyết không là đúng, thu được kết quả ít nhất cũng xa như đã thấy. Không phải xác suất giả thuyết đúng, không đo độ lớn hiệu ứng.', course: k, bai: b5 },
  { vi: 'mức ý nghĩa', en: 'significance level', def: 'Ngưỡng đặt trước để so với giá trị p, thường là 0,05; là quy ước.', course: k, bai: b5 },
  { vi: 'có ý nghĩa thống kê', en: 'statistically significant', def: 'Giá trị p nhỏ hơn mức ý nghĩa: kết quả khó giải thích chỉ bằng may rủi nếu giả thuyết không là đúng; không có nghĩa là lớn hay quan trọng.', course: k, bai: b5 },
  { vi: 'sai lầm loại I', en: 'Type I error', def: 'Kết luận có hiệu ứng trong khi thực ra không có (dương tính giả).', course: k, bai: b5 },
  { vi: 'sai lầm loại II', en: 'Type II error', def: 'Kết luận chưa thấy hiệu ứng trong khi hiệu ứng có thật (bỏ sót).', course: k, bai: b5 },
  { vi: 'lực thống kê', en: 'statistical power', def: 'Khả năng một nghiên cứu phát hiện được một hiệu ứng có thật; thấp khi mẫu nhỏ.', course: k, bai: b5 },
  { vi: 'kiểm định t', en: 't-test', def: 'Kiểm định xem trung bình của hai nhóm (hoặc hai lần đo trên cùng nhóm) có khác nhau nhiều hơn mức may rủi thường tạo ra không.', course: k, bai: b5 },
  { vi: 'kiểm định khi bình phương', en: 'chi-square test', def: 'Kiểm định cho dữ liệu đếm theo loại: tỉ lệ giữa các loại có khác mức mong đợi không, hai biến phân loại có liên quan không.', course: k, bai: b5 },
  { vi: 'phân tích phương sai', en: 'analysis of variance', def: 'Viết tắt ANOVA. Kiểm định xem trung bình của ba nhóm trở lên có khác nhau không.', course: k, bai: b5 },

  // Bài 6
  { vi: 'độ lớn hiệu ứng', en: 'effect size', def: 'Mức khác biệt hay mức liên hệ lớn cỡ nào, không chỉ là có hay không.', course: k, bai: b6 },
  { vi: 'd của Cohen', en: "Cohen's d", def: 'Chênh lệch giữa hai trung bình chia cho độ lệch chuẩn; mốc 0,2, 0,5, 0,8 cho nhỏ, vừa, lớn là quy ước của Cohen.', course: k, bai: b6 },
  { vi: 'ý nghĩa thực tiễn', en: 'practical significance', def: 'Khác biệt có đủ lớn để đáng quan tâm trong đời sống hay trong một quyết định không; khác với có ý nghĩa thống kê.', course: k, bai: b6 },
  { vi: 'nguy cơ tuyệt đối', en: 'absolute risk', def: 'Tỉ lệ người gặp một sự việc trong một nhóm, trong một khoảng thời gian, ví dụ 2 trên 1.000 người trong 5 năm.', course: k, bai: b6 },
  { vi: 'nguy cơ tương đối', en: 'relative risk', def: 'Tỉ số nguy cơ giữa hai nhóm, ví dụ 1 trên 1.000 so với 2 trên 1.000 cho tỉ số 0,5.', course: k, bai: b6 },
  { vi: 'giảm nguy cơ tương đối', en: 'relative risk reduction', def: 'Mức nguy cơ giảm đi tính theo phần trăm của nguy cơ ban đầu: từ 2 xuống 1 trên 1.000 là giảm 50%.', course: k, bai: b6 },
  { vi: 'giảm nguy cơ tuyệt đối', en: 'absolute risk reduction', def: 'Hiệu số giữa hai nguy cơ tuyệt đối: từ 2 xuống 1 trên 1.000 là giảm 1 trên 1.000, tức 0,1 điểm phần trăm.', course: k, bai: b6 },
  { vi: 'số người cần điều trị', en: 'number needed to treat', def: 'Số người cần dùng một biện pháp trong một khoảng thời gian để có thêm một người tránh được sự việc; bằng 1 chia mức giảm nguy cơ tuyệt đối.', course: k, bai: b6 },
  { vi: 'tần số tự nhiên', en: 'natural frequencies', def: 'Cách trình bày bằng số người trên một tổng cụ thể ("9 trên 98 người") thay cho phần trăm có điều kiện; giúp suy luận đúng hơn.', course: k, bai: b6 },
  { vi: 'phân tích gộp', en: 'meta-analysis', def: 'Dùng phép tính để gộp kết quả của nhiều nghiên cứu cùng câu hỏi thành một ước lượng chung.', course: k, bai: b6 },
  { vi: 'biểu đồ rừng', en: 'forest plot', def: 'Hình vẽ kết quả phân tích gộp: mỗi dòng một nghiên cứu (ước lượng và khoảng tin cậy), hình thoi dưới cùng là kết quả gộp.', course: k, bai: b6 },
];
