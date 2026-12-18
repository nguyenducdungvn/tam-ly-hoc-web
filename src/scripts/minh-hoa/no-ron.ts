import { $, $$, reduced } from './util';

// Nơ-ron (Học phần 3, bài 1): nút "Xem tín hiệu đi".
// Bình thường: chấm sáng chạy từ đuôi gai qua thân, nhảy qua các khe giữa bao myelin, tới cúc tận cùng; chất dẫn truyền đi qua khe xi-náp.
// Mỗi bước tô sáng phần tương ứng và dòng chữ trong danh sách các bước, đọc lên qua vùng role=status.
// Giảm chuyển động: không chạy; hiện bản tĩnh với số thứ tự bước trên hình và tô cả danh sách.
$$<HTMLElement>(document, '[data-mh-nr]').forEach((root) => {
  const nut = $<HTMLButtonElement>(root, '[data-nr-chay]');
  const xung = $<SVGCircleElement>(root, '.nr-xung');
  const noi = $<HTMLElement>(root, '[data-nr-noi]');
  const items = $$<HTMLLIElement>(root, '[data-buoc]');
  const hls = $$<SVGElement>(root, '[data-hl]');
  const duong: [number, number][] = JSON.parse(xung.dataset.duong || '[]');
  // Bước 1–4 của danh sách ứng với vị trí nào trên đường đi (chỉ số trong `duong`); bước 5 là lúc qua khe xi-náp.
  const moc = [0, 1, 2, duong.length - 1];
  let timers: number[] = [];
  // Đang chạy: không dùng nut.disabled (nút bị vô hiệu sẽ mất tiêu điểm bàn phím); dùng cờ busy và aria-disabled.
  let busy = false;

  const dat = (i: number) => (xung.style.transform = `translate(${duong[i][0]}px, ${duong[i][1]}px)`);
  function toBuoc(b: number) {
    items.forEach((li, k) => li.classList.toggle('dang', k === b));
    const key = items[b]?.dataset.buoc;
    hls.forEach((h) => h.classList.toggle('chay', h.dataset.hl === key));
    noi.textContent = `Bước ${b + 1}: ${items[b]?.textContent ?? ''}`;
  }
  function xong() {
    root.classList.remove('dang-chay');
    hls.forEach((h) => h.classList.remove('chay'));
    busy = false;
    nut.removeAttribute('aria-disabled');
    nut.textContent = 'Xem lại tín hiệu đi';
  }

  nut.addEventListener('click', () => {
    if (busy) return;
    timers.forEach(clearTimeout);
    timers = [];
    if (reduced()) {
      root.classList.add('tinh');
      items.forEach((li) => li.classList.add('dang'));
      noi.textContent = 'Bản tĩnh: các số 1 đến 5 trên hình ứng với 5 bước trong danh sách bên dưới.';
      return;
    }
    root.classList.remove('tinh');
    root.classList.add('dang-chay');
    busy = true;
    nut.setAttribute('aria-disabled', 'true');
    xung.classList.remove('hien');
    dat(0);
    let t = 50;
    const buoc = (i: number) => {
      const b = moc.indexOf(i);
      timers.push(window.setTimeout(() => { xung.classList.add('hien'); dat(i); if (b >= 0) toBuoc(b); }, t));
    };
    for (let i = 0; i < duong.length; i++) { buoc(i); t += i === 0 ? 700 : moc.includes(i) ? 900 : 450; }
    // Bước 5: chất dẫn truyền qua khe xi-náp.
    timers.push(window.setTimeout(() => { xung.classList.remove('hien'); root.classList.add('qua-khe'); toBuoc(4); }, t));
    timers.push(window.setTimeout(() => { root.classList.remove('qua-khe'); xong(); }, t + 1800));
  });
});
