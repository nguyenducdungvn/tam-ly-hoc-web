// Danh sách học phần đã có công cụ học (tự kiểm tra, thẻ ghi nhớ, nhật ký).
// Dùng cho: trang Nhật ký (chọn học phần, bài), trang Hồ sơ (tóm tắt), không dùng cho việc làm sạch dữ liệu
// (việc làm sạch nhận mọi courseId trong src/data/curriculum.ts).
//
// KHI THÊM HỌC PHẦN MỚI: thêm một mục vào mảng dưới đây (import câu hỏi, thẻ của học phần đó).
import type { CollectionKey } from 'astro:content';
import { questions as cauNhapMon } from './nhap-mon-cau-hoi';
import { cards as theNhapMon } from './nhap-mon-the';
import { questions as cauPhatTrien, cards as thePhatTrien } from './phat-trien/index';
import { questions as cauSinhHoc, cards as theSinhHoc } from './sinh-hoc/index';
import { questions as cauPPNC, cards as thePPNC } from './pp-nghien-cuu/index';
import { questions as cauTK, cards as theTK } from './thong-ke/index';
import { questions as cauTD, cards as theTD } from './tu-duy-dao-duc/index';

export interface HocPhanCongCu {
  /** courseId trong src/data/curriculum.ts. */
  courseId: string;
  /** Tên ngắn hiển thị. */
  ten: string;
  /** Trang học phần, trang thẻ ghi nhớ. */
  url: string;
  theUrl: string;
  /** Tiền tố khóa tlh:bai của bài chuyên sâu trong học phần này ("nm" cho Học phần 1; học phần sau dùng chính courseId). */
  baiPrefix: string;
  /** Tên content collection chứa bài giảng (để trang Nhật ký liệt kê bài). */
  collection: CollectionKey;
  /** Mã các thẻ ghi nhớ, mã các câu tự kiểm tra (để tóm tắt số thẻ đến hạn, số câu). */
  cardIds: string[];
  questionIds: string[];
}

export const hocPhanCoCongCu: HocPhanCongCu[] = [
  {
    courseId: 'nhap-mon',
    ten: 'Học phần 1: Nhập môn Tâm lý học và lịch sử ngành',
    url: '/hoc-phan/nhap-mon/',
    theUrl: '/hoc-phan/nhap-mon/the-ghi-nho/',
    baiPrefix: 'nm',
    collection: 'nhapMon',
    cardIds: theNhapMon.map((c) => c.id),
    questionIds: cauNhapMon.map((q) => q.id),
  },
  {
    courseId: 'phat-trien',
    ten: 'Học phần 2: Tâm lý học phát triển suốt đời',
    url: '/hoc-phan/phat-trien/',
    theUrl: '/hoc-phan/phat-trien/the-ghi-nho/',
    baiPrefix: 'phat-trien',
    collection: 'phatTrien',
    cardIds: thePhatTrien.map((c) => c.id),
    questionIds: cauPhatTrien.map((q) => q.id),
  },
  {
    courseId: 'sinh-hoc',
    ten: 'Học phần 3: Tâm lý học sinh học',
    url: '/hoc-phan/sinh-hoc/',
    theUrl: '/hoc-phan/sinh-hoc/the-ghi-nho/',
    baiPrefix: 'sinh-hoc',
    collection: 'sinhHoc',
    cardIds: theSinhHoc.map((c) => c.id),
    questionIds: cauSinhHoc.map((q) => q.id),
  },
  {
    courseId: 'pp-nghien-cuu',
    ten: 'Học phần 4: Phương pháp nghiên cứu tâm lý học',
    url: '/hoc-phan/pp-nghien-cuu/',
    theUrl: '/hoc-phan/pp-nghien-cuu/the-ghi-nho/',
    baiPrefix: 'pp-nghien-cuu',
    collection: 'ppNghienCuu',
    cardIds: thePPNC.map((c) => c.id),
    questionIds: cauPPNC.map((q) => q.id),
  },
  {
    courseId: 'thong-ke',
    ten: 'Học phần 5: Thống kê cho tâm lý học',
    url: '/hoc-phan/thong-ke/',
    theUrl: '/hoc-phan/thong-ke/the-ghi-nho/',
    baiPrefix: 'thong-ke',
    collection: 'thongKe',
    cardIds: theTK.map((c) => c.id),
    questionIds: cauTK.map((q) => q.id),
  },
  {
    courseId: 'tu-duy-dao-duc',
    ten: 'Học phần 6: Tư duy phản biện và đạo đức trong tâm lý học',
    url: '/hoc-phan/tu-duy-dao-duc/',
    theUrl: '/hoc-phan/tu-duy-dao-duc/the-ghi-nho/',
    baiPrefix: 'tu-duy-dao-duc',
    collection: 'tuDuyDaoDuc',
    cardIds: theTD.map((c) => c.id),
    questionIds: cauTD.map((q) => q.id),
  },
];
