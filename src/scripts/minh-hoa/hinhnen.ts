import { $, $$ } from './util';

const root = document.querySelector<HTMLElement>('[data-mh-hn]');
if (root) {
  const say = $<HTMLElement>(root, '[data-say]');
  const sets = $$<HTMLButtonElement>(root, '[data-set]');
  const swap = $<HTMLButtonElement>(root, '[data-swap-btn]');
  const msg: Record<string, string> = {
    none: 'Chưa tô gì. Bạn thấy gì trước: bình hay khuôn mặt?',
    vase: 'Đang tô phần giữa: cái bình nổi lên làm hình, hai bên lùi thành nền.',
    faces: 'Đang tô hai bên: hai khuôn mặt nhìn nghiêng nổi lên làm hình, phần giữa lùi thành nền.',
  };
  sets.forEach((b) =>
    b.addEventListener('click', () => {
      const k = b.dataset.set!;
      root.dataset.fill = k;
      sets.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      say.textContent = msg[k];
    }),
  );
  swap.addEventListener('click', () => {
    const on = root.dataset.swap !== '1';
    root.dataset.swap = on ? '1' : '0';
    swap.setAttribute('aria-pressed', String(on));
    say.textContent = on ? 'Đã đổi màu: phần giữa và hai bên đổi sáng, tối cho nhau. Hình nào nổi lên với bạn bây giờ?' : 'Đã trả màu ban đầu. Hình nào nổi lên với bạn?';
  });
}
