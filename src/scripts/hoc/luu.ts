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
/** false khi đã có lần đọc/ghi localStorage thất bại trong phiên này. */
export let luuDuoc = true;
/** Lý do lần ghi gần nhất thất bại: "day" = bộ nhớ trình duyệt đầy (QuotaExceededError), "chan" = trình duyệt chặn lưu. */
export type LoiLuu = 'day' | 'chan';
export let loiLuu: LoiLuu | null = null;

function laDay(e: unknown): boolean {
  if (!(e instanceof DOMException)) return false;
  // Tên chuẩn QuotaExceededError; Firefox cũ dùng NS_ERROR_DOM_QUOTA_REACHED.
  return e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED';
}

function rd(k: string): string | null {
  try {
    return localStorage.getItem(k);
  } catch {
    luuDuoc = false;
    return mem.get(k) ?? null;
  }
}
/**
 * Ghi; trả về false nếu không lưu được (xem loiLuu để biết vì sao).
 * tam = true: khi trình duyệt CHẶN lưu, giữ tạm trong bộ nhớ đến khi đóng trang (tự kiểm tra, thẻ, bài đã học).
 * Khi bộ nhớ ĐẦY thì không giữ tạm: dữ liệu cũ trong localStorage vẫn là bản đúng.
 */
function wr(k: string, v: string, tam = true): boolean {
  try {
    localStorage.setItem(k, v);
    loiLuu = null;
    return true;
  } catch (e) {
    luuDuoc = false;
    loiLuu = laDay(e) ? 'day' : 'chan';
    if (tam && loiLuu === 'chan') mem.set(k, v);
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
/** Nhật ký không giữ tạm khi lỗi: trang Nhật ký giữ nguyên chữ trong ô viết để người dùng không mất nội dung. */
export const ghiNhatKy = (d: MucNhatKy[]) => wr(KEY_NHATKY, JSON.stringify(d), false);
export const docBai = (): string[] => lamSachBai(json(KEY_BAI), courseIds);
export const ghiBai = (d: string[]) => wr(KEY_BAI, JSON.stringify(d));

/** Xóa bản tạm trong bộ nhớ (dùng cùng clearAll() của store.ts). */
export function xoaBoNhoTam(): void {
  mem.clear();
}

/** Báo cho các phần khác trên trang biết dữ liệu vừa đổi (nhập file, xóa toàn bộ). */
export const SU_KIEN_DOI = 'tlh:du-lieu-doi';

/** Câu báo lỗi lưu dễ hiểu. viec: "câu trả lời", "lịch ôn thẻ", "mục nhật ký"... */
export function cauLoiLuu(viec: string, loi: LoiLuu | null = loiLuu): string {
  if (loi === 'day') {
    return `Chưa lưu được ${viec}: bộ nhớ của trình duyệt dành cho website này đã đầy. Hãy vào trang Hồ sơ, bấm "Xuất dữ liệu (JSON)" để giữ một bản, rồi xóa bớt mục nhật ký cũ hoặc dữ liệu không cần.`;
  }
  return `Chưa lưu được ${viec}: trình duyệt đang chặn lưu dữ liệu cho website này (thường do chế độ ẩn danh hoặc cài đặt chặn lưu trữ). Những gì bạn làm chỉ giữ đến khi đóng trang.`;
}

/**
 * Hiện thông báo lỗi lưu NHÌN THẤY ĐƯỢC: một dải cố định ở cuối màn hình (role="alert", có nút Đóng),
 * để người dùng thấy ngay dù đang ở giữa trang. Gọi lại thì chỉ cập nhật chữ.
 */
export function baoLoiLuu(viec: string): void {
  let box = document.getElementById('luu-loi');
  if (!box) {
    box = document.createElement('div');
    box.id = 'luu-loi';
    box.className = 'luu-loi';
    box.setAttribute('role', 'alert');
    box.setAttribute('data-pagefind-ignore', '');
    const p = document.createElement('p');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn secondary';
    b.textContent = 'Đóng';
    b.addEventListener('click', () => box!.remove());
    box.append(p, b);
    document.body.append(box);
  }
  box.querySelector('p')!.textContent = cauLoiLuu(viec);
}
