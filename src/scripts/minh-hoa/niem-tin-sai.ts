import { $, $$ } from './util';

// Bài tập niềm tin sai (NiemTinSai.astro): xem từng khung, đoán, rồi mới hiện lời giải.
// Không có JS: bốn khung và lời giải hiện đầy đủ.
$$<HTMLElement>(document, '[data-mh-nt]').forEach((root) => {
  const ks = $$<HTMLElement>(root, '[data-nt-k]');
  const nut = $<HTMLElement>(root, '[data-nt-nut]');
  const truoc = $<HTMLButtonElement>(root, '[data-nt="truoc"]');
  const tiep = $<HTMLButtonElement>(root, '[data-nt="tiep"]');
  const hoi = $<HTMLElement>(root, '[data-nt-hoi]');
  const chon = $<HTMLElement>(root, '[data-nt-chon]');
  const daps = $$<HTMLButtonElement>(root, '[data-nt-dap]');
  const phanHoi = $<HTMLElement>(root, '[data-nt-phan-hoi]');
  const giai = $<HTMLElement>(root, '[data-nt-giai]');
  const laiHang = $<HTMLElement>(root, '[data-nt-lai-hang]');
  const buoc = $<HTMLElement>(root, '[data-nt-buoc]');
  root.classList.add('js');
  nut.hidden = false;
  chon.hidden = false;
  laiHang.hidden = false;
  buoc.hidden = false;
  const docEl = $<HTMLElement>(root, '[data-nt-doc]');
  let i = 0;

  function ve(doc: boolean) {
    ks.forEach((k, j) => {
      k.hidden = j !== i;
      k.classList.toggle('dang', j === i);
    });
    truoc.disabled = i === 0;
    tiep.hidden = i === ks.length - 1;
    hoi.hidden = i !== ks.length - 1;
    buoc.textContent = `Khung ${i + 1}/${ks.length}`;
    // Trình đọc màn hình: đọc số khung và lời kể của khung mới.
    if (doc) docEl.textContent = `Khung ${i + 1}/${ks.length}. ${ks[i].querySelector('.nt-cap')?.textContent?.replace(/^Khung \d+\.\s*/, '') ?? ''}`;
  }
  function batDau() {
    i = 0;
    giai.hidden = true;
    phanHoi.textContent = '';
    daps.forEach((d) => d.setAttribute('aria-pressed', 'false'));
    ve(false);
  }
  truoc.addEventListener('click', () => { if (i > 0) { i--; ve(true); } });
  tiep.addEventListener('click', () => {
    if (i < ks.length - 1) { i++; ve(true); }
    if (i === ks.length - 1) daps[0].focus();
  });
  daps.forEach((d) =>
    d.addEventListener('click', () => {
      daps.forEach((x) => x.setAttribute('aria-pressed', String(x === d)));
      phanHoi.textContent =
        d.dataset.ntDap === 'gio'
          ? 'Đúng: Su vẫn tin hòn bi ở trong giỏ.'
          : 'Bi đúng là đang ở trong hộp, nhưng đó là điều bạn biết. Su không thấy Bo chuyển bi, nên Su vẫn tin bi ở trong giỏ.';
      giai.hidden = false;
    }),
  );
  root.querySelector<HTMLButtonElement>('[data-nt="lai"]')!.addEventListener('click', () => {
    batDau();
    tiep.focus();
  });
  batDau();
});
