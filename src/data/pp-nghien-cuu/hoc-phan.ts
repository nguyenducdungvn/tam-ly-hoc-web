// Thông tin Học phần 4 (không phải bài giảng): mục tiêu đầu ra, kế hoạch giờ, tài liệu, phản tư, tiêu chí đạt.
// Bài giảng nằm ở src/content/pp-nghien-cuu/ (Markdown). Hoạt động gia đình ở src/content/gia-dinh/ (09, 10).
// Cùng khuôn với src/data/sinh-hoc/hoc-phan.ts. Chủ dự án có thể sửa trực tiếp tệp này.
import type { PlanItem, PlanBlock, Material } from '../nhap-mon';

export type { PlanItem, PlanBlock, Material };

export const courseId = 'pp-nghien-cuu';
export const courseName = 'Phương pháp nghiên cứu tâm lý học';

/** Sáu chủ đề (bài chuyên sâu) theo SPEC §18. id = slug tệp trong src/content/pp-nghien-cuu/. */
export const topics: { id: string; title: string; order: number }[] = [
  { id: '01-tam-ly-hoc-biet-dieu-gi-bang-cach-nao', title: 'Tâm lý học biết điều gì bằng cách nào', order: 1 },
  { id: '02-do-luong-trong-tam-ly-hoc', title: 'Đo lường trong tâm lý học', order: 2 },
  { id: '03-nghien-cuu-mo-ta-va-tuong-quan', title: 'Nghiên cứu mô tả và tương quan', order: 3 },
  { id: '04-thuc-nghiem', title: 'Thực nghiệm', order: 4 },
  { id: '05-dao-duc-nghien-cuu-voi-con-nguoi', title: 'Đạo đức nghiên cứu với con người', order: 5 },
  { id: '06-tai-lap-khoa-hoc-mo-va-doc-bai-bao', title: 'Tái lặp, khoa học mở và cách đọc một bài báo', order: 6 },
];

/** Mục tiêu đầu ra: "Sau khi học, người học có thể...". apa = số mục tiêu APA 3.0 (1-5), xem apaGoals ở curriculum.ts. */
export const outcomes: { text: string; apa: number[] }[] = [
  { text: 'giải thích được vì sao hiểu biết thường ngày dễ sai (thiên lệch xác nhận, thiên lệch "biết rồi mà") và mô tả được phương pháp khoa học như một vòng lặp gồm quan sát, lý thuyết, giả thuyết, kiểm tra, công bố và phản biện, trong đó một giả thuyết tốt phải có khả năng bị bác bỏ;', apa: [2] },
  { text: 'phân biệt được khái niệm với định nghĩa thao tác, bốn thang đo, độ tin cậy với độ hiệu lực, và chỉ ra được giới hạn của tự báo cáo (thiên lệch mong muốn xã hội) và của một bảng hỏi dịch từ tiếng nước ngoài hay một trắc nghiệm trên mạng;', apa: [2] },
  { text: 'nhận diện được thiết kế của một nghiên cứu (mô tả, tương quan, thực nghiệm; cắt ngang hay theo dõi dọc), giải thích vì sao tương quan không chứng minh nhân quả, và nêu được vai trò của phân nhóm ngẫu nhiên, nhóm đối chứng, mù đôi, hiệu lực nội và hiệu lực ngoại;', apa: [2] },
  { text: 'trình bày được các nguyên tắc đạo đức khi nghiên cứu với con người (tôn trọng con người, làm lợi và tránh hại, công bằng; đồng ý tham gia, quyền rút lui, bảo mật, giải thích sau nghiên cứu), kể lại được các nghiên cứu gây hại trong lịch sử một cách chính xác và tôn trọng nạn nhân, và áp dụng các nguyên tắc đó khi tự làm một khảo sát nhỏ trong cơ quan hay gia đình;', apa: [3] },
  { text: 'đọc được một bài báo khoa học hoặc một tin "nghiên cứu cho thấy" theo danh sách câu hỏi (trên người hay động vật, cỡ mẫu, nhóm so sánh, tương quan hay nhân quả, ai tài trợ, đã được làm lại chưa), giải thích được ý chính của khủng hoảng tái lặp và tiền đăng ký, và chỉ ra chỗ thông tin bị phóng đại;', apa: [2, 3] },
  { text: 'giải thích lại cho người thân bằng lời dễ hiểu cách đọc một tin khoa học, và thực hiện được ít nhất một hoạt động gia đình của học phần theo nguyên tắc tự nguyện, không chấm điểm và quyền dừng (hoặc lập kế hoạch cho nó nếu người thân chưa sẵn lòng), rồi viết phản tư nêu cả điều làm được và điều làm chưa tốt.', apa: [4, 5] },
];

const perTopic = (): PlanItem[] => [
  { label: 'Đọc bài giảng, ghi chú, tự kể lại bằng lời mình', hours: 8 },
  { label: 'Đọc thêm tài liệu (giáo trình tiếng Việt S-NM-02, phần phương pháp nghiên cứu tâm lý học; OpenStax tiếng Anh là tùy chọn)', hours: 6 },
  { label: 'Làm bài tập "đọc một tin, chỉ ra thiết kế và giới hạn" của chủ đề, thử các minh họa tương tác', hours: 2 },
  { label: 'Làm câu tự kiểm tra và xem lại chỗ sai', hours: 2 },
  { label: 'Ôn flashcard', hours: 1 },
  { label: 'Ghi chú phản tư ngắn cho chủ đề', hours: 2 },
];

