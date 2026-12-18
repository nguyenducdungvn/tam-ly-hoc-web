// Thuật ngữ Anh–Việt của Học phần 5 (Thống kê cho tâm lý học), chủ đề 1–3. Định dạng như src/data/pp-nghien-cuu/thuat-ngu-1-3.ts nhưng course = 'thong-ke'.
// Kiểu khai báo cục bộ, tương thích với Term trong src/data/thuat-ngu.ts (tệp đó gộp danh sách này vào bảng thuật ngữ chung).
// Mỗi thuật ngữ xuất hiện in đậm kèm tiếng Anh trong bài tương ứng (slug trong src/content/thong-ke/).
// Một số thuật ngữ trùng tên Việt và tên Anh với Học phần 4 (biến, tổng thể, mẫu, tương quan, hệ số tương quan, biểu đồ phân tán, biến thứ ba) để trang /thuat-ngu/ gộp thành một mục.
export interface TermTK {
  vi: string;
  en: string;
  def: string;
  course: 'thong-ke';
  bai: string;
}

const b1 = '01-du-lieu-bien-va-bieu-do';
const b2 = '02-trung-tam-va-do-phan-tan';
const b3 = '03-tuong-quan-hoi-quy-va-nhung-cai-bay';
const k = 'thong-ke' as const;

