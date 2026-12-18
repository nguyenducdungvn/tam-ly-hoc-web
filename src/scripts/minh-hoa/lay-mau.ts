import { $, $$, reduced } from './util';
import { layMau, X_KTC, soTK } from '../../lib/thong-ke-mo-phong';

// Lấy mẫu và khoảng tin cậy (Học phần 5, bài 4). Lượt đầu (hạt cố định, n = 10) đã vẽ lúc build và được tính vào bảng đếm.
// Mỗi lần bấm: hạt giống + 1, 20 mẫu cỡ n đang chọn, cập nhật 20 hàng và bảng đếm cộng dồn theo từng cỡ mẫu.
// Hiện lần lượt từng hàng (tắt khi giảm chuyển động). Đang hiện: cờ busy + aria-disabled, không dùng disabled (giữ tiêu điểm).
$$<HTMLElement>(document, '[data-mh-lm]').forEach((root) => {
  const nut = $<HTMLButtonElement>(root, '[data-lm-nut]');
  const nBtns = $$<HTMLButtonElement>(root, '[data-lm-n]');
  const so = $<HTMLElement>(root, '[data-lm-so]');
  const hang = $$<SVGGElement>(root, '[data-k]');
  const soMau = Number(root.dataset.soMau);
  let hat = Number(root.dataset.hat);
  let n = 10, luot = 1, busy = false;
  const dem: Record<number, [number, number]> = { 10: [layMau(hat, 10, soMau).filter((k) => k.chua).length, soMau], 100: [0, 0] };
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));

  const datN = (v: number) => {
    n = v;
    nBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.lmN) === v)));
  };
  nBtns.forEach((b, i) => {
    b.addEventListener('click', () => datN(Number(b.dataset.lmN)));
    b.addEventListener('keydown', (e) => {
      const to = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key) ? (i + 1) % nBtns.length : -1;
      if (to < 0) return;
      e.preventDefault();
      nBtns[to].focus();
      datN(Number(nBtns[to].dataset.lmN));
    });
  });

  nut.addEventListener('click', () => {
    if (busy) return;
    const ds = layMau(++hat, n, soMau);
    const chua = ds.filter((k) => k.chua).length;
    luot++;
    dem[n][0] += chua;
    dem[n][1] += soMau;
    const ve = (i: number) => {
      const g = hang[i], k = ds[i];
      const doan = g.querySelector('line')!, cham = g.querySelector('circle')!;
      doan.setAttribute('x1', X_KTC(k.duoi).toFixed(1));
      doan.setAttribute('x2', X_KTC(k.tren).toFixed(1));
      cham.setAttribute('cx', X_KTC(k.tb).toFixed(1));
      g.classList.toggle('truot', !k.chua);
      g.classList.remove('an');
    };
    const xong = () => {
      so.textContent = `Lượt ${luot} (n = ${n}): ${chua} trên ${soMau} khoảng chứa trung bình thật.`;
      [10, 100].forEach((m) => {
        const [c, tg] = dem[m];
        $<HTMLElement>(root, `[data-lm-dem="${m}"]`).textContent = tg ? `${c}/${tg} (${soTK((100 * c) / tg)}%)` : 'chưa lấy';
      });
      busy = false;
      nut.removeAttribute('aria-disabled');
    };
    if (reduced()) {
      ds.forEach((_, i) => ve(i));
      xong();
      return;
    }
    busy = true;
    nut.setAttribute('aria-disabled', 'true');
    so.textContent = 'Đang lấy mẫu…';
    hang.forEach((g) => g.classList.add('an'));
    ds.forEach((_, i) => window.setTimeout(() => ve(i), 60 + i * 40));
    window.setTimeout(xong, 60 + soMau * 40 + 60);
  });
});
