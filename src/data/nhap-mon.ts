// Thông tin Học phần 1 (không phải bài giảng): mục tiêu đầu ra, kế hoạch giờ, tài liệu, phản tư, tiêu chí đạt.
// Bài giảng nằm ở src/content/nhap-mon/ (Markdown). Chủ dự án có thể sửa trực tiếp tệp này.
export const courseId = 'nhap-mon';
export const courseName = 'Nhập môn Tâm lý học và lịch sử ngành';

/** Mục tiêu đầu ra: "Sau khi học, người học có thể...". apa = số mục tiêu APA 3.0 (1-5), xem apaGoals ở curriculum.ts. */
export const outcomes: { text: string; apa: number[] }[] = [
  { text: 'giải thích được tâm lý học nghiên cứu điều gì, và phân biệt được hiểu biết có bằng chứng với lẽ thường, ngộ nhận phổ biến và thiên lệch "biết rồi mà";', apa: [1, 2] },
  { text: 'trình bày được các mốc và trường phái chính (Wundt và Leipzig kể cả lưu ý về chữ "đầu tiên", cấu trúc luận, chức năng luận, phân tâm học, Gestalt, hành vi chủ nghĩa, nhân văn, nhận thức) kèm điểm mạnh và giới hạn của từng hướng;', apa: [1] },
  { text: 'so sánh được ít nhất bốn góc nhìn hiện đại và phân tích được một hành vi cụ thể qua nhiều góc, mà không chẩn đoán hay gán nhãn ai;', apa: [1, 2] },
  { text: 'phân loại được một nhận định thành "kết quả vững", "còn tranh cãi" hoặc "ý kiến", và nêu được các giới hạn của nghiên cứu như khủng hoảng tái lặp và mẫu WEIRD;', apa: [2, 3] },
  { text: 'lập được kế hoạch tự học dựa trên tự kiểm tra và học giãn cách, và nêu được ranh giới giữa tự học để hiểu biết với đào tạo, giấy phép hành nghề.', apa: [4, 5] },
];

export interface PlanItem { label: string; hours: number }
export interface PlanBlock { title: string; slug?: string; items: PlanItem[] }

const perTopic = (): PlanItem[] => [
  { label: 'Đọc bài giảng, ghi chú, tự kể lại bằng lời mình', hours: 9 },
  { label: 'Đọc thêm tài liệu (giáo trình tiếng Việt S-NM-02; OpenStax tiếng Anh là tùy chọn)', hours: 8 },
  { label: 'Làm câu tự kiểm tra và xem lại chỗ sai', hours: 2 },
  { label: 'Ôn flashcard', hours: 1 },
  { label: 'Ghi chú phản tư ngắn cho chủ đề', hours: 2 },
];

export const plan: PlanBlock[] = [
  { title: 'Chủ đề 1. Tâm lý học là gì', slug: '01-tam-ly-hoc-la-gi', items: perTopic() },
  { title: 'Chủ đề 2. Khởi đầu khoa học', slug: '02-khoi-dau-khoa-hoc', items: perTopic() },
  { title: 'Chủ đề 3. Phân tâm học và Gestalt', slug: '03-phan-tam-hoc-va-gestalt', items: perTopic() },
  { title: 'Chủ đề 4. Hành vi chủ nghĩa và tâm lý học nhân văn', slug: '04-hanh-vi-va-nhan-van', items: perTopic() },
  { title: 'Chủ đề 5. Các góc nhìn hiện đại', slug: '05-cac-goc-nhin-hien-dai', items: perTopic() },
  { title: 'Chủ đề 6. Tâm lý học hôm nay', slug: '06-tam-ly-hoc-hom-nay', items: perTopic() },
  {
    title: 'Tổng hợp cuối học phần',
    items: [
      { label: 'Ôn tập tổng hợp, làm lại câu sai, ôn flashcard theo từng đợt cách nhau', hours: 8 },
      { label: 'Viết bài phản tư cuối học phần (xem mục "Bài tập phản tư")', hours: 8 },
      { label: 'Đọc lại bảng thuật ngữ và tự đánh giá theo tiêu chí đạt', hours: 2 },
    ],
  },
];

export const totalHours = plan.reduce((a, b) => a + b.items.reduce((x, i) => x + i.hours, 0), 0);
export const blockHours = (b: PlanBlock) => b.items.reduce((x, i) => x + i.hours, 0);

