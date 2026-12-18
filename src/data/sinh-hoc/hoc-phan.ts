// Thông tin Học phần 3 (không phải bài giảng): mục tiêu đầu ra, kế hoạch giờ, tài liệu, phản tư, tiêu chí đạt.
// Bài giảng nằm ở src/content/sinh-hoc/ (Markdown). Hoạt động gia đình ở src/content/gia-dinh/ (07, 08).
// Cùng khuôn với src/data/phat-trien/hoc-phan.ts. Chủ dự án có thể sửa trực tiếp tệp này.
import type { PlanItem, PlanBlock, Material } from '../nhap-mon';

export type { PlanItem, PlanBlock, Material };

export const courseId = 'sinh-hoc';
export const courseName = 'Tâm lý học sinh học (thần kinh, hoạt động thần kinh cấp cao)';

/** Sáu chủ đề (bài chuyên sâu) theo SPEC §17. id = slug tệp trong src/content/sinh-hoc/. */
export const topics: { id: string; title: string; order: number }[] = [
  { id: '01-no-ron-va-tin-hieu-than-kinh', title: 'Nơ-ron và cách tín hiệu đi trong hệ thần kinh', order: 1 },
  { id: '02-he-than-kinh-va-cac-vung-nao', title: 'Tổ chức hệ thần kinh và các vùng não', order: 2 },
  { id: '03-nghien-cuu-nao-tinh-deo-gen-va-moi-truong', title: 'Cách nghiên cứu não, tính dẻo của não, gen và môi trường', order: 3 },
  { id: '04-noi-tiet-va-phan-ung-cang-thang', title: 'Hệ nội tiết và phản ứng căng thẳng', order: 4 },
  { id: '05-giac-ngu-va-nhip-sinh-hoc', title: 'Giấc ngủ và nhịp sinh học', order: 5 },
  { id: '06-hoat-dong-than-kinh-cap-cao', title: 'Hoạt động thần kinh cấp cao', order: 6 },
];

/** Mục tiêu đầu ra: "Sau khi học, người học có thể...". apa = số mục tiêu APA 3.0 (1-5), xem apaGoals ở curriculum.ts. */
export const outcomes: { text: string; apa: number[] }[] = [
  { text: 'mô tả được cấu tạo của nơ-ron và giải thích được cách tín hiệu đi trong hệ thần kinh (điện thế hoạt động, xi-náp, chất dẫn truyền thần kinh) bằng lời của mình, không gán cho một chất dẫn truyền một "cảm xúc" duy nhất;', apa: [1] },
  { text: 'xác định được các phần chính của hệ thần kinh, các thùy vỏ não và một số cấu trúc dưới vỏ cùng chức năng chính của chúng, và giải thích được vì sao não làm việc theo mạng chứ không theo kiểu "một vùng một việc";', apa: [1] },
  { text: 'so sánh được điểm mạnh và giới hạn của các cách nghiên cứu não (nghiên cứu tổn thương, EEG, fMRI, nghiên cứu sinh đôi), phân biệt tương quan với nhân quả, và chỉ ra khi nào một kết quả chỉ mới thấy trên động vật;', apa: [2] },
  { text: 'giải thích được phản ứng căng thẳng (trục HPA, "chiến hay chạy", tải allostatic) và vai trò của giấc ngủ, nhịp sinh học đối với trí nhớ và sức khỏe, đồng thời nhận ra các dấu hiệu nên đi khám mà không tự chẩn đoán hay khuyên dùng thuốc;', apa: [1, 3] },
  { text: 'trình bày được các khái niệm chính của học thuyết hoạt động thần kinh cấp cao (phản xạ có điều kiện, hưng phấn và ức chế, hai hệ thống tín hiệu, động định hình) và nhận diện, bác bỏ có dẫn chứng các ngộ nhận thần kinh phổ biến ("chỉ dùng 10% não", "người não trái/não phải", "một gen quyết định một tính cách", "kiểu thần kinh quyết định số phận");', apa: [1, 2, 3] },
  { text: 'thực hiện được ít nhất một hoạt động gia đình về giấc ngủ hoặc vận động theo nguyên tắc tự nguyện, an toàn và quyền dừng (hoặc lập kế hoạch cho nó nếu người thân chưa sẵn lòng), và viết được phản tư nêu cả điều làm được và điều làm chưa tốt.', apa: [4, 5] },
];

const perTopic = (): PlanItem[] => [
  { label: 'Đọc bài giảng, ghi chú, tự kể lại bằng lời mình', hours: 8 },
  { label: 'Đọc thêm tài liệu (giáo trình tiếng Việt S-NM-02, phần cơ sở tự nhiên của tâm lý; OpenStax tiếng Anh là tùy chọn)', hours: 7 },
  { label: 'Xem và thử các minh họa tương tác của chủ đề, tự vẽ lại sơ đồ bằng tay', hours: 1 },
  { label: 'Làm câu tự kiểm tra và xem lại chỗ sai', hours: 2 },
  { label: 'Ôn flashcard', hours: 1 },
  { label: 'Ghi chú phản tư ngắn cho chủ đề', hours: 2 },
];

