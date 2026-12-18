// Đọc/ghi dữ liệu công cụ học trong localStorage (trình duyệt). Không gửi gì lên máy chủ.
// Nếu trình duyệt chặn localStorage, dữ liệu giữ tạm trong bộ nhớ đến khi đóng trang.
import { allCourses } from '../../data/curriculum';
import {
  KEY_BAI, KEY_NHATKY, KEY_QUIZ, KEY_THE,
  lamSachBai, lamSachNhatKy, lamSachQuiz, lamSachThe,
  type MucNhatKy, type QuizData, type TheData,
} from '../../lib/hoc/kho';

/** courseId hợp lệ: cả 22 học phần trong khung (src/data/curriculum.ts). */
export const courseIds: ReadonlySet<string> = new Set(allCourses.map((c) => c.id));
export const tenHp = (id: string) => allCourses.find((c) => c.id === id)?.name ?? id;

const mem = new Map<string, string>();
export let luuDuoc = true;

function rd(k: string): string | null {
  try {
    return localStorage.getItem(k);
  } catch {
    luuDuoc = false;
    return mem.get(k) ?? null;
  }
}
/** Ghi; trả về false nếu không lưu được (bộ nhớ đầy hoặc bị chặn). */
function wr(k: string, v: string): boolean {
  try {
    localStorage.setItem(k, v);
    return true;
  } catch {
    mem.set(k, v);
    luuDuoc = false;
    // Phân biệt "bị chặn hoàn toàn" (vẫn giữ tạm trong bộ nhớ) với "đầy": cả hai đều báo cho người dùng.
    return false;
  }
}
function json(k: string): unknown {
  try {
    const s = rd(k);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

export const docQuiz = (): QuizData => lamSachQuiz(json(KEY_QUIZ), courseIds);
export const ghiQuiz = (d: QuizData) => wr(KEY_QUIZ, JSON.stringify(d));
export const docThe = (): TheData => lamSachThe(json(KEY_THE), courseIds);
export const ghiThe = (d: TheData) => wr(KEY_THE, JSON.stringify(d));
export const docNhatKy = (): MucNhatKy[] => lamSachNhatKy(json(KEY_NHATKY), courseIds);
export const ghiNhatKy = (d: MucNhatKy[]) => wr(KEY_NHATKY, JSON.stringify(d));
export const docBai = (): string[] => lamSachBai(json(KEY_BAI), courseIds);
export const ghiBai = (d: string[]) => wr(KEY_BAI, JSON.stringify(d));

/** Xóa bản tạm trong bộ nhớ (dùng cùng clearAll() của store.ts). */
export function xoaBoNhoTam(): void {
  mem.clear();
}

/** Báo cho các phần khác trên trang biết dữ liệu vừa đổi (nhập file, xóa toàn bộ). */
export const SU_KIEN_DOI = 'tlh:du-lieu-doi';
