// Thông tin Học phần 5 (không phải bài giảng): mục tiêu đầu ra, kế hoạch giờ, tài liệu, phản tư, tiêu chí đạt.
// Bài giảng nằm ở src/content/thong-ke/ (Markdown). Hoạt động gia đình ở src/content/gia-dinh/ (11, 12).
// Cùng khuôn với src/data/pp-nghien-cuu/hoc-phan.ts. Học phần 3 tín chỉ (≈150 giờ). Chủ dự án có thể sửa trực tiếp tệp này.
import type { PlanItem, PlanBlock, Material } from '../nhap-mon';

export type { PlanItem, PlanBlock, Material };

export const courseId = 'thong-ke';
export const courseName = 'Thống kê cho tâm lý học';

/** Sáu chủ đề (bài chuyên sâu) theo SPEC §19. id = slug tệp trong src/content/thong-ke/. */
export const topics: { id: string; title: string; order: number }[] = [
  { id: '01-du-lieu-bien-va-bieu-do', title: 'Dữ liệu, biến và biểu đồ', order: 1 },
  { id: '02-trung-tam-va-do-phan-tan', title: 'Trung tâm và độ phân tán', order: 2 },
  { id: '03-tuong-quan-hoi-quy-va-nhung-cai-bay', title: 'Tương quan, hồi quy và những cái bẫy', order: 3 },
  { id: '04-mau-tong-the-va-khoang-tin-cay', title: 'Mẫu, tổng thể và khoảng tin cậy', order: 4 },
  { id: '05-kiem-dinh-gia-thuyet-va-gia-tri-p', title: 'Kiểm định giả thuyết và giá trị p', order: 5 },
  { id: '06-do-lon-hieu-ung-va-doc-con-so-trong-tin', title: 'Độ lớn hiệu ứng và đọc con số trong tin', order: 6 },
];

/** Mục tiêu đầu ra: "Sau khi học, người học có thể...". apa = số mục tiêu APA 3.0 (1-5), xem apaGoals ở curriculum.ts. */
export const outcomes: { text: string; apa: number[] }[] = [
  { text: 'phân loại được các biến theo thang đo, đọc được bảng tần số, biểu đồ cột và biểu đồ tần suất, mô tả được hình dạng một phân bố (đối xứng, lệch, hai đỉnh), và chỉ ra được ít nhất hai cách một biểu đồ có thể gây hiểu lầm;', apa: [2] },
  { text: 'tính được trung bình, trung vị, khoảng biến thiên và điểm z cho một bộ số nhỏ, giải thích bằng lời ý nghĩa của độ lệch chuẩn, và chọn được con số trung tâm phù hợp khi dữ liệu có giá trị ngoại lai (ví dụ thu nhập, giá nhà);', apa: [1, 2] },
  { text: 'diễn giải được dấu và độ lớn của hệ số tương quan r, nhận ra được hồi quy về giá trị trung bình, nghịch lý Simpson và tương quan bị giới hạn khoảng trong một tình huống, và giải thích vì sao tương quan không đủ để kết luận nhân quả;', apa: [2] },
  { text: 'giải thích đúng ý nghĩa của sai số lấy mẫu, khoảng tin cậy 95% và giá trị p, nêu được ít nhất ba cách hiểu sai thường gặp về chúng, và phân biệt được sai lầm loại I, sai lầm loại II và lực thống kê cùng mối liên hệ với cỡ mẫu;', apa: [2] },
  { text: 'đọc được một con số trong tin tức hay bài báo (phần trăm tăng giảm, trung bình, "giảm một nửa nguy cơ", "có ý nghĩa thống kê") bằng cách hỏi về độ lớn hiệu ứng, nguy cơ tuyệt đối, nhóm so sánh và cỡ mẫu, rồi viết lại con số đó cho đúng và đủ ngữ cảnh;', apa: [2, 3] },
  { text: 'giải thích lại cho người thân bằng lời dễ hiểu sự khác nhau giữa trung bình và trung vị hay giữa nguy cơ tương đối và tuyệt đối, và thực hiện được ít nhất một hoạt động gia đình của học phần theo nguyên tắc tự nguyện, không chấm điểm và quyền dừng (hoặc lập kế hoạch cho nó nếu người thân chưa sẵn lòng), rồi viết phản tư nêu cả điều làm được và điều làm chưa tốt.', apa: [4, 5] },
];

