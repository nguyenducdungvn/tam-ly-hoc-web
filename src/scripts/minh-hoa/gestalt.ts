import { $, $$ } from './util';

const root = document.querySelector<HTMLElement>('[data-mh-gs]');
if (root) {
  const COLS = Number(root.dataset.cols), ROWS = Number(root.dataset.rows);
  const dots = $$<SVGCircleElement>(root, '.gs-dot');
  const say = $<HTMLElement>(root, '[data-say]');
  const btns = $$<HTMLButtonElement>(root, '[data-mode]');

  // Khoảng cách ngang (dx) và dọc (dy) giữa các chấm theo từng chế độ; hollow(c,r) = chấm rỗng (vòng).
  const modes: Record<string, { dx: number; dy: number; hollow: (c: number, r: number) => boolean; text: string }> = {
    'deu': { dx: 26, dy: 26, hollow: () => false, text: 'Đang xếp đều: khoảng cách các chấm bằng nhau và cùng một kiểu. Thường không có nhóm nào nổi lên.' },
    'gan-cot': { dx: 14, dy: 30, hollow: () => false, text: 'Các chấm cùng cột nằm sát nhau, các cột cách xa hơn. Nhiều người thấy "các cột".' },
    'gan-hang': { dx: 30, dy: 14, hollow: () => false, text: 'Các chấm cùng hàng nằm sát nhau, các hàng cách xa hơn. Nhiều người thấy "các hàng".' },
    'giong-hang': { dx: 26, dy: 26, hollow: (_c, r) => r % 2 === 1, text: 'Khoảng cách đều, nhưng hàng chấm đặc xen kẽ hàng vòng rỗng. Nhiều người thấy "các hàng".' },
    'giong-cot': { dx: 26, dy: 26, hollow: (c) => c % 2 === 1, text: 'Khoảng cách đều, nhưng cột chấm đặc xen kẽ cột vòng rỗng. Nhiều người thấy "các cột".' },
  };
  function apply(k: string) {
    const m = modes[k];
    const x0 = 130 - ((COLS - 1) * m.dx) / 2, y0 = 95 - ((ROWS - 1) * m.dy) / 2;
    dots.forEach((d) => {
      const c = Number(d.dataset.c), r = Number(d.dataset.r);
      d.style.transform = `translate(${x0 + c * m.dx}px,${y0 + r * m.dy}px)`;
      d.classList.toggle('hollow', m.hollow(c, r));
    });
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === k)));
    say.textContent = m.text;
  }
  btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.mode!)));
}