export const terms: TermTK[] = [
  // Bài 1
  { vi: 'thống kê mô tả', en: 'descriptive statistics', def: 'Tóm tắt những gì đã đo được bằng bảng, biểu đồ và vài con số như trung bình, độ lệch chuẩn.', course: k, bai: b1 },
  { vi: 'thống kê suy luận', en: 'inferential statistics', def: 'Đi từ một mẫu đã đo đến kết luận về tổng thể lớn hơn, kèm cho biết kết luận có thể sai đến đâu vì may rủi.', course: k, bai: b1 },
  { vi: 'tổng thể', en: 'population', def: 'Toàn bộ nhóm người (hay sự vật) mà ta muốn kết luận về họ.', course: k, bai: b1 },
  { vi: 'mẫu', en: 'sample', def: 'Nhóm người thật sự được đo, lấy ra từ tổng thể.', course: k, bai: b1 },
  { vi: 'dữ liệu', en: 'data', def: 'Những gì được ghi lại khi quan sát hay đo; thường xếp thành bảng, mỗi hàng một người, mỗi cột một biến.', course: k, bai: b1 },
  { vi: 'biến', en: 'variable', def: 'Đặc điểm có thể nhận giá trị khác nhau ở những người hoặc thời điểm khác nhau.', course: k, bai: b1 },
  { vi: 'biến định tính', en: 'categorical variable', def: 'Biến chia người vào các nhóm, giá trị là nhãn (quê quán, phương tiện đi học); không tính trung bình được.', course: k, bai: b1 },
  { vi: 'biến định lượng', en: 'quantitative variable', def: 'Biến là con số đo một lượng có nghĩa (giờ ngủ, thời gian phản ứng); cộng trừ và tính trung bình có nghĩa.', course: k, bai: b1 },
  { vi: 'bảng tần số', en: 'frequency table', def: 'Bảng ghi mỗi giá trị (hay mỗi khoảng giá trị) xuất hiện bao nhiêu lần.', course: k, bai: b1 },
  { vi: 'tần số', en: 'frequency', def: 'Số lần một giá trị xuất hiện trong dữ liệu.', course: k, bai: b1 },
  { vi: 'tần suất', en: 'relative frequency', def: 'Tần số chia cho tổng số, thường viết dạng phần trăm; giúp so các nhóm có cỡ khác nhau.', course: k, bai: b1 },
  { vi: 'biểu đồ cột', en: 'bar chart', def: 'Biểu đồ vẽ mỗi nhóm của một biến định tính thành một cột; các cột tách rời, đổi thứ tự được.', course: k, bai: b1 },
  { vi: 'biểu đồ tần suất', en: 'histogram', def: 'Biểu đồ cho biến định lượng: trục ngang chia thành các khoảng liền nhau, cột cao bằng số người trong khoảng; các cột đứng sát nhau.', course: k, bai: b1 },
  { vi: 'phân bố', en: 'distribution', def: 'Cách các giá trị của một biến trải ra: giá trị nào nhiều, giá trị nào ít.', course: k, bai: b1 },
  { vi: 'phân bố đối xứng', en: 'symmetric distribution', def: 'Phân bố có hai nửa trái phải gần như soi gương quanh đỉnh ở giữa.', course: k, bai: b1 },
  { vi: 'phân bố lệch', en: 'skewed distribution', def: 'Phân bố có một đuôi kéo dài về một phía; lệch phải là đuôi dài phía số lớn (như thu nhập), lệch trái là đuôi dài phía số nhỏ.', course: k, bai: b1 },
  { vi: 'phân bố hai đỉnh', en: 'bimodal distribution', def: 'Phân bố có hai chỗ tập trung tách nhau; thường gợi ý hai nhóm khác nhau bị trộn chung.', course: k, bai: b1 },
  { vi: 'bộ tứ Anscombe', en: "Anscombe's quartet", def: 'Bốn bộ dữ liệu do Anscombe (1973) tạo ra, cùng trung bình, độ phân tán, tương quan và đường hồi quy nhưng vẽ ra rất khác nhau; nhắc rằng phải nhìn dữ liệu.', course: k, bai: b1 },

  // Bài 2
  { vi: 'trung bình', en: 'mean', def: 'Tổng các giá trị chia cho số giá trị. Bị kéo mạnh bởi giá trị ngoại lai và về phía đuôi của phân bố lệch.', course: k, bai: b2 },
  { vi: 'trung vị', en: 'median', def: 'Giá trị đứng giữa khi xếp các giá trị theo thứ tự; số lượng chẵn thì lấy trung bình hai giá trị giữa. Ít bị ảnh hưởng bởi giá trị ngoại lai.', course: k, bai: b2 },
  { vi: 'yếu vị', en: 'mode', def: 'Giá trị gặp nhiều nhất; dùng được cả với biến định tính.', course: k, bai: b2 },
  { vi: 'giá trị ngoại lai', en: 'outlier', def: 'Giá trị nằm tách hẳn khỏi phần còn lại của dữ liệu; có thể là lỗi ghi chép hoặc là thật.', course: k, bai: b2 },
  { vi: 'khoảng biến thiên', en: 'range', def: 'Giá trị lớn nhất trừ giá trị nhỏ nhất; dễ tính nhưng chỉ dựa vào hai đầu nên nhạy với giá trị ngoại lai.', course: k, bai: b2 },
  { vi: 'độ lệch chuẩn', en: 'standard deviation', def: 'Thước đo độ phân tán: nói gần đúng là mỗi giá trị thường cách trung bình bao xa; bằng căn bậc hai của phương sai. Viết tắt trong bài báo là SD.', course: k, bai: b2 },
  { vi: 'phương sai', en: 'variance', def: 'Trung bình của bình phương các độ lệch so với trung bình (khi ước lượng từ mẫu thường chia cho n − 1).', course: k, bai: b2 },
  { vi: 'phân bố chuẩn', en: 'normal distribution', def: 'Phân bố đối xứng hình chuông, trung bình, trung vị và yếu vị trùng nhau; xác định hoàn toàn bởi trung bình và độ lệch chuẩn.', course: k, bai: b2 },
  { vi: 'quy tắc 68–95–99,7', en: '68–95–99.7 rule', def: 'Với phân bố chuẩn, khoảng 68%, 95% và 99,7% giá trị nằm trong một, hai và ba độ lệch chuẩn quanh trung bình.', course: k, bai: b2 },
  { vi: 'điểm z', en: 'z-score', def: 'Số độ lệch chuẩn mà một giá trị cách trung bình: z = (giá trị − trung bình) / độ lệch chuẩn. Âm là dưới trung bình.', course: k, bai: b2 },
  { vi: 'bách phân vị', en: 'percentile', def: 'Phần trăm người trong nhóm so sánh có giá trị thấp hơn hoặc bằng một giá trị cho trước; không phải phần trăm câu làm đúng.', course: k, bai: b2 },
  { vi: 'điểm chuẩn hóa', en: 'standardized score', def: 'Điểm thô của một trắc nghiệm được đổi sang thang có trung bình và độ lệch chuẩn định sẵn, dựa trên một nhóm tham chiếu (nhóm chuẩn).', course: k, bai: b2 },

  // Bài 3
  { vi: 'tương quan', en: 'correlation', def: 'Việc hai biến có xu hướng thay đổi cùng nhau.', course: k, bai: b3 },
  { vi: 'hệ số tương quan', en: 'correlation coefficient', def: 'Con số r từ −1 đến +1: dấu cho biết chiều, độ lớn cho biết các điểm bám sát một đường thẳng đến đâu.', course: k, bai: b3 },
  { vi: 'biểu đồ phân tán', en: 'scatterplot', def: 'Biểu đồ mỗi người là một chấm, vị trí ngang là giá trị biến thứ nhất, vị trí dọc là giá trị biến thứ hai.', course: k, bai: b3 },
  { vi: 'hệ số xác định', en: 'coefficient of determination', def: 'r², bình phương hệ số tương quan: ở mức cả nhóm, bao nhiêu phần độ biến thiên của một biến đi cùng biến kia theo đường thẳng. Không nói về nhân quả.', course: k, bai: b3 },
  { vi: 'đường hồi quy', en: 'regression line', def: 'Đường thẳng phù hợp nhất với đám chấm trên biểu đồ phân tán, dùng để dự đoán biến này từ biến kia.', course: k, bai: b3 },
  { vi: 'hồi quy về trung bình', en: 'regression to the mean', def: 'Khi hai lần đo không tương quan hoàn toàn, những giá trị cực đoan ở lần đầu thường gần trung bình hơn ở lần sau, dù không có gì thay đổi. Galton (1886) đặt tên.', course: k, bai: b3 },
  { vi: 'nghịch lý Simpson', en: "Simpson's paradox", def: 'Xu hướng thấy trong từng nhóm biến mất hoặc đảo chiều khi gộp các nhóm lại, do một biến thứ ba phân bố khác nhau giữa các nhóm.', course: k, bai: b3 },
  { vi: 'biến thứ ba', en: 'third variable', def: 'Một yếu tố khác ảnh hưởng đến cả hai biến đang xét, làm chúng trông như liên quan với nhau.', course: k, bai: b3 },
  { vi: 'giới hạn khoảng', en: 'restriction of range', def: 'Khi dữ liệu chỉ gồm một khoảng hẹp các giá trị (ví dụ chỉ người đã trúng tuyển), tương quan trông yếu hơn so với cả tổng thể.', course: k, bai: b3 },
];
