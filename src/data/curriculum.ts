export interface Course {
  id: string;
  name: string;
  credits: number;
  /** Tầng kiến thức (1-5), xem `layers`. */
  layer: number;
  /** "Học xong, bạn xây dựng được gì" (1-2 câu). Do dự án tự viết, là mục tiêu học tập của khung này. */
  outcome: string;
  /** Mục tiêu APA 3.0 liên quan (số 1-5), xem `apaGoals`. */
  apa: number[];
}

export interface Layer {
  id: number;
  name: string;
  summary: string;
}

export interface Semester {
  id: number;
  courses: Course[];
}

const c = (id: string, name: string, layer: number, apa: number[], outcome: string): Course => ({
  id,
  name,
  credits: 3,
  layer,
  apa,
  outcome,
});

// 5 mục tiêu của APA Guidelines for the Undergraduate Psychology Major 3.0 (2023), tên gọi theo docs/SPEC.md mục 3 [mức TB].
export const apaGoals: Record<number, string> = {
  1: 'Kiến thức nội dung và ứng dụng',
  2: 'Nghiên cứu khoa học và tư duy phản biện',
  3: 'Giá trị trong khoa học tâm lý',
  4: 'Giao tiếp, hiểu biết tâm lý và kỹ năng công nghệ',
  5: 'Phát triển cá nhân và nghề nghiệp',
};

// Năm tầng kiến thức. Tầng 1 nằm ở học kỳ 1; tầng 2 và 3 cùng nằm ở học kỳ 2; tầng 4 ở học kỳ 3; tầng 5 trải từ học kỳ 3 sang học kỳ 4.
export const layers: Layer[] = [
  { id: 1, name: 'Nền tảng khoa học và phương pháp', summary: 'Tâm lý học là gì, não bộ liên quan thế nào, và làm sao biết một điều có đáng tin hay không.' },
  { id: 2, name: 'Các quá trình tâm lý', summary: 'Con người nhận biết, ghi nhớ, suy nghĩ, học, có động lực và cảm xúc ra sao.' },
  { id: 3, name: 'Con người phát triển, nhân cách và xã hội', summary: 'Mỗi người thay đổi theo tuổi, khác nhau ở đâu, và chịu ảnh hưởng của người khác và văn hóa thế nào.' },
  { id: 4, name: 'Sức khỏe tâm thần và đánh giá', summary: 'Phân biệt điều bình thường với điều cần giúp đỡ chuyên môn; biết giới hạn của việc tự học.' },
  { id: 5, name: 'Ứng dụng: gia đình, giáo dục, tổ chức, tổng hợp', summary: 'Đưa kiến thức vào đời sống cụ thể một cách tôn trọng, rồi tổng hợp lại.' },
];

