import { $, $$ } from './util';

interface V { key: string; ten: string; text: string }
const root = document.querySelector<HTMLElement>('[data-mh-bps]');
if (root) {
  const vung: V[] = JSON.parse(root.dataset.vungData || '[]');
  const circles: Record<string, [number, number, number]> = JSON.parse(root.dataset.circles || '{}');
  const svg = $<SVGSVGElement>(root, '[data-svg]');
  const detail = $<HTMLElement>(root, '[data-detail]');
  const btns = $$<HTMLButtonElement>(root, '[data-vung]');
  const hls = $$<SVGElement>(root, '[data-hl]');

  function select(key: string) {
    const v = vung.find((x) => x.key === key);
    if (!v) return;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vung === key)));
    hls.forEach((h) => h.classList.toggle('on', h.dataset.hl === key));
    detail.textContent = '';
    const p = document.createElement('p');
    const s = document.createElement('strong');
    s.textContent = v.ten + '. ';
    p.append(s, v.text);
    detail.append(p);
  }
  btns.forEach((b) => b.addEventListener('click', () => select(b.dataset.vung!)));
  // Chạm trực tiếp vào hình: tìm xem điểm chạm nằm trong những vòng nào.
  svg.addEventListener('click', (e) => {
    const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 320, y = ((e.clientY - r.top) / r.height) * 250;
    const inside = Object.entries(circles).filter(([, [cx, cy, rad]]) => (x - cx) ** 2 + (y - cy) ** 2 <= rad * rad).map(([k]) => k);
    const set = new Set(inside);
    const map: [string, string[]][] = [
      ['ca-ba', ['sinh', 'tam', 'xa']], ['sinh-tam', ['sinh', 'tam']], ['sinh-xa', ['sinh', 'xa']], ['tam-xa', ['tam', 'xa']],
      ['sinh', ['sinh']], ['tam', ['tam']], ['xa', ['xa']],
    ];
    const hit = map.find(([, ks]) => ks.length === set.size && ks.every((k) => set.has(k)));
    if (hit) select(hit[0]);
  });
  select('ca-ba');
}
