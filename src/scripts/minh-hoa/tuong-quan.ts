import { $, $$ } from './util';

// Đồ thị chấm (Học phần 4, bài 3). Không có JS: chỉ hiện bộ chấm mặc định và mọi khung chữ. Có JS: nút chọn mức tương quan
// (aria-pressed) và nút bật/tắt "biến thứ ba"; chỉ hiện bộ chấm và khung chữ đang chọn. Không có chuyển động.
$$<HTMLElement>(document, '[data-mh-tq]').forEach((root) => {
  const btns = $$<HTMLButtonElement>(root, '[data-tq]');
  const ba = $<HTMLButtonElement>(root, '[data-tq-ba]');
  const bos = $$<SVGGElement>(root, '[data-bo]');
  const panels = $$<HTMLElement>(root, '[data-o]');
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  let muc = root.dataset.macDinh || 'manh';

  function ve(k: string) {
    bos.forEach((g) => g.classList.toggle('an', g.dataset.bo !== k));
    panels.forEach((p) => (p.hidden = p.dataset.o !== k));
    const bat = k === 'bien-thu-ba';
    btns.forEach((b) => b.setAttribute('aria-pressed', String(!bat && b.dataset.tq === k)));
    ba.setAttribute('aria-pressed', String(bat));
    ba.textContent = (bat ? ba.dataset.tat : ba.dataset.bat) || '';
  }
  btns.forEach((b, i) => {
    b.addEventListener('click', () => ve((muc = b.dataset.tq!)));
    b.addEventListener('keydown', (e) => {
      const n = btns.length;
      const to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : -1;
      if (to < 0) return;
      e.preventDefault();
      btns[to].focus();
      ve((muc = btns[to].dataset.tq!));
    });
  });
  ba.addEventListener('click', () => ve(ba.getAttribute('aria-pressed') === 'true' ? muc : 'bien-thu-ba'));
  ve(muc);
});