const perTopic = (): PlanItem[] => [
  { label: 'Đọc bài giảng, ghi chú, tự kể lại bằng lời mình, tự tính lại các ví dụ số trong bài', hours: 8 },
  { label: 'Đọc thêm tài liệu (giáo trình tiếng Việt S-NM-02, phần phương pháp nghiên cứu và thống kê mô tả; OpenStax tiếng Anh là tùy chọn)', hours: 5 },
  { label: 'Làm bài tập "đọc một con số trong tin hay bài báo" của chủ đề, thử các minh họa tương tác', hours: 3 },
  { label: 'Làm câu tự kiểm tra và xem lại chỗ sai', hours: 2 },
  { label: 'Ôn flashcard', hours: 1 },
  { label: 'Ghi chú phản tư ngắn cho chủ đề', hours: 2 },
];

export const plan: PlanBlock[] = [
  ...topics.map((t) => ({ title: `Chủ đề ${t.order}. ${t.title}`, slug: t.id, items: perTopic() })),
  {
    title: 'Thực hành hoạt động gia đình (tự nguyện)',
    items: [
      { label: 'Đọc 2 hoạt động gia đình của học phần ("Đoán số hạt cả nhà", "Biểu đồ của nhà mình") và 2 bài phổ thông đi kèm', hours: 1 },
      { label: 'Hỏi ý người thân và làm thử nếu mọi người đồng ý (một buổi đoán số hạt; một tuần ghi một con số trung tính rồi cùng vẽ biểu đồ). Nếu chưa ai sẵn lòng, thay bằng việc tự ghi một con số trung tính trong 7 ngày, tự vẽ biểu đồ và tính trung bình, trung vị', hours: 5 },
      { label: 'Ghi "Phản tư của tôi" sau mỗi hoạt động', hours: 2 },
    ],
  },
  {
    title: 'Tổng hợp cuối học phần',
    items: [
      { label: 'Ôn tập tổng hợp, làm lại câu sai, ôn flashcard theo từng đợt cách nhau', hours: 6 },
      { label: 'Viết bài phản tư cuối học phần (xem mục "Bài tập phản tư")', hours: 8 },
      { label: 'Đọc lại bảng thuật ngữ và tự đánh giá theo tiêu chí đạt', hours: 2 },
    ],
  },
];

export const totalHours = plan.reduce((a, b) => a + b.items.reduce((x, i) => x + i.hours, 0), 0);
export const blockHours = (b: PlanBlock) => b.items.reduce((x, i) => x + i.hours, 0);

export const materials: Material[] = [
  { code: 'S-NM-02', title: 'Nguyễn Quang Uẩn (chủ biên) và cộng sự, Tâm lý học đại cương, NXB Đại học Quốc gia Hà Nội: phần phương pháp nghiên cứu tâm lý học và cách mô tả số liệu', lang: 'vi', role: 'chính', note: 'Tài liệu tiếng Việt chính để đọc thêm. Dự án chưa đối chiếu số chương và số trang, và chưa kiểm tra sách bàn về thống kê đến mức nào: hãy tìm chương bàn về các phương pháp nghiên cứu tâm lý khi đọc.' },
  { code: '', title: 'Sáu bài giảng tiếng Việt của website (mục "Bài giảng")', lang: 'vi', role: 'chính', note: 'Đủ để tự đọc hiểu mà không cần mở tài liệu tiếng Anh. Mọi ví dụ số trong bài là số giả để minh họa, trừ khi có ghi nguồn.' },
  { code: 'S-ND-04', title: 'OpenStax, Psychology 2e, chương Psychological Research (Nghiên cứu tâm lý học)', lang: 'en', role: 'phụ', note: 'Tiếng Anh, miễn phí, chỉ là link đọc thêm; chương này có phần nói về cách phân tích số liệu trong nghiên cứu tâm lý. Số chương dự án chưa đối chiếu: tìm theo tên chương trong mục lục. Website không dịch lại và không sao chép nội dung sách này.' },
  { code: 'S-TK-03', title: 'Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. The American Statistician', lang: 'en', role: 'phụ', note: 'Tiếng Anh, tùy chọn, dành cho ai muốn đọc thẳng tuyên bố của Hiệp hội Thống kê Hoa Kỳ về giá trị p (bài 5). Website chỉ tóm tắt ý chính bằng lời mới.' },
];

