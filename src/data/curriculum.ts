export interface Course {
  id: string;
  name: string;
  credits: number;
}

export interface Semester {
  id: number;
  courses: Course[];
}

const c = (id: string, name: string): Course => ({ id, name, credits: 3 });

// Nguồn: docs/CURRICULUM.md (khung 66 tín chỉ, 22 học phần x 3 tín chỉ)
export const semesters: Semester[] = [
  {
    id: 1,
    courses: [
      c('nhap-mon', 'Nhập môn Tâm lý học và lịch sử ngành'),
      c('sinh-hoc', 'Tâm lý học sinh học (thần kinh, hoạt động thần kinh cấp cao)'),
      c('pp-nghien-cuu', 'Phương pháp nghiên cứu tâm lý học'),
      c('thong-ke', 'Thống kê cho tâm lý học'),
      c('tu-duy-dao-duc', 'Tư duy phản biện và đạo đức trong tâm lý học'),
    ],
  },
  {
    id: 2,
    courses: [
      c('nhan-thuc', 'Tâm lý học nhận thức (cảm giác, tri giác, trí nhớ, tư duy)'),
      c('hoc-tap-dong-co', 'Học tập, động cơ và cảm xúc'),
      c('phat-trien', 'Tâm lý học phát triển suốt đời'),
      c('nhan-cach', 'Tâm lý học nhân cách'),
      c('xa-hoi', 'Tâm lý học xã hội'),
      c('van-hoa-vn', 'Tâm lý học văn hóa và con người Việt Nam'),
    ],
  },
  {
    id: 3,
    courses: [
      c('tam-benh-hoc', 'Tâm bệnh học đại cương'),
      c('danh-gia', 'Đánh giá tâm lý'),
      c('suc-khoe', 'Tâm lý học sức khỏe'),
      c('lam-sang', 'Tâm lý học lâm sàng đại cương'),
      c('tham-van', 'Tâm lý học tham vấn nhập môn'),
      c('gia-dinh-hon-nhan', 'Tâm lý học gia đình và hôn nhân'),
    ],
  },
  {
    id: 4,
    courses: [
      c('giao-duc', 'Tâm lý học giáo dục và học đường'),
      c('quan-ly', 'Tâm lý học quản lý và tổ chức'),
      c('tich-cuc', 'Tâm lý học tích cực và hạnh phúc'),
      c('thuc-hanh-gia-dinh', 'Thực hành gia đình có phản tư'),
      c('tieu-luan', 'Tiểu luận tổng hợp cuối khóa'),
    ],
  },
];

export const totalCredits = semesters.reduce(
  (sum, s) => sum + s.courses.reduce((a, x) => a + x.credits, 0),
  0,
);

export const allCourses: Course[] = semesters.flatMap((s) => s.courses);
