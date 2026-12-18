// Thông tin Học phần 2 (không phải bài giảng): mục tiêu đầu ra, kế hoạch giờ, tài liệu, phản tư, tiêu chí đạt.
// Bài giảng nằm ở src/content/phat-trien/ (Markdown). Hoạt động gia đình ở src/content/gia-dinh/.
// Cùng khuôn với src/data/nhap-mon.ts. Chủ dự án có thể sửa trực tiếp tệp này.
import type { PlanItem, PlanBlock, Material } from '../nhap-mon';

export type { PlanItem, PlanBlock, Material };

export const courseId = 'phat-trien';
export const courseName = 'Tâm lý học phát triển suốt đời';

/** Sáu chủ đề (bài chuyên sâu) theo SPEC §15. id = slug tệp trong src/content/phat-trien/. */
export const topics: { id: string; title: string; order: number }[] = [
  { id: '01-phat-trien-suot-doi-la-gi', title: 'Phát triển suốt đời là gì', order: 1 },
  { id: '02-thai-ky-so-sinh-va-nhung-nam-dau', title: 'Thai kỳ, sơ sinh và những năm đầu', order: 2 },
  { id: '03-tuoi-mam-non-va-tuoi-di-hoc', title: 'Tuổi mầm non và tuổi đi học', order: 3 },
  { id: '04-tuoi-vi-thanh-nien', title: 'Tuổi vị thành niên', order: 4 },
  { id: '05-tuoi-truong-thanh', title: 'Tuổi trưởng thành', order: 5 },
  { id: '06-tuoi-gia-va-cuoi-doi', title: 'Tuổi già và cuối đời', order: 6 },
];

/** Mục tiêu đầu ra: "Sau khi học, người học có thể...". apa = số mục tiêu APA 3.0 (1-5), xem apaGoals ở curriculum.ts. */
export const outcomes: { text: string; apa: number[] }[] = [
  { text: 'giải thích được các ý chính của quan điểm phát triển suốt đời (phát triển cả đời, nhiều chiều, có được có mất, dẻo, theo bối cảnh) và mô hình sinh thái, và chỉ ra vì sao các mốc tuổi chỉ là quy ước;', apa: [1] },
  { text: 'mô tả và so sánh được những thay đổi chính về nhận thức, cảm xúc và quan hệ ở từng giai đoạn từ sơ sinh đến tuổi già, kèm các lý thuyết tiêu biểu (Piaget, Vygotsky, gắn bó, Erikson) và giới hạn của chúng;', apa: [1] },
  { text: 'phân biệt được nghiên cứu cắt ngang với theo dõi dọc, và phân loại được một nhận định về phát triển thành "kết quả vững", "còn tranh cãi" hoặc "ngộ nhận" (ví dụ khủng hoảng tuổi trung niên, năm giai đoạn đau buồn, mạng xã hội và tuổi teen);', apa: [2, 3] },
  { text: 'phân biệt được lão hóa nhận thức bình thường với những dấu hiệu nên đi khám, và nêu được khi nào cần tìm chuyên gia mà không tự chẩn đoán hay gán nhãn người thân;', apa: [1, 3] },
  { text: 'thực hiện được ít nhất một hoạt động gia đình theo nguyên tắc tự nguyện, tôn trọng và quyền dừng (hoặc lập kế hoạch cho nó nếu người thân chưa sẵn lòng), và viết được phản tư nêu cả điều mình làm được và điều làm chưa tốt.', apa: [4, 5] },
];

const perTopic = (): PlanItem[] => [
  { label: 'Đọc bài giảng, ghi chú, tự kể lại bằng lời mình', hours: 8 },
  { label: 'Đọc thêm tài liệu (giáo trình tiếng Việt S-PD-01; OpenStax tiếng Anh là tùy chọn)', hours: 7 },
  { label: 'Làm câu tự kiểm tra và xem lại chỗ sai', hours: 2 },
  { label: 'Ôn flashcard', hours: 1 },
  { label: 'Ghi chú phản tư ngắn cho chủ đề', hours: 2 },
];

