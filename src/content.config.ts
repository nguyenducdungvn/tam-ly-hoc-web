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
});

export const collections = {
  nhapMon: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/nhap-mon' }), schema: bai }),
  phoThong: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/pho-thong' }), schema: bai }),
};
