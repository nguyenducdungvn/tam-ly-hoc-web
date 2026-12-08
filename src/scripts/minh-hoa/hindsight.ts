export {};
interface Item { id: string; cauHoi: string; bo: string; ketQua: string }
interface Row { bo: string; guess: number; recall: number; easy: number }

const root = document.querySelector<HTMLElement>('[data-mh-br]');
if (root) {
  const items: Item[] = JSON.parse(root.dataset.items || '[]');
  const game = root.querySelector<HTMLElement>('[data-game]')!;
  const EASY = ['Rất bất ngờ', 'Hơi bất ngờ', 'Trung bình', 'Khá dễ đoán', 'Rất dễ đoán'];
  const rows: Row[] = [];
  let idx = 0;
  let uid = 0;
  let first = true;

  function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...kids: (string | Node)[]): HTMLElementTagNameMap[K] {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    e.append(...kids);
    return e;
  }
  function slider(id: string, label: string, min: number, max: number, step: number, val: number, fmt: (n: number) => string) {
    const out = h('output', { for: id }, fmt(val));
    const input = h('input', { id, type: 'range', min: String(min), max: String(max), step: String(step), value: String(val), 'aria-valuetext': fmt(val) });
    input.addEventListener('input', () => {
      const t = fmt(Number(input.value));
      out.textContent = t;
      input.setAttribute('aria-valuetext', t);
    });
    const wrap = h('div', { class: 'field' }, h('label', { for: id }, label + ' ', out), input);
    return { wrap, input };
  }
  function show(...nodes: Node[]) {
    game.replaceChildren(...nodes);
    if (!first) game.querySelector<HTMLElement>('[data-focus]')?.focus();
    first = false;
  }
  const head = (t: string) => h('p', { class: 'br-step', tabindex: '-1', 'data-focus': '' }, t);
  const pct = (n: number) => `${n}%`;

  function stepGuess() {
    const it = items[idx];
    const id = `br-g-${uid++}`;
    const s = slider(id, 'Khả năng bạn đoán', 0, 100, 5, 50, pct);
    const btn = h('button', { type: 'button', class: 'btn' }, 'Chốt dự đoán');
    btn.addEventListener('click', () => stepKnow(Number(s.input.value)));
    show(head(`Tình huống ${idx + 1} trên ${items.length}. Bước 1: đoán trước`), h('p', {}, it.cauHoi), s.wrap, h('div', { class: 'btn-row' }, btn));
  }
  function stepKnow(guess: number) {
    const it = items[idx];
    const a = slider(`br-r-${uid++}`, `Bây giờ hãy nhớ lại: lúc đầu bạn đoán khoảng bao nhiêu về việc "${it.bo}"?`, 0, 100, 5, 50, pct);
    const b = slider(`br-e-${uid++}`, 'Kết quả này, với bạn lúc này, dễ đoán đến mức nào?', 1, 5, 1, 3, (n) => `${n} trên 5: ${EASY[n - 1]}`);
    const btn = h('button', { type: 'button', class: 'btn' }, 'Xem so sánh');
    btn.addEventListener('click', () => {
      rows.push({ bo: it.bo, guess, recall: Number(a.input.value), easy: Number(b.input.value) });
      stepCompare();
    });
    show(
      head('Bước 2: bạn được cho biết kết quả'),
      h('p', { class: 'br-result' }, h('strong', {}, 'Kết quả: '), it.ketQua),
      a.wrap, b.wrap,
      h('div', { class: 'btn-row' }, btn),
    );
  }
  function diffText(r: Row): string {
    const d = r.recall - r.guess;
    if (d > 0) return `Bạn nhớ là đã đoán cao hơn lúc đầu ${d} điểm phần trăm, tức lệch về phía kết quả đã biết.`;
    if (d < 0) return `Bạn nhớ là đã đoán thấp hơn lúc đầu ${-d} điểm phần trăm, tức lệch ngược với kết quả đã biết.`;
    return 'Bạn nhớ đúng dự đoán lúc đầu.';
  }
  function stepCompare() {
    const r = rows[rows.length - 1];
    const last = idx === items.length - 1;
    const btn = h('button', { type: 'button', class: 'btn' }, last ? 'Xem tổng kết' : 'Tình huống tiếp theo');
    btn.addEventListener('click', () => {
      idx++;
      last ? stepSummary() : stepGuess();
    });
    show(
      head('Bước 3: so sánh "trước" và "sau khi biết"'),
      h('ul', { class: 'br-cmp' },
        h('li', {}, `Lúc đầu bạn đoán: ${r.guess}%.`),
        h('li', {}, `Sau khi biết kết quả, bạn nhớ là đã đoán: ${r.recall}%.`),
        h('li', {}, `Mức "dễ đoán" bạn cảm thấy lúc này: ${r.easy} trên 5.`)),
      h('p', {}, diffText(r)),
      h('div', { class: 'btn-row' }, btn),
    );
  }
  function stepSummary() {
    const toward = rows.filter((r) => r.recall > r.guess).length;
    const tbody = h('tbody');
    rows.forEach((r, i) => tbody.append(h('tr', {}, h('td', { 'data-label': 'Tình huống' }, String(i + 1)), h('td', { 'data-label': 'Đoán lúc đầu' }, pct(r.guess)), h('td', { 'data-label': 'Nhớ lại sau khi biết' }, pct(r.recall)), h('td', { 'data-label': 'Mức dễ đoán' }, `${r.easy}/5`))));
    const table = h('table', {}, h('thead', {}, h('tr', {}, ...['Tình huống', 'Đoán lúc đầu', 'Nhớ lại sau khi biết', 'Mức dễ đoán'].map((t) => h('th', { scope: 'col' }, t)))), tbody);
    const again = h('button', { type: 'button', class: 'btn secondary' }, 'Chơi lại');
    again.addEventListener('click', () => {
      rows.length = 0;
      idx = 0;
      stepGuess();
    });
    show(
      head('Tổng kết'),
      h('div', { class: 'table-scroll' }, table),
      h('p', {}, `Trong ${rows.length} tình huống, ${toward} lần bạn nhớ lại dự đoán của mình cao hơn lúc đầu (lệch về phía kết quả đã biết).`),
      h('p', {}, 'Cách đọc: nghiên cứu của Fischhoff ghi nhận rằng sau khi biết kết quả, người ta hay đánh giá sự việc là dễ đoán hơn so với lúc chưa biết. Phần so sánh dự đoán ở trên chỉ là cách minh họa của trang, không phải thí nghiệm hay kết luận nghiên cứu; một lần chơi không nói được gì chắc chắn về bạn. Mẹo thực tế: trước khi biết kết quả, hãy viết dự đoán ra giấy.'),
      h('div', { class: 'btn-row' }, again),
    );
  }
  stepGuess();
}
