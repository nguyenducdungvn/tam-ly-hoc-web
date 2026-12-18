import { $, $$ } from './util';

// Hiệu ứng Barnum (Học phần 6, bài 3). Có JS: ẩn đoạn mô tả cho đến khi bấm nút; sau đó hiện thang tự chấm 1–5.
// Khi mở "Xem điều bất ngờ", nhắc lại điểm vừa chấm (nếu có). Điểm chỉ nằm trên trang: KHÔNG localStorage, KHÔNG gửi đi.
$$<HTMLElement>(document, '[data-mh-bn]').forEach((root) => {
  const nut = $<HTMLButtonElement>(root, '[data-bn-nut]');
  const moTa = $<HTMLElement>(root, '[data-bn-mo-ta]');
  const cham = $<HTMLElement>(root, '[data-bn-cham]');
  const tl = $<HTMLDetailsElement>(root, '[data-bn-tl]');
  const ban = $<HTMLElement>(root, '[data-bn-ban]');
  const radios = $$<HTMLInputElement>(root, 'input[type="radio"]');
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  radios.forEach((r) => (r.checked = false));
  moTa.hidden = true;
  tl.hidden = true;
  nut.addEventListener('click', () => {
    const mo = moTa.hidden;
    moTa.hidden = !mo;
    cham.hidden = !mo;
    tl.hidden = !mo;
    nut.setAttribute('aria-expanded', String(mo));
  });
  const ghi = () => {
    const r = radios.find((x) => x.checked);
    ban.hidden = !r;
    if (r) ban.textContent = `Bạn vừa chấm ${r.value} trên 5 (${r.parentElement!.querySelector('.bn-ten')!.textContent}).`;
  };
  radios.forEach((r) => r.addEventListener('change', ghi));
  tl.addEventListener('toggle', ghi);
});
