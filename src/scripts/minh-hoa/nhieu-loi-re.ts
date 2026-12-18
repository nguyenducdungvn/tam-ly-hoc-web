import { $, $$, reduced } from './util';

// "Nhiều lối rẽ" (Học phần 4, bài 6). Mỗi lần bấm: mỗi ô có xác suất 1/20 được đánh dấu (lớp "trung").
// Bình thường lật lần lượt từng ô; giảm chuyển động: hiện ngay. Đang lật: không dùng nut.disabled (mất tiêu điểm bàn phím)
// mà dùng cờ busy và aria-disabled.
$$<HTMLElement>(document, '[data-mh-lr]').forEach((root) => {
  const nut = $<HTMLButtonElement>(root, '[data-lr-nut]');
  const o = $$<HTMLLIElement>(root, '[data-lr-o]');
  const noi = $<HTMLElement>(root, '[data-lr-noi]');
  const [lanEl, tongEl, itEl] = ['[data-lr-lan]', '[data-lr-tong]', '[data-lr-it]'].map((s) => $<HTMLElement>(root, s));
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  let lan = 0, tong = 0, it = 0, busy = false;

  function xong(trung: number[]) {
    lan++; tong += trung.length; if (trung.length) it++;
    lanEl.textContent = String(lan); tongEl.textContent = String(tong); itEl.textContent = String(it);
    const ten = trung.map((i) => o[i].querySelector('.lr-ten')?.textContent).join(', ');
    noi.textContent = `Lần thử ${lan}: ${trung.length ? `${trung.length} thước đo có vẻ có ý nghĩa (${ten}), dù dữ liệu chỉ là may rủi.` : 'không thước đo nào có vẻ có ý nghĩa lần này.'}`;
    busy = false;
    nut.removeAttribute('aria-disabled');
  }
  nut.addEventListener('click', () => {
    if (busy) return;
    const trung = o.map((_, i) => i).filter(() => Math.random() < 1 / 20);
    o.forEach((li) => li.classList.remove('trung', 'da-thu'));
    if (reduced()) {
      o.forEach((li, i) => { li.classList.add('da-thu'); li.classList.toggle('trung', trung.includes(i)); });
      xong(trung);
      return;
    }
    busy = true;
    nut.setAttribute('aria-disabled', 'true');
    noi.textContent = 'Đang thử từng thước đo…';
    o.forEach((li, i) => window.setTimeout(() => { li.classList.add('da-thu'); li.classList.toggle('trung', trung.includes(i)); }, 40 + i * 45));
    window.setTimeout(() => xong(trung), 40 + o.length * 45 + 100);
  });
});
