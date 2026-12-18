import { $$ } from './util';

// Minh họa "bấm để chọn" dùng chung (Học phần 2: sinh-thai, dong-doi, linh-hoat-ket-tinh).
// Cấu trúc: gốc [data-mh-chon]; nút [data-chon="<khóa>"] (aria-pressed); khung chữ [data-o="<khóa>"];
// hình SVG [data-hl="<khóa>"] (thêm lớp "on" khi được chọn, bấm/chạm vào hình cũng chọn được).
// Không có JS: mọi khung chữ hiện đầy đủ, nút ẩn. Có JS: chỉ hiện khung chữ đang chọn.
// Phím: Tab tới nút, Enter/Space để chọn; mũi tên trái/phải (lên/xuống) chuyển nút kế tiếp.
// Tùy chọn: nút [data-chon-tiep] chọn mục kế tiếp theo thứ tự các nút (quay vòng), dùng cho sơ đồ đi từng bước.
$$<HTMLElement>(document, '[data-mh-chon]').forEach((root) => {
  const btns = $$<HTMLButtonElement>(root, '[data-chon]');
  const panels = $$<HTMLElement>(root, '[data-o]');
  const hls = $$<SVGElement>(root, '[data-hl]');
  const say = root.querySelector<HTMLElement>('[data-mh-say]');
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));

  function chon(k: string, doc = false) {
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.chon === k)));
    panels.forEach((p) => (p.hidden = p.dataset.o !== k));
    hls.forEach((h) => h.classList.toggle('on', h.dataset.hl === k));
    if (doc && say) {
      const p = panels.find((x) => x.dataset.o === k);
      say.textContent = p ? (p.textContent || '').replace(/\s+/g, ' ').trim() : '';
    }
  }
  btns.forEach((b, i) => {
    b.addEventListener('click', () => chon(b.dataset.chon!));
    b.addEventListener('keydown', (e) => {
      const n = btns.length;
      let to = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (i + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (i - 1 + n) % n;
      if (to < 0) return;
      e.preventDefault();
      btns[to].focus();
      chon(btns[to].dataset.chon!);
    });
  });
  hls.forEach((h) => h.addEventListener('click', () => chon(h.dataset.hl!, true)));
  root.querySelector<HTMLButtonElement>('[data-chon-tiep]')?.addEventListener('click', () => {
    const i = btns.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
    chon(btns[(i + 1) % btns.length].dataset.chon!, true);
  });
  chon(root.dataset.macDinh || btns[0]?.dataset.chon || '');
});
