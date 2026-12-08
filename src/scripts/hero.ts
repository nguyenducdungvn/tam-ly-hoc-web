// Hero trang chủ: đọc tiến độ từ kho dữ liệu hiện có (localStorage, chỉ đọc) và thêm dấu lên trạm.
import { load } from './store';

const TEXT = { done: 'Đã xong', doing: 'Đang học' } as const;

function paint() {
  const d = load();
  document.querySelectorAll<Element>('[data-hp]').forEach((el) => {
    const v = d.progress[el.getAttribute('data-hp')!];
    const st = v === 'done' || v === 'doing' ? TEXT[v] : '';
    if (v === 'done' || v === 'doing') el.setAttribute('data-st', v);
    else el.removeAttribute('data-st');
    const lesson = el.getAttribute('data-lesson') ?? (el.classList.contains('has') ? 'Có bài' : 'Sắp có');
    el.querySelectorAll('[data-st-text]').forEach((t) => (t.textContent = st ? `${lesson} · ${st}` : lesson));
    if (el.tagName.toLowerCase() === 'a' && !el.hasAttribute('data-base') && el.hasAttribute('aria-label')) el.setAttribute('data-base', el.getAttribute('aria-label')!);
    const base = el.getAttribute('data-base');
    if (base) {
      const label = st ? `${base}. ${st}` : base;
      el.setAttribute('aria-label', label);
      const ti = el.querySelector('title');
      if (ti) ti.textContent = label;
    }
  });
}
paint();
addEventListener('pageshow', paint);
addEventListener('storage', paint);

// Dòng giải thích khi di chuột hoặc Tab tới trạm (bản ngang).
const cap = document.querySelector<HTMLElement>('[data-cap]');
if (cap) {
  const fallback = cap.textContent ?? '';
  const show = (e: Event) => {
    const a = (e.target as Element).closest?.('a[data-hp]');
    if (a) cap.textContent = a.getAttribute('aria-label') ?? '';
  };
  const hide = () => (cap.textContent = fallback);
  const box = cap.parentElement!;
  box.addEventListener('mouseover', show);
  box.addEventListener('focusin', show);
  box.addEventListener('mouseleave', hide);
  box.addEventListener('focusout', hide);
}
