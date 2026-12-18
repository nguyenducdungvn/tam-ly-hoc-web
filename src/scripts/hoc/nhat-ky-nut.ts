// Cạnh nút "Viết vào Nhật ký": cho biết đã có bao nhiêu mục gắn với đúng ngữ cảnh này. Chỉ đọc trong trình duyệt.
import { docNhatKy } from './luu';

const roots = document.querySelectorAll<HTMLElement>('[data-nk-nut]');
if (roots.length) {
  const list = docNhatKy();
  roots.forEach((r) => {
    const { k = '', b = '', h = '' } = r.dataset;
    const n = list.filter((m) => (h ? m.h === h : m.k === k && (!b || m.b === b))).length;
    const el = r.querySelector<HTMLElement>('[data-nk-dem]')!;
    if (n) {
      el.hidden = false;
      el.textContent = `Bạn đã có ${n} mục nhật ký cho ${h ? 'hoạt động này' : b ? 'bài này' : 'học phần này'}. `;
      const a = document.createElement('a');
      a.href = '/nhat-ky/';
      a.textContent = 'Xem các mục đã viết';
      el.append(a, '.');
    }
  });
}
