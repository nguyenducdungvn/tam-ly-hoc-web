import { $, $$ } from './util';

// Nguy cơ tương đối và tuyệt đối (Học phần 5, bài 6). Hai nút "Không dùng" / "Có dùng" (aria-pressed, phím mũi tên)
// đổi thuộc tính data-che; CSS hiện người gặp vấn đề hay người "tránh được". Không có chuyển động.
$$<HTMLElement>(document, '[data-mh-nc]').forEach((root) => {
  const btns = $$<HTMLButtonElement>(root, '[data-nc]');
  const so = $<HTMLElement>(root, '[data-nc-so]');
  const tranh = $<HTMLElement>(root, '[data-nc-tranh]');
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  const dat = (k: string) => {
    root.dataset.che = k;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.nc === k)));
    so.textContent = (k === 'co' ? root.dataset.cauCo : root.dataset.cauKhong) || '';
    tranh.hidden = k !== 'co';
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => dat(b.dataset.nc!));
    b.addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      const to = btns[(i + 1) % btns.length];
      to.focus();
      dat(to.dataset.nc!);
    });
  });
});
