// Danh mục học phần đã có trang (khuôn dùng chung src/pages/hoc-phan/[hp]/...).
// Mỗi học phần: thông tin chung (src/data/<học phần>.ts), câu hỏi, thẻ, tên content collection.
//
// KHI THÊM HỌC PHẦN MỚI: viết dữ liệu theo khuôn src/data/nhap-mon.ts, thêm một mục vào `hocPhanTrang` dưới đây,
// thêm collection ở src/content.config.ts, thêm courseLinks ở src/data/curriculum.ts và hocPhanCoCongCu ở src/data/cong-cu-hoc.ts,
// thuật ngữ ở src/data/thuat-ngu.ts, nguồn ở src/data/sources.ts, nguồn minh họa ở src/pages/hoc-phan/[hp]/[slug].astro,
// enum hocPhan (bài phổ thông, hoạt động gia đình) ở src/content.config.ts, và các link ví dụ ở src/pages/huong-dan.astro.
import * as nhapMon from './nhap-mon';
import { questions as cauNhapMon } from './nhap-mon-cau-hoi';
import { cards as theNhapMon } from './nhap-mon-the';
import * as phatTrien from './phat-trien/hoc-phan';
import { questions as cauPhatTrien, cards as thePhatTrien } from './phat-trien/index';
import * as sinhHoc from './sinh-hoc/hoc-phan';
import { questions as cauSinhHoc, cards as theSinhHoc } from './sinh-hoc/index';
import * as ppNghienCuu from './pp-nghien-cuu/hoc-phan';
import { questions as cauPPNC, cards as thePPNC } from './pp-nghien-cuu/index';
import * as thongKe from './thong-ke/hoc-phan';
import { questions as cauTK, cards as theTK } from './thong-ke/index';
import * as tuDuyDaoDuc from './tu-duy-dao-duc/hoc-phan';
import { questions as cauTD, cards as theTD } from './tu-duy-dao-duc/index';
import type { PlanBlock, Material } from './nhap-mon';

export interface CauHoi { id: string; topic: string; kind: 'kt' | 'th'; q: string; options: string[]; answer: number; explain: string }
export interface The { id: string; topic: string; front: string; back: string }

export interface HocPhanTrang {
  courseId: 'nhap-mon' | 'phat-trien' | 'sinh-hoc' | 'pp-nghien-cuu' | 'thong-ke' | 'tu-duy-dao-duc';
  /** Số thứ tự hiển thị ("Học phần 1"). */
  so: number;
  hocKy: number;
  courseName: string;
  /** Tên content collection chứa bài chuyên sâu. */
  collection: 'nhapMon' | 'phatTrien' | 'sinhHoc' | 'ppNghienCuu' | 'thongKe' | 'tuDuyDaoDuc';
  /** Tiền tố khóa tlh:bai của bài chuyên sâu ("nm" cho Học phần 1 vì lý do lịch sử; học phần sau dùng chính courseId). */
  baiPrefix: string;
  /** Mô tả trang (thẻ meta, ≤ 160 ký tự) và mô tả trang thẻ ghi nhớ. */
  moTa: string;
  /** Đoạn giới thiệu đầu trang học phần. */
  gioiThieu: string;
  /** Khoảng độ dài bài, ví dụ "2.700 đến 3.700". */
  doDai: string;
  outcomes: { text: string; apa: number[] }[];
  plan: PlanBlock[];
  totalHours: number;
  blockHours: (b: PlanBlock) => number;
  materials: Material[];
  reflection: { title: string; intro: string; prompts: string[]; note: string };
  passCriteria: { pct: number; text: string };
  questions: CauHoi[];
  cards: The[];
  /** Mã nguồn luôn có trong mục "Nguồn" của trang học phần (ngoài các mã dùng trong giải thích câu hỏi). */
  nguonGoc: string[];
  /** Có mục giới thiệu hoạt động gia đình (/gia-dinh/). */
  giaDinh: boolean;
}

