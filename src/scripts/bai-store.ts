// Lưu "đã học xong bài" (khóa "tlh:bai") TRONG TRÌNH DUYỆT. Không gửi gì lên máy chủ.
// Mỗi mục dạng "nm/<slug>" (Học phần 1), "pt/<slug>" (bài phổ thông) hoặc "<courseId>/<slug>" (các học phần sau).
// Làm sạch ở src/lib/hoc/kho.ts (lamSachBai). clearAll() trong store.ts xóa mọi khóa "tlh:".
import { docBai, ghiBai } from './hoc/luu';
export { KEY_BAI } from '../lib/hoc/kho';

export function readBai(): string[] {
  return docBai();
}
/** Trả về false nếu không lưu được (bộ nhớ đầy hoặc trình duyệt chặn). */
export function writeBai(list: string[]): boolean {
  return ghiBai(list);
}