export const reflection = {
  title: 'Bài tập phản tư cuối học phần',
  intro:
    'Viết khoảng 400 đến 700 chữ bằng lời của bạn. Chọn một con số trong một bản tin hay bài báo Việt Nam, ví dụ một phần trăm tăng giảm ("tăng 30%"), một con số trung bình ("thu nhập bình quân", "trung bình mỗi người"), một câu về nguy cơ ("giảm một nửa nguy cơ", "tăng gấp đôi nguy cơ") hay một câu "có ý nghĩa thống kê". Phân tích con số đó theo danh sách câu hỏi ở bài 6 ("Độ lớn hiệu ứng và đọc con số trong tin"), rồi viết lại câu chứa con số đó cho đúng và đủ ngữ cảnh. Ghi rõ tên báo, ngày đăng và đường link để bạn tự tra lại sau này. Nếu con số nói về sức khỏe hay thuốc men của chính bạn hay người thân, đừng tự quyết dùng, đổi hay ngừng thuốc dựa trên bài phân tích; hãy mang câu hỏi đến hỏi bác sĩ.',
  prompts: [
    'Con số nào, nằm trong câu nào của bản tin? Đó là loại con số gì: phần trăm thay đổi, trung bình, trung vị, nguy cơ tương đối hay tuyệt đối, hay một kết quả kiểm định? Bản tin có nói con số này lấy từ đâu (nghiên cứu, cơ quan thống kê, doanh nghiệp) không?',
    'Con số được so với cái gì (năm trước, nơi khác, nhóm đối chứng)? Nếu là phần trăm hay nguy cơ tương đối, con số gốc là bao nhiêu: từ bao nhiêu lên (xuống) bao nhiêu, trên bao nhiêu người, trong bao lâu? Bạn có tìm được con số gốc không?',
    'Nếu là trung bình: có thể có vài giá trị rất lớn hay rất nhỏ kéo lệch không, và trung vị có thể khác thế nào? Nếu là kết quả nghiên cứu: cỡ mẫu bao nhiêu, độ lớn hiệu ứng có được nêu không, có khoảng tin cậy không, và "có ý nghĩa thống kê" có bị hiểu thành "quan trọng" hay "lớn" không?',
    'Viết lại câu chứa con số sao cho đúng và đủ ngữ cảnh (ví dụ đổi "giảm 50% nguy cơ" thành "từ 2 xuống 1 người trên 1.000 trong 5 năm", nếu bản tin cho đủ số liệu). Nếu bản tin không cho đủ số liệu để viết lại, hãy viết rõ còn thiếu con số nào.',
    'Trước khi phân tích, con số đó làm bạn cảm thấy gì (lo, mừng, muốn mua, muốn chia sẻ)? Sau khi phân tích thì sao? Nếu đã làm một hoạt động gia đình của học phần: điều gì diễn ra tốt, và điều gì bạn làm chưa tốt?',
  ],
  note:
    'Bài phản tư chỉ để bạn tự học, không ai chấm. Bạn có thể viết ngay vào Nhật ký học tập của website tại /nhat-ky/ (nút bên dưới; chỉ lưu trong trình duyệt trên máy này, sửa và xóa được; ai dùng chung máy có thể đọc), hoặc vào sổ tay của mình. Viết xong là coi như đã nộp.',
};

export const passCriteria = {
  pct: 80,
  text: 'Để coi là đạt học phần này (cho riêng bạn tự đánh giá, không cấp bằng): làm đúng từ 80% số câu tự kiểm tra trở lên, và hoàn thành bài phản tư cuối học phần. Hoạt động gia đình là tự nguyện và không phải điều kiện bắt buộc: người thân có quyền không tham gia.',
};
