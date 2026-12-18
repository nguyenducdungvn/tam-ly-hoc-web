import { $, $$ } from './util';
import { thiHaiLan, toaDoThi, Y_DIEM, soTK } from '../../lib/thong-ke-mo-phong';

// Hồi quy về trung bình (Học phần 5, bài 3). "Thi lại với nhóm mới": hạt giống + 1, tạo 40 người mới. Nút mức may rủi
// (aria-pressed, phím mũi tên): vẽ lại cùng 40 người (cùng hạt) với phần may rủi khác. Mỗi lần vẽ: cập nhật chấm, đường nối,
// vạch trung bình và đếm cộng dồn số lượt nhóm cao nhất lần 1 bị tụt ở lần 2. Không có chuyển động; tiêu điểm giữ trên nút.
$$<HTMLElement>(document, '[data-mh-vtb]').forEach((root) => {
  const nut = $<HTMLButtonElement>(root, '[data-vtb-nut]');
  const sdBtns = $$<HTMLButtonElement>(root, '[data-vtb-sd]');
  const so = $<HTMLElement>(root, '[data-vtb-so]');
  const dem = $<HTMLElement>(root, '[data-vtb-dem]');
  const svg = $<SVGSVGElement>(root, 'svg');
  const cham = [0, 1].map((c) => $$<SVGCircleElement>(svg, `[data-c="${c}"]`));
  const noi = $$<SVGLineElement>(svg, '[data-noi]');
  const vach = (k: string) => $<SVGLineElement>(svg, `[data-v="${k}"]`);
  const soNguoi = Number(root.dataset.soNguoi), soChon = Number(root.dataset.soChon);
  let hat = Number(root.dataset.hat), sd = Number(root.dataset.sd);
  // Lượt đầu (vẽ sẵn lúc build) cũng được đếm.
  const kq0 = thiHaiLan(hat, soNguoi, soChon, sd);
  let luot = 1, tut = kq0.tb2Nhom < kq0.tb1Nhom ? 1 : 0;
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));

  function ve() {
    const kq = thiHaiLan(hat, soNguoi, soChon, sd);
    const td = toaDoThi(kq);
    [td.c1, td.c2].forEach((cot, c) => cot.forEach((p, i) => {
      const el = cham[c][i];
      el.setAttribute('cx', p.x.toFixed(1));
      el.setAttribute('cy', p.y.toFixed(1));
      el.setAttribute('r', p.nhom ? '6' : '4.5');
      el.classList.toggle('nhom', p.nhom);
    }));
    kq.nhom.forEach((i, k) => {
      const l = noi[k];
      l.setAttribute('x1', td.c1[i].x.toFixed(1)); l.setAttribute('y1', td.c1[i].y.toFixed(1));
      l.setAttribute('x2', td.c2[i].x.toFixed(1)); l.setAttribute('y2', td.c2[i].y.toFixed(1));
    });
    ([['ca1', kq.tb1Ca], ['ca2', kq.tb2Ca], ['nhom1', kq.tb1Nhom], ['nhom2', kq.tb2Nhom]] as [string, number][]).forEach(([k, v]) => {
      const y = Y_DIEM(v).toFixed(1);
      vach(k).setAttribute('y1', y);
      vach(k).setAttribute('y2', y);
    });
    luot++;
    if (kq.tb2Nhom < kq.tb1Nhom) tut++;
    const muc = sdBtns.find((b) => Number(b.dataset.vtbSd) === sd)?.textContent || '';
    so.textContent = `Lượt ${luot} (${muc.toLowerCase()}). ${soChon} người điểm cao nhất lần 1: trung bình lần 1 là ${soTK(kq.tb1Nhom)}, lần 2 là ${soTK(kq.tb2Nhom)}. Cả ${soNguoi} người: lần 1 là ${soTK(kq.tb1Ca)}, lần 2 là ${soTK(kq.tb2Ca)}.`;
    dem.hidden = false;
    dem.textContent = `Đã xem ${luot} lượt; ở ${tut} trong ${luot} lượt, ${soChon} người cao nhất lần 1 có trung bình lần 2 thấp hơn lần 1.`;
  }
  const datSd = (v: number) => {
    sd = v;
    sdBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.vtbSd) === v)));
    ve();
  };
  sdBtns.forEach((b, i) => {
    b.addEventListener('click', () => datSd(Number(b.dataset.vtbSd)));
    b.addEventListener('keydown', (e) => {
      const n = sdBtns.length;
      const to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : -1;
      if (to < 0) return;
      e.preventDefault();
      sdBtns[to].focus();
      datSd(Number(sdBtns[to].dataset.vtbSd));
    });
  });
  nut.addEventListener('click', () => {
    hat++;
    ve();
  });
});
