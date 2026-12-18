// Thông tin Học phần 6 (không phải bài giảng): mục tiêu đầu ra, kế hoạch giờ, tài liệu, phản tư, tiêu chí đạt.
// Bài giảng nằm ở src/content/tu-duy-dao-duc/ (Markdown). Hoạt động gia đình ở src/content/gia-dinh/ (13, 14).
// Cùng khuôn với src/data/thong-ke/hoc-phan.ts. Học phần 3 tín chỉ (≈150 giờ). Chủ dự án có thể sửa trực tiếp tệp này.
import type { PlanItem, PlanBlock, Material } from '../nhap-mon';

export type { PlanItem, PlanBlock, Material };

export const courseId = 'tu-duy-dao-duc';
export const courseName = 'Tư duy phản biện và đạo đức trong tâm lý học';

/** Sáu chủ đề (bài chuyên sâu) theo SPEC §20. id = slug tệp trong src/content/tu-duy-dao-duc/. */
export const topics: { id: string; title: string; order: number }[] = [
  { id: '01-tu-duy-phan-bien-la-gi', title: 'Tư duy phản biện là gì và vì sao khó', order: 1 },
  { id: '02-lap-luan-va-nguy-bien', title: 'Lập luận và ngụy biện', order: 2 },
  { id: '03-khoa-hoc-va-gia-khoa-hoc', title: 'Khoa học và giả khoa học về tâm lý', order: 3 },
  { id: '04-tin-sai-lech-va-mang-xa-hoi', title: 'Tin sai lệch và mạng xã hội', order: 4 },
  { id: '05-dao-duc-nghe-tam-ly', title: 'Đạo đức nghề tâm lý', order: 5 },
  { id: '06-dao-duc-khi-dung-tam-ly-hoc-trong-doi-song', title: 'Đạo đức khi dùng tâm lý học trong đời sống và công nghệ', order: 6 },
];

/** Mục tiêu đầu ra: "Sau khi học, người học có thể...". apa = số mục tiêu APA 3.0 (1-5), xem apaGoals ở curriculum.ts. */
export const outcomes: { text: string; apa: number[] }[] = [
  { text: 'giải thích được bằng lời mình tư duy phản biện là gì, vì sao nó khó (suy nghĩ nhanh và chậm, suy luận có động cơ, điểm mù thiên lệch), và chỉ ra được ít nhất một lần chính mình đã tin hay quyết định vội vì những lý do đó;', apa: [2] },
  { text: 'phân tích được một lập luận thành tiền đề, kết luận và giả định ngầm, gọi đúng tên ít nhất sáu kiểu ngụy biện thường gặp trong các đoạn hội thoại đời thường, và viết lại được một lập luận yếu cho chặt hơn;', apa: [2] },
  { text: 'nhận diện được các dấu hiệu của giả khoa học trong một sản phẩm hay lời quảng cáo về tâm lý (không thể bác bỏ, chỉ dựa giai thoại, tránh phản biện, vay mượn ngôn từ khoa học), và giải thích được vì sao hiệu ứng Barnum làm các bản mô tả tính cách chung chung nghe "đúng quá";', apa: [2] },
  { text: 'áp dụng được các thói quen kiểm tra thông tin trên mạng (dừng lại nghĩ về độ chính xác trước khi chia sẻ, đọc ngang để xem ai đứng sau một trang, đính chính kèm lời giải thích thay thế) vào một tin cụ thể, và giải thích được vì sao tin sai dễ lan và khó gỡ;', apa: [2, 3] },
  { text: 'trình bày được năm nguyên tắc chung trong bộ quy tắc đạo đức của APA, giới hạn của bảo mật và của năng lực chuyên môn, và áp dụng chúng để nhận ra khi nào một lời khuyên, một ứng dụng hay một cách dùng hiểu biết tâm lý (thuyết phục, "cú hích", mẫu thiết kế lừa, trò chuyện với AI) vượt qua ranh giới đạo đức;', apa: [3] },
  { text: 'giải thích lại cho người thân bằng lời dễ hiểu vì sao cảm giác "đúng quá" chưa phải là bằng chứng và cần cẩn thận gì khi tâm sự với AI, và thực hiện được ít nhất một hoạt động gia đình của học phần theo nguyên tắc tự nguyện, không chấm điểm và quyền dừng (hoặc lập kế hoạch cho nó nếu người thân chưa sẵn lòng), rồi viết phản tư nêu cả điều làm được và điều làm chưa tốt.', apa: [3, 4] },
];

