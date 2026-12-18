import { $, $$ } from './util';

// Trung bình và trung vị (Học phần 5, bài 2). Mọi con số đã tính lúc build (data-*); ở đây chỉ chuyển giữa hai trạng thái
// "9 người" và "thêm người rất giàu": hiện/ẩn chấm, dời hai vạch (CSS transition, tắt khi giảm chuyển động), đổi câu số và chữ nút.
$$<HTMLElement>(document, '[data-mh-tbtv]').forEach((root) => {
  const d = root.dataset;
  const nut = $<HTMLButtonElement>(root, '[data-tbtv-nut]');
  const so = $<HTMLElement>(root, '[data-tbtv-so]');
  const tb = $<SVGGElement>(root, '.tbtv-tb');
  const tv = $<SVGGElement>(root, '.tbtv-tv');
  const nhan = $<SVGTextElement>(root, '[data-nhan-tb]');
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  let giau = false;
  nut.addEventListener('click', () => {
    giau = !giau;
    const k = giau ? '1' : '0';
    const xtb = Number(d['tb' + k]);
    root.classList.toggle('co-giau', giau);
    tb.style.transform = `translateX(${xtb}px)`;
    tv.style.transform = `translateX(${d['tv' + k]}px)`;
    // Nhãn "Trung bình" sang trái vạch khi vạch ở nửa phải, để không tràn khung.
    nhan.setAttribute('x', xtb > 200 ? '-5' : '5');
    nhan.setAttribute('text-anchor', xtb > 200 ? 'end' : 'start');
    so.textContent = d['cau' + k] || '';
    nut.textContent = (giau ? d.bo : d.them) || '';
  });
});