export const plan: PlanBlock[] = [
  ...topics.map((t) => ({ title: `Chủ đề ${t.order}. ${t.title}`, slug: t.id, items: perTopic() })),
  {
    title: 'Thực hành hoạt động gia đình (tự nguyện)',
    items: [
      { label: 'Đọc 2 hoạt động gia đình của học phần ("Tuần ngủ của nhà mình", "Đi bộ trò chuyện"), đọc kỹ phần an toàn', hours: 1 },
      { label: 'Hỏi ý người thân và làm thử nếu mọi người đồng ý (một tuần ghi giờ ngủ và một tuần thử thay đổi; vài buổi đi bộ). Nếu chưa ai sẵn lòng, thay bằng việc tự ghi giấc ngủ của riêng mình và lập kế hoạch chi tiết cho một hoạt động', hours: 6 },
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
  { code: 'S-NM-02', title: 'Nguyễn Quang Uẩn (chủ biên) và cộng sự, Tâm lý học đại cương, NXB Đại học Quốc gia Hà Nội: phần cơ sở tự nhiên của tâm lý (não, hoạt động thần kinh cấp cao, hai hệ thống tín hiệu)', lang: 'vi', role: 'chính', note: 'Tài liệu tiếng Việt chính để đọc thêm. Dự án chưa đối chiếu số chương và số trang: hãy tìm chương bàn về cơ sở tự nhiên (sinh lý thần kinh) của tâm lý khi đọc.' },
  { code: '', title: 'Sáu bài giảng tiếng Việt của website (mục "Bài giảng")', lang: 'vi', role: 'chính', note: 'Đủ để tự đọc hiểu mà không cần mở tài liệu tiếng Anh.' },
  { code: 'S-ND-04', title: 'OpenStax, Psychology 2e, chương Biopsychology (Tâm lý học sinh học) và chương States of Consciousness (Các trạng thái ý thức, có phần giấc ngủ)', lang: 'en', role: 'phụ', note: 'Tiếng Anh, miễn phí, chỉ là link đọc thêm. Số chương dự án chưa đối chiếu: tìm theo tên chương trong mục lục. Website không dịch lại và không sao chép nội dung sách này.' },
];

export const reflection = {
  title: 'Bài tập phản tư cuối học phần',
  intro:
    'Viết khoảng 500 đến 800 chữ bằng lời của bạn. Chọn một thói quen hay trải nghiệm thường ngày của chính bạn (giấc ngủ, một lần căng thẳng, một thói quen khó bỏ, một kỹ năng bạn đã tập thành) rồi nhìn lại nó qua những gì đã học về não và cơ thể, đặt bên cạnh các yếu tố tâm lý và xã hội. Viết về bản thân là chính. Nếu nhắc đến người thân, không ghi tên thật, tuổi, năm sinh hay chi tiết sức khỏe của họ. Không dùng bài viết để chẩn đoán ai, và không tự quyết dùng hay ngừng thuốc dựa trên bài học.',
  prompts: [
    'Trải nghiệm bạn chọn liên quan đến những phần nào của hệ thần kinh hoặc hệ nội tiết? Giải thích bằng lời của bạn, như đang kể cho một người chưa học.',
    'Nhìn trải nghiệm đó qua ba tầng sinh học, tâm lý và xã hội: mỗi tầng giải thích được gì, và tầng nào bạn trước đây hay bỏ qua?',
    'Trước khi học, bạn từng tin điều gì về não (ví dụ "chỉ dùng 10% não", "người não trái/não phải", "thiếu một chất trong não gây ra cảm xúc") mà nay bạn thấy là ngộ nhận hoặc còn tranh cãi? Bằng chứng nào làm bạn đổi ý?',
    'Chọn một kết quả nghiên cứu trong học phần: nó làm trên người hay trên động vật, là tương quan hay thử nghiệm? Điều đó giới hạn cách bạn áp dụng nó thế nào?',
    'Nếu bạn đã làm một hoạt động gia đình: điều gì diễn ra tốt, và điều gì bạn làm chưa tốt (ví dụ nhắc người khác quá nhiều, so sánh giấc ngủ, đi nhanh hơn ông bà)? Nếu chưa làm: điều gì làm bạn hoặc người thân chưa sẵn lòng, và bạn tôn trọng điều đó thế nào?',
  ],
  note:
    'Bài phản tư chỉ để bạn tự học, không ai chấm. Bạn có thể viết ngay vào Nhật ký học tập của website tại /nhat-ky/ (nút bên dưới; chỉ lưu trong trình duyệt trên máy này, sửa và xóa được; ai dùng chung máy có thể đọc), hoặc vào sổ tay của mình. Viết xong là coi như đã nộp.',
};

export const passCriteria = {
  pct: 80,
  text: 'Để coi là đạt học phần này (cho riêng bạn tự đánh giá, không cấp bằng): làm đúng từ 80% số câu tự kiểm tra trở lên, và hoàn thành bài phản tư cuối học phần. Hoạt động gia đình là tự nguyện và không phải điều kiện bắt buộc: người thân có quyền không tham gia.',
};