const perTopic = (): PlanItem[] => [
  { label: 'Đọc bài giảng, ghi chú, tự kể lại bằng lời mình', hours: 8 },
  { label: 'Đọc thêm tài liệu (giáo trình tiếng Việt S-NM-02; OpenStax tiếng Anh là tùy chọn)', hours: 5 },
  { label: 'Làm bài tập áp dụng vào một tình huống đời thường của chủ đề, thử các minh họa tương tác', hours: 3 },
  { label: 'Làm câu tự kiểm tra và xem lại chỗ sai', hours: 2 },
  { label: 'Ôn flashcard', hours: 1 },
  { label: 'Ghi chú phản tư ngắn cho chủ đề', hours: 2 },
];

export const plan: PlanBlock[] = [
  ...topics.map((t) => ({ title: `Chủ đề ${t.order}. ${t.title}`, slug: t.id, items: perTopic() })),
  {
    title: 'Thực hành hoạt động gia đình (tự nguyện)',
    items: [
      { label: 'Đọc 2 hoạt động gia đình của học phần ("Nói lại ý người kia trước khi cãi", "Thỏa thuận AI và mạng của nhà mình") và 2 bài phổ thông đi kèm', hours: 1 },
      { label: 'Hỏi ý người thân và làm thử nếu mọi người đồng ý (một buổi nói lại ý nhau về một chuyện nhỏ; một buổi cả nhà cùng viết thỏa thuận). Nếu chưa ai sẵn lòng, thay bằng việc tự viết lại ý của một người mình không đồng tình cho đến khi thấy công bằng, và tự viết vài điều mình sẽ giữ khi dùng AI và mạng', hours: 5 },
      { label: 'Ghi "Phản tư của tôi" sau mỗi hoạt động', hours: 2 },
    ],
  },
  {
    title: 'Tổng hợp cuối học phần và cuối học kỳ 1',
    items: [
      { label: 'Ôn tập tổng hợp, làm lại câu sai, ôn flashcard theo từng đợt cách nhau', hours: 6 },
      { label: 'Viết bài phản tư cuối học kỳ 1 (xem mục "Bài tập phản tư")', hours: 8 },
      { label: 'Đọc lại bảng thuật ngữ và tự đánh giá theo tiêu chí đạt', hours: 2 },
    ],
  },
];

export const totalHours = plan.reduce((a, b) => a + b.items.reduce((x, i) => x + i.hours, 0), 0);
export const blockHours = (b: PlanBlock) => b.items.reduce((x, i) => x + i.hours, 0);

export const materials: Material[] = [
  { code: 'S-NM-02', title: 'Nguyễn Quang Uẩn (chủ biên) và cộng sự, Tâm lý học đại cương, NXB Đại học Quốc gia Hà Nội', lang: 'vi', role: 'chính', note: 'Tài liệu tiếng Việt chính để đọc thêm. Dự án chưa đối chiếu số chương và số trang, và chưa kiểm tra sách bàn về tư duy phản biện và đạo đức đến mức nào: hãy tìm phần bàn về phương pháp và nguyên tắc nghiên cứu tâm lý khi đọc.' },
  { code: '', title: 'Sáu bài giảng tiếng Việt của website (mục "Bài giảng")', lang: 'vi', role: 'chính', note: 'Đủ để tự đọc hiểu mà không cần mở tài liệu tiếng Anh. Mọi ví dụ ngụy biện, tin sai, trang web và sản phẩm trong bài đều là hư cấu.' },
  { code: 'S-ND-04', title: 'OpenStax, Psychology 2e, chương Psychological Research (Nghiên cứu tâm lý học)', lang: 'en', role: 'phụ', note: 'Tiếng Anh, miễn phí, chỉ là link đọc thêm; chương này có phần nói về tư duy khoa học và đạo đức trong nghiên cứu. Số chương dự án chưa đối chiếu: tìm theo tên chương trong mục lục. Website không dịch lại và không sao chép nội dung sách này.' },
  { code: 'S-TD-15', title: 'American Psychological Association (11/2025). Health advisory: Use of generative AI chatbots and wellness applications for mental health', lang: 'en', role: 'phụ', note: 'Tiếng Anh, tùy chọn, dành cho ai muốn đọc thẳng khuyến cáo của APA về chatbot AI và ứng dụng chăm sóc tinh thần (bài 6). Website chỉ tóm tắt ý chính bằng lời mới.' },
];

