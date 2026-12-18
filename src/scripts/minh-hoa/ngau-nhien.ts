import { $, $$ } from './util';

// Phân nhóm ngẫu nhiên (Học phần 4, bài 4). 20 em [data-ng], em có đặc điểm ẩn mang lớp "co".
// "Tự chọn": em có đặc điểm muốn vào nhóm chạy bộ với khả năng 0,8, em không có: 0,2; nhóm nào quá 10 người thì
// chuyển bớt ngẫu nhiên sang nhóm kia. "Bốc thăm": xáo ngẫu nhiên rồi chia đôi. Trượt chỗ bằng CSS transition
// (minh-hoa.css tắt transition khi prefers-reduced-motion). Không khóa nút: bấm liên tục vẫn được, tiêu điểm giữ nguyên.
const xao = <T,>(a: T[]): T[] => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
$$<HTMLElement>(document, '[data-mh-nn]').forEach((root) => {
  const ng = $$<SVGGElement>(root, '[data-ng]');
  const cheBtns = $$<HTMLButtonElement>(root, '[data-nn-che]');
  const lai = $<HTMLButtonElement>(root, '[data-nn-lai]');
  const dem = $<HTMLElement>(root, '[data-nn-dem]');
  const dd = root.dataset.dacDiem || '';
  const ls = $<HTMLElement>(root, '[data-nn-ls]');
  const panels = $$<HTMLElement>(root, '[data-nn-o]');
  const ten = [root.querySelectorAll('.nn-t')[0]?.textContent || '', root.querySelectorAll('.nn-t')[1]?.textContent || ''].map((s) => s.toLowerCase());
  const co = ng.map((g) => g.classList.contains('co'));
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  let che = 'tu-chon';
  const lichSu: [number, number][] = [];

  const chia = (): number[][] => {
    const all = ng.map((_, i) => i);
    if (che === 'boc-tham') {
      const x = xao(all);
      return [x.slice(0, 10), x.slice(10)];
    }
    const a = all.filter((i) => Math.random() < (co[i] ? 0.8 : 0.2));
    const b = all.filter((i) => !a.includes(i));
    xao(a); xao(b);
    while (a.length > 10) b.push(a.pop()!);
    while (a.length < 10) a.push(b.pop()!);
    return [a, b];
  };
  function lam() {
    const nhom = chia();
    nhom.forEach((ds, n) => ds.sort((p, q) => p - q).forEach((i, k) => {
      ng[i].style.transform = `translate(${n * 200 + 28 + (k % 5) * 36}px, ${98 + Math.floor(k / 5) * 88}px)`;
    }));
    const c = nhom.map((ds) => ds.filter((i) => co[i]).length) as [number, number];
    const nhan = che === 'boc-tham' ? 'Bốc thăm' : 'Tự chọn';
    dem.textContent = `${nhan}. Em ${dd}: ${ten[0]} ${c[0]} em, ${ten[1]} ${c[1]} em.`;
    if (che === 'boc-tham') {
      lichSu.push(c);
      const n = lichSu.length;
      const can = lichSu.filter(([x, y]) => Math.abs(x - y) <= 2).length;
      ls.hidden = false;
      ls.textContent = `Đã bốc ${n} lần; ${can} lần hai nhóm chỉ chênh nhau 0 đến 2 em ${dd}. Các lần gần nhất: ${lichSu.slice(-8).map(([x, y]) => `${x}–${y}`).join(', ')}.`;
    }
  }
  function datChe(k: string) {
    che = k;
    cheBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.nnChe === k)));
    panels.forEach((p) => (p.hidden = p.dataset.nnO !== k));
    lai.textContent = (k === 'boc-tham' ? lai.dataset.boc : lai.dataset.chon) || '';
    ls.hidden = k !== 'boc-tham' || lichSu.length === 0;
    lam();
  }
  cheBtns.forEach((b, i) => {
    b.addEventListener('click', () => datChe(b.dataset.nnChe!));
    // Phím mũi tên chuyển giữa hai chế độ như ở đồ thị chấm (tuong-quan).
    b.addEventListener('keydown', (e) => {
      const n = cheBtns.length;
      const to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : -1;
      if (to < 0) return;
      e.preventDefault();
      cheBtns[to].focus();
      datChe(cheBtns[to].dataset.nnChe!);
    });
  });
  lai.addEventListener('click', lam);
  panels.forEach((p) => (p.hidden = p.dataset.nnO !== che));
});