export const plan: PlanBlock[] = [
  ...topics.map((t) => ({ title: `Chủ đề ${t.order}. ${t.title}`, slug: t.id, items: perTopic() })),
  {
    title: 'Thực hành hoạt động gia đình (tự nguyện)',
    items: [
      { label: 'Đọc 2 hoạt động gia đình của học phần ("Thám tử tin nhắn", "Hai tuần thử một thay đổi nhỏ") và 2 bài phổ thông đi kèm', hours: 1 },
      { label: 'Hỏi ý người thân và làm thử nếu mọi người đồng ý (một buổi thám tử tin nhắn; hai tuần thử một thay đổi nhỏ). Nếu chưa ai sẵn lòng, thay bằng việc tự làm "thám tử" với một tin trên mạng và tự thử một thay đổi nhỏ của riêng mình có viết dự đoán trước', hours: 6 },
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
  { code: 'S-NM-02', title: 'Nguyễn Quang Uẩn (chủ biên) và cộng sự, Tâm lý học đại cương, NXB Đại học Quốc gia Hà Nội: phần phương pháp nghiên cứu tâm lý học', lang: 'vi', role: 'chính', note: 'Tài liệu tiếng Việt chính để đọc thêm. Dự án chưa đối chiếu số chương và số trang: hãy tìm chương bàn về các phương pháp nghiên cứu tâm lý khi đọc.' },
  { code: '', title: 'Sáu bài giảng tiếng Việt của website (mục "Bài giảng")', lang: 'vi', role: 'chính', note: 'Đủ để tự đọc hiểu mà không cần mở tài liệu tiếng Anh.' },
  { code: 'S-ND-04', title: 'OpenStax, Psychology 2e, chương Psychological Research (Nghiên cứu tâm lý học)', lang: 'en', role: 'phụ', note: 'Tiếng Anh, miễn phí, chỉ là link đọc thêm. Số chương dự án chưa đối chiếu: tìm theo tên chương trong mục lục. Website không dịch lại và không sao chép nội dung sách này.' },
];

export const reflection = {
  title: 'Bài tập phản tư cuối học phần',
  intro:
    'Viết khoảng 500 đến 800 chữ bằng lời của bạn. Chọn một tin "nghiên cứu cho thấy" (hoặc "các nhà khoa học vừa phát hiện") đăng trên một tờ báo hay trang tin Việt Nam, về tâm lý, sức khỏe, giấc ngủ, học tập hay nuôi dạy con. Phân tích tin đó theo danh sách câu hỏi ở bài 6 ("Tái lặp, khoa học mở và cách đọc một bài báo"). Ghi rõ tên báo, ngày đăng và đường link để bạn tự tra lại sau này. Không cần tìm ra tin "đúng" hay "sai": kết luận "chưa đủ cơ sở" cũng là một kết luận tốt. Nếu tin nói về sức khỏe của chính bạn hay người thân, đừng tự quyết dùng, đổi hay ngừng thuốc dựa trên bài phân tích; hãy hỏi bác sĩ.',
  prompts: [
    'Tin nói gì, và câu nào trong tin là câu mạnh nhất (ví dụ "giúp", "gây ra", "phòng ngừa")? Tin có dẫn tên nghiên cứu, tạp chí hay nhóm tác giả không, và bạn có tìm được nghiên cứu gốc (hay ít nhất bản tóm tắt) không?',
    'Theo những gì bạn tìm được: nghiên cứu làm trên người hay trên động vật, với bao nhiêu người, ở đâu? Thiết kế là mô tả, tương quan hay thực nghiệm; có nhóm so sánh, có phân nhóm ngẫu nhiên không?',
    'Kết luận trong tin có đi xa hơn thiết kế cho phép không (ví dụ biến tương quan thành nhân quả, suy từ động vật sang người, từ một nhóm nhỏ sang mọi người)? Bạn sẽ viết lại tiêu đề thế nào cho đúng mức?',
    'Ai tài trợ nghiên cứu, ai được lợi nếu người đọc tin? Kết quả đã được nhóm khác làm lại chưa, hay đây là một nghiên cứu đơn lẻ?',
    'Trước khi phân tích, bạn có muốn tin điều tin nói không, và vì sao? Có chỗ nào bạn thấy mình dễ chấp nhận (hoặc dễ bác bỏ) chỉ vì nó hợp với điều mình đã nghĩ? Nếu đã làm một hoạt động gia đình của học phần: điều gì diễn ra tốt, và điều gì bạn làm chưa tốt?',
  ],
  note:
    'Bài phản tư chỉ để bạn tự học, không ai chấm. Bạn có thể viết ngay vào Nhật ký học tập của website tại /nhat-ky/ (nút bên dưới; chỉ lưu trong trình duyệt trên máy này, sửa và xóa được; ai dùng chung máy có thể đọc), hoặc vào sổ tay của mình. Viết xong là coi như đã nộp.',
};

export const passCriteria = {
  pct: 80,
  text: 'Để coi là đạt học phần này (cho riêng bạn tự đánh giá, không cấp bằng): làm đúng từ 80% số câu tự kiểm tra trở lên, và hoàn thành bài phản tư cuối học phần. Hoạt động gia đình là tự nguyện và không phải điều kiện bắt buộc: người thân có quyền không tham gia.',
};
