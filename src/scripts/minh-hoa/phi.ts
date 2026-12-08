import { $, reduced } from './util';

// Khoảng nghỉ (ms) tương ứng từng nấc thanh trượt. Chỉ để chạy mô phỏng, không phải ngưỡng khoa học.
const GAPS = [0, 40, 80, 120, 200, 300, 450, 650, 900];
const ON = 250;
const MAX_RUN_MS = 45000;

const root = document.querySelector<HTMLElement>('[data-mh-phi]');
if (root) {
  const labels: string[] = JSON.parse(root.dataset.labels || '[]');
  const a = $<SVGElement>(root, '[data-dot="a"]');
  const b = $<SVGElement>(root, '[data-dot="b"]');
  const state = $<HTMLElement>(root, '[data-state]');
  const range = $<HTMLInputElement>(root, 'input[type=range]');
  const out = $<HTMLElement>(root, '[data-out]');
  const runBtn = $<HTMLButtonElement>(root, '[data-run]');
  const onceBtn = $<HTMLButtonElement>(root, '[data-once]');
  const stepBtn = $<HTMLButtonElement>(root, '[data-step]');
  const say = $<HTMLElement>(root, '[data-say]');
  const rm = reduced();
  if (rm) {
    runBtn.hidden = true;
    $<HTMLElement>(root, '[data-rm]').hidden = false;
  }

  let timer = 0;
  let running = false;
  let startedAt = 0;
  let stepSide: 'a' | 'b' = 'a';
  const gap = () => GAPS[Number(range.value)] ?? 120;

  function light(which: 'a' | 'b' | null) {
    a.classList.toggle('on', which === 'a');
    b.classList.toggle('on', which === 'b');
    state.textContent = which === 'a' ? 'Đang sáng: chấm bên trái.' : which === 'b' ? 'Đang sáng: chấm bên phải.' : 'Không chấm nào sáng.';
  }
  function stop(msg = '') {
    clearTimeout(timer);
    running = false;
    runBtn.setAttribute('aria-pressed', 'false');
    runBtn.textContent = 'Chạy liên tục';
    light(null);
    if (msg) say.textContent = msg;
  }
  function loop(side: 'a' | 'b') {
    if (!running) return;
    if (performance.now() - startedAt > MAX_RUN_MS) return stop('Đã tự dừng sau một lúc để đỡ mỏi mắt. Bấm "Chạy liên tục" nếu muốn xem tiếp.');
    light(side);
    timer = window.setTimeout(() => {
      light(null);
      timer = window.setTimeout(() => loop(side === 'a' ? 'b' : 'a'), gap());
    }, ON);
  }
  function start() {
    if (rm) return;
    running = true;
    startedAt = performance.now();
    runBtn.setAttribute('aria-pressed', 'true');
    runBtn.textContent = 'Dừng';
    say.textContent = 'Đang chạy. Kéo thanh trượt để đổi khoảng nghỉ.';
    loop('a');
  }
  runBtn.addEventListener('click', () => (running ? stop('Đã dừng.') : start()));
  onceBtn.addEventListener('click', () => {
    stop();
    light('a');
    timer = window.setTimeout(() => {
      light(null);
      timer = window.setTimeout(() => {
        light('b');
        timer = window.setTimeout(() => light(null), ON);
      }, gap());
    }, ON);
  });
  stepBtn.addEventListener('click', () => {
    stop();
    light(stepSide);
    stepSide = stepSide === 'a' ? 'b' : 'a';
  });
  range.addEventListener('input', () => {
    const t = labels[Number(range.value)] ?? '';
    out.textContent = t;
    range.setAttribute('aria-valuetext', t);
  });
  document.addEventListener('visibilitychange', () => document.hidden && running && stop());
}