export const hocPhanTrang: HocPhanTrang[] = [
  {
    courseId: 'nhap-mon',
    so: 1,
    hocKy: 1,
    courseName: nhapMon.courseName,
    collection: 'nhapMon',
    baiPrefix: 'nm',
    moTa: 'Học phần 1 (3 tín chỉ, khoảng 150 giờ): mục tiêu, sáu bài giảng tiếng Việt, câu tự kiểm tra, thẻ ghi nhớ, bài phản tư, tiêu chí đạt.',
    gioiThieu: 'Học phần này giới thiệu tâm lý học là gì, ngành bắt đầu thế nào, các hướng tiếp cận lớn và cách học môn này cho hiệu quả.',
    doDai: '2.700 đến 3.700',
    outcomes: nhapMon.outcomes,
    plan: nhapMon.plan,
    totalHours: nhapMon.totalHours,
    blockHours: nhapMon.blockHours,
    materials: nhapMon.materials,
    reflection: nhapMon.reflection,
    passCriteria: nhapMon.passCriteria,
    questions: cauNhapMon,
    cards: theNhapMon,
    nguonGoc: ['S-NM-01', 'S-NM-02', 'S-NM-03', 'S-NM-04', 'S-NM-05', 'S-NM-06', 'S-NM-07', 'S-NM-08', 'S-NM-09', 'S-NM-10', 'S-NM-11', 'S-NM-12', 'S-NM-13', 'S-NM-14', 'S-NM-15', 'S-NM-16', 'S-CT-02'],
    giaDinh: false,
  },
  {
    courseId: 'phat-trien',
    so: 2,
    hocKy: 2,
    courseName: phatTrien.courseName,
    collection: 'phatTrien',
    baiPrefix: 'phat-trien',
    moTa: 'Học phần 2 (3 tín chỉ, khoảng 150 giờ): con người thay đổi từ lúc sinh đến tuổi già. Sáu bài giảng, câu tự kiểm tra, thẻ ghi nhớ, phản tư, hoạt động gia đình.',
    gioiThieu: 'Học phần này đi qua cả đời người: phát triển suốt đời là gì, những năm đầu, tuổi mầm non và tuổi đi học, tuổi vị thành niên, tuổi trưởng thành, tuổi già và cuối đời; kèm sáu hoạt động gia đình tự nguyện.',
    doDai: '3.000 đến 3.600',
    outcomes: phatTrien.outcomes,
    plan: phatTrien.plan,
    totalHours: phatTrien.totalHours,
    blockHours: phatTrien.blockHours,
    materials: phatTrien.materials,
    reflection: phatTrien.reflection,
    passCriteria: phatTrien.passCriteria,
    questions: cauPhatTrien,
    cards: thePhatTrien,
    nguonGoc: ['S-PD-01', 'S-PD-02', 'S-PD-04', 'S-PD-05', 'S-PD-06', 'S-ND-04', 'S-ND-05', 'S-ND-25', 'S-CT-02'],
    giaDinh: true,
  },
  {
    courseId: 'sinh-hoc',
    so: 3,
    hocKy: 1,
    courseName: sinhHoc.courseName,
    collection: 'sinhHoc',
    baiPrefix: 'sinh-hoc',
    moTa: 'Học phần 3 (3 tín chỉ, khoảng 150 giờ): não, hệ thần kinh, hormone, giấc ngủ và hành vi. Sáu bài giảng, câu tự kiểm tra, thẻ ghi nhớ, phản tư.',
    gioiThieu: 'Học phần này đi qua nền tảng sinh học của tâm lý: nơ-ron và xi-náp, tổ chức hệ thần kinh và các vùng não, cách nghiên cứu não cùng tính dẻo, gen và môi trường, hệ nội tiết và căng thẳng, giấc ngủ và nhịp sinh học, hoạt động thần kinh cấp cao theo Pavlov. Não là một tầng giải thích bên cạnh tâm lý và xã hội, không phải lời giải thích duy nhất. Kèm hai hoạt động gia đình tự nguyện.',
    doDai: '3.100 đến 4.000',
    outcomes: sinhHoc.outcomes,
    plan: sinhHoc.plan,
    totalHours: sinhHoc.totalHours,
    blockHours: sinhHoc.blockHours,
    materials: sinhHoc.materials,
    reflection: sinhHoc.reflection,
    passCriteria: sinhHoc.passCriteria,
    questions: cauSinhHoc,
    cards: theSinhHoc,
    nguonGoc: ['S-NM-02', 'S-NM-09', 'S-ND-04', 'S-SH-01', 'S-SH-02', 'S-SH-16', 'S-SH-22', 'S-SH-29', 'S-CT-02'],
    giaDinh: true,
  },
  {
    courseId: 'pp-nghien-cuu',
    so: 4,
    hocKy: 1,
    courseName: ppNghienCuu.courseName,
    collection: 'ppNghienCuu',
    baiPrefix: 'pp-nghien-cuu',
    moTa: 'Học phần 4 (3 tín chỉ, khoảng 150 giờ): đọc hiểu nghiên cứu tâm lý, đo lường, tương quan, thực nghiệm, đạo đức, tái lặp. Sáu bài giảng, câu tự kiểm tra, thẻ.',
    gioiThieu: 'Học phần này giúp đọc hiểu nghiên cứu tâm lý: khoa học biết điều gì bằng cách nào, đo lường, nghiên cứu mô tả và tương quan, thực nghiệm, đạo đức nghiên cứu với con người, tái lặp và cách đọc tin "nghiên cứu cho thấy". Học phần dành cho người tự học muốn đọc nghiên cứu cho tỉnh táo, không phải giáo trình làm luận văn. Kèm hai hoạt động gia đình tự nguyện.',
    doDai: '3.300 đến 4.000',
    outcomes: ppNghienCuu.outcomes,
    plan: ppNghienCuu.plan,
    totalHours: ppNghienCuu.totalHours,
    blockHours: ppNghienCuu.blockHours,
    materials: ppNghienCuu.materials,
    reflection: ppNghienCuu.reflection,
    passCriteria: ppNghienCuu.passCriteria,
    questions: cauPPNC,
    cards: thePPNC,
    nguonGoc: ['S-NM-02', 'S-ND-04', 'S-PP-01', 'S-PP-03', 'S-PP-10', 'S-PP-16', 'S-PP-19', 'S-CT-02'],
    giaDinh: true,
  },
  {
    courseId: 'thong-ke',
    so: 5,
    hocKy: 1,
    courseName: thongKe.courseName,
    collection: 'thongKe',
    baiPrefix: 'thong-ke',
    moTa: 'Học phần 5 (3 tín chỉ, khoảng 150 giờ): thống kê để đọc hiểu: phân bố, trung bình, tương quan, mẫu, giá trị p, độ lớn hiệu ứng, nguy cơ. Sáu bài, câu hỏi.',
    gioiThieu: 'Học phần này giúp đọc hiểu những con số trong nghiên cứu tâm lý và trong tin tức: dữ liệu và biểu đồ, trung bình và độ phân tán, tương quan và hồi quy về trung bình, mẫu và khoảng tin cậy, kiểm định giả thuyết và giá trị p, độ lớn hiệu ứng và nguy cơ. Đây là thống kê để đọc hiểu, không phải để tính tay hay dùng phần mềm; con số trong ví dụ là số giả để minh họa, trừ khi có ghi nguồn. Kèm hai hoạt động gia đình tự nguyện.',
    doDai: '2.500 đến 4.000',
    outcomes: thongKe.outcomes,
    plan: thongKe.plan,
    totalHours: thongKe.totalHours,
    blockHours: thongKe.blockHours,
    materials: thongKe.materials,
    reflection: thongKe.reflection,
    passCriteria: thongKe.passCriteria,
    questions: cauTK,
    cards: theTK,
    nguonGoc: ['S-NM-02', 'S-ND-04', 'S-TK-02', 'S-TK-03', 'S-TK-05', 'S-TK-06', 'S-CT-02'],
    giaDinh: true,
  },
  {
    courseId: 'tu-duy-dao-duc',
    so: 6,
    hocKy: 1,
    courseName: tuDuyDaoDuc.courseName,
    collection: 'tuDuyDaoDuc',
    baiPrefix: 'tu-duy-dao-duc',
    moTa: 'Học phần 6 (3 tín chỉ, khoảng 150 giờ): tư duy phản biện, ngụy biện, giả khoa học, tin sai trên mạng, đạo đức nghề tâm lý và công nghệ. Sáu bài, câu hỏi.',
    gioiThieu: 'Học phần này luyện cách đánh giá lý lẽ và bằng chứng trước khi tin hay chia sẻ: vì sao tư duy phản biện khó, lập luận và ngụy biện, khoa học và giả khoa học về tâm lý, tin sai lệch trên mạng xã hội, đạo đức nghề tâm lý, và đạo đức khi dùng hiểu biết tâm lý trong đời sống và công nghệ. Tư duy phản biện dùng cho chính mình trước, không phải để bắt lỗi người khác; mọi ví dụ ngụy biện và tin sai đều hư cấu. Đây là học phần cuối của học kỳ 1. Kèm hai hoạt động gia đình tự nguyện.',
    doDai: '2.500 đến 4.000',
    outcomes: tuDuyDaoDuc.outcomes,
    plan: tuDuyDaoDuc.plan,
    totalHours: tuDuyDaoDuc.totalHours,
    blockHours: tuDuyDaoDuc.blockHours,
    materials: tuDuyDaoDuc.materials,
    reflection: tuDuyDaoDuc.reflection,
    passCriteria: tuDuyDaoDuc.passCriteria,
    questions: cauTD,
    cards: theTD,
    nguonGoc: ['S-NM-02', 'S-ND-04', 'S-TD-01', 'S-TD-02', 'S-TD-06', 'S-TD-14', 'S-PP-12', 'S-CT-02'],
    giaDinh: true,
  },
];

export const hocPhanTheoId = (id: string) => hocPhanTrang.find((h) => h.courseId === id);
