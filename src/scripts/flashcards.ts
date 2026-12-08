// Thẻ ghi nhớ dạng lật thẻ đơn giản. Không có JavaScript thì mỗi thẻ vẫn là một khối <details> bấm để mở.
// Không gửi gì lên máy chủ, không lưu (lịch ôn Leitner làm ở hạng mục sau).
const deck = document.querySelector<HTMLElement>('[data-deck]');
if (deck) {
  const all = Array.from(deck.querySelectorAll<HTMLElement>('[data-card]'));
  const info = document.querySelector<HTMLElement>('[data-deck-info]')!;
  const sel = document.querySelector<HTMLSelectElement>('[data-deck-topic]')!;
  const controls = document.querySelector<HTMLElement>('[data-deck-controls]')!;
  controls.hidden = false;
  deck.classList.add('deck-on');
  let order: HTMLElement[] = [];
  let i = 0;

  function show() {
    all.forEach((c) => {
      c.hidden = true;
      c.querySelector('details')!.open = false;
    });
    if (!order.length) { info.textContent = 'Không có thẻ.'; return; }
    const c = order[i];
    c.hidden = false;
    info.textContent = `Thẻ ${i + 1}/${order.length}`;
  }
  function build(shuffle: boolean) {
    const t = sel.value;
    order = all.filter((c) => !t || c.dataset.topic === t);
    if (shuffle) {
      for (let k = order.length - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        [order[k], order[j]] = [order[j], order[k]];
      }
    }
    i = 0;
    show();
  }
  controls.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
    if (!b || !order.length) return;
    const act = b.dataset.act;
    if (act === 'flip') { const d = order[i].querySelector('details')!; d.open = !d.open; }
    else if (act === 'next') { i = (i + 1) % order.length; show(); }
    else if (act === 'prev') { i = (i - 1 + order.length) % order.length; show(); }
    else if (act === 'shuffle') build(true);
  });
  sel.addEventListener('change', () => build(false));
  build(false);
}
