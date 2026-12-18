// Nội dung bài học viết bằng Markdown trong src/content/. Mỗi chủ đề một tệp.
// Cách trích dẫn trong bài: gõ [[S-NM-03]] (hai ngoặc vuông); trang sẽ biến thành link tới mục nguồn.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const bai = z.object({
  title: z.string(),
  description: z.string(),
  /** Số thứ tự bài trong học phần. */
  order: z.number(),
  /** Giờ ước tính cho riêng việc đọc bài (không gồm câu hỏi, ôn tập). */
  /** Mã nguồn dùng trong bài, theo docs/SOURCES.md. */
  sources: z.array(z.string()),
  /** Hộp "Điều cần nhớ" cuối bài. Có thể dùng [[S-NM-xx]]. */
  dieuCanNho: z.array(z.string()).min(3),
  /** Bài phổ thông: slug bài chuyên sâu tương ứng ("Học sâu hơn"). */
  hocSauHon: z.string().optional(),
  /** Bài phổ thông: courseId của học phần chứa bài chuyên sâu tương ứng. Bỏ trống = 'nhap-mon' (Học phần 1). */
  hocPhan: z.enum(['nhap-mon', 'phat-trien', 'sinh-hoc', 'pp-nghien-cuu', 'thong-ke', 'tu-duy-dao-duc']).optional(),
});

/** Hoạt động thực hành gia đình (src/content/gia-dinh/). */
const giaDinh = z.object({
  title: z.string(),
  description: z.string(),
  order: z.number(),
  /** Nhóm: vợ chồng; cha mẹ và con; con cháu và ông bà. */
  nhom: z.enum(['vo-chong', 'cha-me-con', 'ong-ba-chau']),
  /** Thời gian gợi ý, ví dụ "20–30 phút". */
  thoiGian: z.string(),
  /** courseId của học phần đi kèm hoạt động. Bỏ trống = 'phat-trien' (Học phần 2). */
  hocPhan: z.enum(['phat-trien', 'sinh-hoc', 'pp-nghien-cuu', 'thong-ke', 'tu-duy-dao-duc']).optional(),
  sources: z.array(z.string()),
  dieuCanNho: z.array(z.string()).min(3),
});

export const collections = {
  nhapMon: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/nhap-mon' }), schema: bai }),
  phoThong: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/pho-thong' }), schema: bai }),
  phatTrien: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/phat-trien' }), schema: bai }),
  sinhHoc: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/sinh-hoc' }), schema: bai }),
  ppNghienCuu: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/pp-nghien-cuu' }), schema: bai }),
  thongKe: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/thong-ke' }), schema: bai }),
  tuDuyDaoDuc: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/tu-duy-dao-duc' }), schema: bai }),
  giaDinh: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/gia-dinh' }), schema: giaDinh }),
};