export const reflection = {
  title: 'Bài tập phản tư cuối học kỳ 1',
  intro:
    'Đây là học phần cuối của học kỳ 1, nên bài phản tư này cũng là bài tổng kết học kỳ. Viết khoảng 500 đến 800 chữ bằng lời của bạn. Chọn MỘT trong hai đề: (a) một niềm tin của chính bạn đã từng thay đổi nhờ bằng chứng (về sức khỏe, cách nuôi dạy con, học tập, hay một điều "tâm lý" từng đọc trên mạng); hoặc (b) một lần bạn đã chia sẻ nhầm một tin sai hay tin chưa kiểm chứng. Phân tích chuyện đó bằng các công cụ của học phần. Hãy viết về chính mình, không viết để chỉ ra lỗi của người khác. Không ghi tên thật hay chuyện riêng của người thân; nếu cần nhắc đến ai, gọi chung là "một người quen".',
  prompts: [
    'Kể ngắn gọn chuyện đã xảy ra: trước đây bạn tin hay chia sẻ điều gì, nghe từ đâu, lúc đó vì sao bạn thấy nó đáng tin (ai nói, nghe nhiều lần, hợp với điều mình mong muốn, đúng lúc mình đang lo)?',
    'Nhìn lại bằng công cụ của học phần: có dấu hiệu nào của suy nghĩ nhanh, suy luận có động cơ, ảo tưởng sự thật do lặp lại, một ngụy biện (dựa dẫm thẩm quyền, số đông, sau đó nên do đó…), hiệu ứng Barnum hay dấu hiệu giả khoa học không? Gọi tên và giải thích bằng lời mình.',
    'Điều gì làm bạn đổi ý hay nhận ra mình nhầm: một bằng chứng, một người góp ý, hay một lần tự kiểm tra (đọc ngang, tìm nguồn gốc)? Lúc nhận ra mình sai, bạn cảm thấy thế nào, và bạn đã làm gì sau đó (đính chính, xin lỗi, im lặng)?',
    'Nếu gặp lại một chuyện tương tự, bạn sẽ dừng lại ở bước nào và tự hỏi câu gì? Viết ra hai hay ba thói quen cụ thể bạn muốn giữ.',
    'Tổng kết sáu học phần đã có trên web (năm học phần của học kỳ 1 cùng Học phần 2 Phát triển, thuộc học kỳ 2 trên lộ trình nhưng đã đăng sớm): chọn một ý từ mỗi học phần (nhập môn, phát triển, sinh học, phương pháp nghiên cứu, thống kê, tư duy phản biện và đạo đức) mà bạn thấy dùng được trong đời sống gia đình. Nếu đã làm một hoạt động gia đình của học phần này: điều gì diễn ra tốt, và điều gì bạn làm chưa tốt?',
  ],
  note:
    'Bài phản tư chỉ để bạn tự học, không ai chấm. Bạn có thể viết ngay vào Nhật ký học tập của website tại /nhat-ky/ (nút bên dưới; chỉ lưu trong trình duyệt trên máy này, sửa và xóa được; ai dùng chung máy có thể đọc), hoặc vào sổ tay của mình. Viết xong là coi như đã nộp.',
};

export const passCriteria = {
  pct: 80,
  text: 'Để coi là đạt học phần này (cho riêng bạn tự đánh giá, không cấp bằng): làm đúng từ 80% số câu tự kiểm tra trở lên, và hoàn thành bài phản tư cuối học kỳ 1. Hoạt động gia đình là tự nguyện và không phải điều kiện bắt buộc: người thân có quyền không tham gia.',
};
