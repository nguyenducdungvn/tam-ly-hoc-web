export interface Course {
  name: string;
  credits: number;
}

export interface Semester {
  id: number;
  courses: Course[];
}

const c = (name: string): Course => ({ name, credits: 3 });

// Nguồn: docs/CURRICULUM.md (khung 66 tín chỉ, 22 học phần x 3 tín chỉ)
export const semesters: Semester[] = [
  {
    id: 1,
    courses: [
      c('Nhập môn Tâm lý học và lịch sử ngành'),
      c('Tâm lý học sinh học (thần kinh, hoạt động thần kinh cấp cao)'),
      c('Phương pháp nghiên cứu tâm lý học'),
      c('Thống kê cho tâm lý học'),
      c('Tư duy phản biện và đạo đức trong tâm lý học'),
    ],
  },
  {
    id: 2,
    courses: [
      c('Tâm lý học nhận thức (cảm giác, tri giác, trí nhớ, tư duy)'),
      c('Học tập, động cơ và cảm xúc'),
      c('Tâm lý học phát triển suốt đời'),
      c('Tâm lý học nhân cách'),
      c('Tâm lý học xã hội'),
      c('Tâm lý học văn hóa và con người Việt Nam'),
    ],
  },
  {
    id: 3,
    courses: [
      c('Tâm bệnh học đại cương'),
      c('Đánh giá tâm lý'),
      c('Tâm lý học sức khỏe'),
      c('Tâm lý học lâm sàng đại cương'),
      c('Tâm lý học tham vấn nhập môn'),
      c('Tâm lý học gia đình và hôn nhân'),
    ],
  },
  {
    id: 4,
    courses: [
      c('Tâm lý học giáo dục và học đường'),
      c('Tâm lý học quản lý và tổ chức'),
      c('Tâm lý học tích cực và hạnh phúc'),
      c('Thực hành gia đình có phản tư'),
      c('Tiểu luận tổng hợp cuối khóa'),
    ],
  },
];

export const totalCredits = semesters.reduce(
  (sum, s) => sum + s.courses.reduce((a, x) => a + x.credits, 0),
  0,
);