export const plan: PlanBlock[] = [
  ...topics.map((t) => ({ title: `Chủ đề ${t.order}. ${t.title}`, slug: t.id, items: perTopic() })),
  {
    title: 'Thực hành hoạt động gia đình (tự nguyện)',
    items: [
      { label: 'Đọc 6 hoạt động gia đình, chọn hoạt động hợp với nhà mình', hours: 2 },
      { label: 'Hỏi ý người thân và làm thử 2 đến 3 hoạt động nếu mọi người đồng ý (kể cả làm lại trong tuần). Nếu chưa ai sẵn lòng, thay bằng việc lập kế hoạch chi tiết cho một hoạt động', hours: 6 },
      { label: 'Ghi "Phản tư của tôi" sau mỗi hoạt động', hours: 3 },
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
  { code: 'S-PD-01', title: 'Trương Thị Khánh Hà (2013), Giáo trình Tâm lý học phát triển, NXB Đại học Quốc gia Hà Nội', lang: 'vi', role: 'chính', note: 'Tài liệu tiếng Việt chính để đọc thêm. Dự án chưa đối chiếu mục lục từng chương: hãy tìm phần tương ứng với từng chủ đề khi đọc.' },
  { code: '', title: 'Sáu bài giảng tiếng Việt của website (mục "Bài giảng")', lang: 'vi', role: 'chính', note: 'Đủ để tự đọc hiểu mà không cần mở tài liệu tiếng Anh.' },
  { code: 'S-ND-04', title: 'OpenStax, Psychology 2e, chương về phát triển suốt đời', lang: 'en', role: 'phụ', note: 'Tiếng Anh, miễn phí, chỉ để đọc thêm. Số chương dự án chưa đối chiếu. Website không dịch lại và không sao chép nội dung sách này.' },
];

export const reflection = {
  title: 'Bài tập phản tư cuối học phần',
  intro:
    'Viết khoảng 500 đến 800 chữ bằng lời của bạn. Chọn một giai đoạn tuổi mà bạn đang sống hoặc đang ở gần (của chính bạn, của con, của cha mẹ hay ông bà), rồi nhìn lại nó bằng những gì đã học. Không ghi tên thật, tuổi, năm sinh hay chi tiết nhận diện của người thân; dùng "một người thân" hoặc tên giả. Không dùng bài viết để chẩn đoán hay gán nhãn ai.',
  prompts: [
    'Giai đoạn đó có những thay đổi nào là "được" và những thay đổi nào là "mất"? Kiến thức nào trong học phần giúp bạn thấy điều đó?',
    'Những "vòng" bối cảnh nào (gia đình, trường, chỗ làm, thời đại) đang tác động đến giai đoạn đó?',
    'Trước khi học, bạn từng tin điều gì về giai đoạn tuổi này mà nay bạn thấy là ngộ nhận hoặc còn tranh cãi? Bằng chứng nào làm bạn đổi ý?',
    'Nếu bạn đã làm một hoạt động gia đình: điều gì diễn ra tốt, và điều gì bạn làm chưa tốt (ví dụ vội khuyên, hỏi như kiểm tra, chưa để ý khi người kia mệt)? Nếu chưa làm: điều gì làm bạn hoặc người thân chưa sẵn lòng, và bạn tôn trọng điều đó thế nào?',
    'Điều gì bạn còn chưa chắc hoặc muốn tìm hiểu thêm, và bạn sẽ kiểm chứng bằng nguồn nào?',
  ],
  note:
    'Bài phản tư chỉ để bạn tự học, không ai chấm. Bạn có thể viết ngay vào Nhật ký học tập của website tại /nhat-ky/ (nút bên dưới; chỉ lưu trong trình duyệt trên máy này, sửa và xóa được; ai dùng chung máy có thể đọc), hoặc vào sổ tay của mình. Viết xong là coi như đã nộp.',
};

export const passCriteria = {
  pct: 80,
  text: 'Để coi là đạt học phần này (cho riêng bạn tự đánh giá, không cấp bằng): làm đúng từ 80% số câu tự kiểm tra trở lên, và hoàn thành bài phản tư cuối học phần. Hoạt động gia đình là tự nguyện và không phải điều kiện bắt buộc: người thân có quyền không tham gia.',
};
