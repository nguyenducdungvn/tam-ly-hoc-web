import { $$ } from './util';

// Tab truy cập được: phím mũi tên, Home, End; Enter/Space hoặc chạm để chọn. Không có JS thì mọi panel hiện đầy đủ.
$$<HTMLElement>(document, '[data-mh-gn]').forEach((root) => {
  const list = root.querySelector<HTMLElement>('[data-tabs]')!;
  const tabs = $$<HTMLButtonElement>(list, '[role=tab]');
  const panels = $$<HTMLElement>(root, '[data-panel]');
  list.hidden = false;
  root.classList.add('js');
  function select(i: number, focus = false) {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
    });
    panels.forEach((p, j) => (p.hidden = i !== j));
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      let to = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (i + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (i - 1 + n) % n;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = n - 1;
      if (to >= 0) {
        e.preventDefault();
        select(to, true);
      }
    });
  });
  select(0);
});