// Nguồn: docs/CURRICULUM.md (khung 66 tín chỉ, 22 học phần x 3 tín chỉ)
export const semesters: Semester[] = [
  {
    id: 1,
    courses: [
      c('nhap-mon', 'Nhập môn Tâm lý học và lịch sử ngành', 1, [1, 2], 'Kể được các hướng tiếp cận và mốc lớn trong lịch sử tâm lý học, và phân biệt hiểu biết có kiểm chứng với suy đoán thông thường về con người.'),
      c('sinh-hoc', 'Tâm lý học sinh học (thần kinh, hoạt động thần kinh cấp cao)', 1, [1, 2], 'Mô tả được những nét chính về cách hệ thần kinh liên quan đến hành vi, cảm xúc và trí nhớ, đồng thời nhận ra các ngộ nhận phổ biến về não bộ.'),
      c('pp-nghien-cuu', 'Phương pháp nghiên cứu tâm lý học', 1, [2, 3], 'Đọc được một nghiên cứu tâm lý và chỉ ra điểm mạnh, điểm yếu; phân biệt tương quan với nhân quả; phác thảo được một nghiên cứu nhỏ có tôn trọng người tham gia.'),
      c('thong-ke', 'Thống kê cho tâm lý học', 1, [2], 'Hiểu các số liệu mô tả và kiểm định cơ bản trong báo cáo nghiên cứu, và nhận ra khi nào một con số bị diễn giải quá mức.'),
      c('tu-duy-dao-duc', 'Tư duy phản biện và đạo đức trong tâm lý học', 1, [2, 3], 'Đánh giá được độ tin cậy của một thông tin tâm lý trên mạng hay sách báo, và nêu được các nguyên tắc đạo đức khi làm việc với con người.'),
    ],
  },
  {
    id: 2,
    courses: [
      c('nhan-thuc', 'Tâm lý học nhận thức (cảm giác, tri giác, trí nhớ, tư duy)', 2, [1, 5], 'Giải thích được cách ta nhìn, nhớ và suy nghĩ, kể cả những sai lệch thường gặp, rồi dùng hiểu biết đó để tự học và ghi nhớ hiệu quả hơn.'),
      c('hoc-tap-dong-co', 'Học tập, động cơ và cảm xúc', 2, [1, 5], 'Giải thích được vì sao con người học, có hoặc mất động lực, và cảm xúc tác động thế nào; vận dụng để tự điều chỉnh việc học và đời sống của mình.'),
      c('phat-trien', 'Tâm lý học phát triển suốt đời', 3, [1, 5], 'Mô tả được những thay đổi chính từ thời thơ ấu đến tuổi già và hiểu vì sao các thế hệ trong gia đình có nhu cầu khác nhau.'),
      c('nhan-cach', 'Tâm lý học nhân cách', 3, [1, 3], 'So sánh được các cách tiếp cận về nhân cách và hiểu sự khác biệt giữa người với người mà không đóng khung hay gán nhãn ai.'),
      c('xa-hoi', 'Tâm lý học xã hội', 3, [1, 3], 'Giải thích được ảnh hưởng của nhóm, thái độ và định kiến lên hành vi, và nhận ra những thiên lệch trong cách mình đánh giá người khác.'),
      c('van-hoa-vn', 'Tâm lý học văn hóa và con người Việt Nam', 3, [1, 3], 'Phân tích được văn hóa tác động lên suy nghĩ và hành vi trong đời sống Việt Nam, đồng thời tránh khái quát hóa quá mức về một dân tộc hay một vùng.'),
    ],
  },
  {
    id: 3,
    courses: [
      c('tam-benh-hoc', 'Tâm bệnh học đại cương', 4, [1, 3], 'Hiểu cách ngành phân biệt cảm xúc bình thường với rối loạn tâm thần, vì sao chỉ chuyên gia mới chẩn đoán, và khi nào nên khuyên người thân đi khám.'),
      c('danh-gia', 'Đánh giá tâm lý', 4, [2, 3], 'Hiểu mục đích, độ tin cậy và độ hiệu lực (độ giá trị) của công cụ đánh giá tâm lý, và nhận ra giới hạn của các bài trắc nghiệm trực tuyến.'),
      c('suc-khoe', 'Tâm lý học sức khỏe', 4, [1, 5], 'Giải thích được mối liên hệ giữa căng thẳng, thói quen sống và sức khỏe, và xây dựng được một kế hoạch chăm sóc sức khỏe tinh thần vừa sức cho bản thân.'),
      c('lam-sang', 'Tâm lý học lâm sàng đại cương', 4, [1, 3], 'Mô tả được công việc của nhà tâm lý lâm sàng, các hướng can thiệp đã được nghiên cứu, và ranh giới giữa giúp đỡ của người thân với trị liệu chuyên môn.'),
      c('tham-van', 'Tâm lý học tham vấn nhập môn', 4, [3, 4], 'Thực hành được các kỹ năng lắng nghe và đặt câu hỏi cơ bản trong trò chuyện hằng ngày, và biết giới hạn của việc giúp đỡ không chuyên.'),
      c('gia-dinh-hon-nhan', 'Tâm lý học gia đình và hôn nhân', 5, [1, 4], 'Hiểu các yếu tố liên quan đến gắn bó, giao tiếp và xung đột trong gia đình, và chọn được cách tiếp cận tôn trọng khi có bất đồng giữa các thế hệ.'),
    ],
  },
  {
    id: 4,
    courses: [
      c('giao-duc', 'Tâm lý học giáo dục và học đường', 5, [1, 5], 'Hiểu cách trẻ học ở nhà và ở trường, vai trò của động lực và môi trường, và hỗ trợ việc học của con mà không tạo áp lực quá mức.'),
      c('quan-ly', 'Tâm lý học quản lý và tổ chức', 5, [1, 4, 5], 'Giải thích được động lực làm việc, làm việc nhóm, lãnh đạo và kiệt sức nghề nghiệp, rồi áp dụng vào giao tiếp và cách làm việc của mình.'),
      c('tich-cuc', 'Tâm lý học tích cực và hạnh phúc', 5, [1, 5], 'Hiểu các nghiên cứu về hạnh phúc và điểm mạnh cá nhân, và phân biệt được can thiệp có bằng chứng với những lời hứa quá đà.'),
      c('thuc-hanh-gia-dinh', 'Thực hành gia đình có phản tư', 5, [3, 4, 5], 'Thiết kế và thực hiện được một hoạt động tự nguyện với người thân, rồi viết phản tư trung thực, kể cả điều mình làm chưa tốt.'),
      c('tieu-luan', 'Tiểu luận tổng hợp cuối khóa', 5, [2, 4, 5], 'Viết được một tiểu luận có dẫn nguồn, nối kiến thức của nhiều học phần để làm rõ một vấn đề cụ thể trong đời sống.'),
    ],
  },
];

export const totalCredits = semesters.reduce(
  (sum, s) => sum + s.courses.reduce((a, x) => a + x.credits, 0),
  0,
);

export const allCourses: Course[] = semesters.flatMap((s) => s.courses);

/** Học phần đã có trang nội dung: id -> đường dẫn. Học phần chưa có thì không có mục ở đây. */
export const courseLinks: Record<string, string> = {
  'nhap-mon': '/hoc-phan/nhap-mon/',
  'phat-trien': '/hoc-phan/phat-trien/',
  'sinh-hoc': '/hoc-phan/sinh-hoc/',
  'pp-nghien-cuu': '/hoc-phan/pp-nghien-cuu/',
  'thong-ke': '/hoc-phan/thong-ke/',
  'tu-duy-dao-duc': '/hoc-phan/tu-duy-dao-duc/',
};
