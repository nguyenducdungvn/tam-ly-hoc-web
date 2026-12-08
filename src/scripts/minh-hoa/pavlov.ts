import { $, $$, reduced } from './util';

const root = document.querySelector<HTMLElement>('[data-mh-pv]');
if (root) {
  const meter = $<HTMLElement>(root, '[data-meter]');
  const fill = $<HTMLElement>(root, '[data-fill]');
  const level = $<HTMLElement>(root, '[data-level]');
  const link = $<SVGElement>(root, '[data-link]');
  const bell = $<SVGElement>(root, '[data-bell]');
  const say = $<HTMLElement>(root, '[data-say]');
  const pairsEl = $<HTMLElement>(root, '[data-pairs]');
  const bellsEl = $<HTMLElement>(root, '[data-bells]');
  const drops = $$<SVGElement>(root, '[data-drop]');
  const buttons = $$<HTMLButtonElement>(root, '[data-act]');

  let v = 0; // mức liên kết 0..1 (mô phỏng)
  let pairs = 0;
  let bells = 0;
  let busy = false;
  const rm = reduced();

  const name = (x: number) => (x < 0.08 ? 'chưa có' : x < 0.4 ? 'mới hình thành' : x < 0.7 ? 'đang mạnh dần' : 'khá mạnh');
  const dropsFor = (x: number) => (x < 0.08 ? 0 : Math.max(1, Math.round(x * 5)));
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, rm ? 0 : ms));

  function render() {
    const pct = Math.round(v * 100);
    fill.style.width = pct + '%';
    meter.setAttribute('aria-valuenow', String(pct));
    meter.setAttribute('aria-valuetext', name(v) + ' (mô phỏng)');
    level.textContent = name(v);
    link.style.strokeWidth = String(1 + v * 7);
    link.classList.toggle('weak', v < 0.08);
    pairsEl.textContent = String(pairs);
    bellsEl.textContent = String(bells);
  }
  function showDrops(n: number) {
    drops.forEach((d, i) => d.classList.toggle('on', i < n));
  }
  async function ring() {
    if (rm) return;
    bell.classList.add('swing');
    await wait(600);
    bell.classList.remove('swing');
  }
  async function act(kind: string) {
    if (busy) return;
    busy = true;
    showDrops(0);
    if (kind === 'bell') {
      await ring();
      const n = dropsFor(v);
      showDrops(n);
      bells++;
      say.textContent = n === 0 ? 'Rung chuông: chưa có nước bọt. Tiếng chuông vẫn chưa gắn với thức ăn.' : `Rung chuông (không có thức ăn): có nước bọt ${n < 3 ? 'ít' : n < 5 ? 'vừa' : 'nhiều'}, vì liên kết ${name(v)}. Nhưng chuông vang mà không có thức ăn nên liên kết giảm đi một chút (dập tắt, extinction).`;
      v = v < 0.05 ? 0 : v * 0.7;
    } else if (kind === 'food') {
      showDrops(5);
      say.textContent = 'Cho ăn: nước bọt tiết ra đầy đủ. Đây là phản xạ tự nhiên, không cần học, nên mức liên kết với chuông không đổi.';
    } else if (kind === 'pair') {
      await ring();
      showDrops(5);
      pairs++;
      v = v + 0.3 * (1 - v);
      say.textContent = `Rung chuông rồi cho ăn: nước bọt tiết ra, và chuông được "ghép" với thức ăn thêm một lần. Mức liên kết: ${name(v)}.`;
    }
    render();
    busy = false;
  }
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const k = b.dataset.act!;
      if (k === 'reset') {
        v = 0; pairs = 0; bells = 0;
        showDrops(0);
        render();
        say.textContent = 'Đã làm lại từ đầu: tiếng chuông chưa gây phản ứng gì.';
      } else void act(k);
    }),
  );
  render();
}