export interface Material { code: string; title: string; lang: 'vi' | 'en'; role: 'chính' | 'phụ'; note: string }
export const materials: Material[] = [
  { code: 'S-NM-02', title: 'Nguyễn Quang Uẩn (chủ biên) và cộng sự, Tâm lý học đại cương, NXB Đại học Quốc gia Hà Nội', lang: 'vi', role: 'chính', note: 'Tài liệu tiếng Việt chính để đọc thêm. Mục lục từng chương dự án chưa đối chiếu: hãy tìm phần tương ứng khi đọc.' },
  { code: '', title: 'Sáu bài giảng tiếng Việt của website (mục "Bài giảng")', lang: 'vi', role: 'chính', note: 'Đủ để tự đọc hiểu mà không cần mở tài liệu tiếng Anh.' },
  { code: 'S-NM-01', title: 'OpenStax, Psychology 2e, Chương 1 (mục 1.1 đến 1.4)', lang: 'en', role: 'phụ', note: 'Tiếng Anh, miễn phí, chỉ để đọc thêm. Website không dịch lại và không sao chép nội dung sách này.' },
  { code: 'S-NM-03', title: 'Green, C. D., Classics in the History of Psychology: giới thiệu về các phòng thí nghiệm tâm lý học đầu tiên (York University)', lang: 'en', role: 'phụ', note: 'Tiếng Anh. Cho bài 2.' },
  { code: 'S-NM-04', title: 'APA History and Archives', lang: 'en', role: 'phụ', note: 'Tiếng Anh. Cho bài 2.' },
  { code: 'S-NM-05', title: 'APA, tiểu sử Mary Whiton Calkins', lang: 'en', role: 'phụ', note: 'Tiếng Anh. Cho bài 2.' },
  { code: 'S-NM-14', title: 'Pashler và cộng sự (2008), Learning styles: Concepts and evidence', lang: 'en', role: 'phụ', note: 'Bài tổng quan tiếng Anh, cho bài 6 (và ngộ nhận "phong cách học").' },
  { code: 'S-NM-15', title: 'Dunlosky và cộng sự (2013), Improving students\' learning with effective learning techniques', lang: 'en', role: 'phụ', note: 'Bài tổng quan tiếng Anh, cho bài 6 (cách học hiệu quả).' },
];

export const reflection = {
  title: 'Bài tập phản tư cuối học phần',
  intro:
    'Viết khoảng 500 đến 800 chữ bằng lời của bạn. Chọn một niềm tin quen thuộc mà bạn hoặc người xung quanh hay nói là "ai cũng biết" về con người hay tâm lý (ví dụ về cách dạy con, về tính cách, về cách học). Không ghi tên thật hay chi tiết nhận diện của người thân; dùng "một người thân" hoặc tên giả.',
  prompts: [
    'Niềm tin đó là gì, và nó có thể kiểm tra được không? Hãy viết lại thành một giả thuyết cụ thể.',
    'Bạn sẽ hỏi những câu nào về bằng chứng (nguồn, mẫu, tương quan hay nhân quả, đã có ai làm lại chưa)?',
    'Hãy nhìn nó qua ít nhất ba góc nhìn trong học phần. Mỗi góc cho bạn thêm điều gì?',
    'Trong những điều bạn viết, điều nào là kết quả vững, điều nào còn tranh cãi, điều nào chỉ là ý kiến của bạn?',
    'Điều gì trong cách nghĩ của chính bạn (thiên lệch "biết rồi mà", ngộ nhận...) đã thay đổi hoặc được bạn nhận ra khi học học phần này? Điều gì bạn làm chưa tốt hoặc còn chưa chắc?',
  ],
  note:
    'Bài phản tư chỉ để bạn tự học, không ai chấm. Bạn có thể viết ngay vào Nhật ký học tập của website (nút bên dưới; chỉ lưu trong trình duyệt trên máy này, sửa và xóa được), hoặc vào sổ tay của mình. Viết xong là coi như đã nộp.',
};

export const passCriteria = {
  pct: 80,
  text: 'Để coi là đạt học phần này (cho riêng bạn tự đánh giá, không cấp bằng): làm đúng từ 80% số câu tự kiểm tra trở lên, và hoàn thành bài phản tư cuối học phần.',
};
