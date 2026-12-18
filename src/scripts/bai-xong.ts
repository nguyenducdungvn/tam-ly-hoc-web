// Nút "Đã học xong bài này". Chỉ lưu trong trình duyệt (khóa "tlh:bai"), không gửi gì đi.
import { readBai, writeBai } from './bai-store';

const root = document.querySelector<HTMLElement>('[data-bai-xong]');
// Dọn khóa cũ của tính năng mời cà phê đã gỡ (18/12/2026).
try { localStorage.removeItem('tlh:cafe'); } catch { /* bỏ qua */ }

if (root) {
  const bai = root.dataset.bai!;
  const btn = root.querySelector<HTMLElement>('[data-bai-btn]')!;
  const mark = root.querySelector<HTMLElement>('[data-mark]')!;
  const status = root.querySelector<HTMLElement>('[data-bx-status]')!;
  let list = readBai();
  const render = () => {
    const done = list.includes(bai);
    btn.setAttribute('aria-pressed', String(done));
    mark.textContent = done ? '✓' : '○';
  };
  root.hidden = false;
  render();
  btn.addEventListener('click', () => {
    const done = list.includes(bai);
    list = done ? list.filter((x) => x !== bai) : [...list, bai];
    writeBai(list);
    render();
    status.textContent = done ? 'Đã bỏ đánh dấu bài này.' : `Đã đánh dấu. Bạn đã học xong ${list.length} bài.`;
  });
}
