import { $, $$ } from './util';

// Đọc ngang (Học phần 6, bài 4). Có JS: ẩn mọi bước, mỗi lần bấm hiện thêm một bước và kết quả của nó,
// đưa tiêu điểm vào bước vừa hiện; hết bước thì nút đổi thành "Làm lại từ đầu". Không có chuyển động.
$$<HTMLElement>(document, '[data-mh-dn]').forEach((root) => {
  const nut = $<HTMLButtonElement>(root, '[data-dn-nut]');
  const so = $<HTMLElement>(root, '[data-dn-so]');
  const buoc = $$<HTMLElement>(root, '[data-dn-b]');
  const tong = Number(root.dataset.tong);
  let da = 0;
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  const ve = (dua: boolean) => {
    buoc.forEach((b, i) => (b.hidden = i >= da));
    nut.textContent = da >= tong ? root.dataset.nutLai! : `${root.dataset.nut} (${da + 1}/${tong})`;
    so.textContent = da ? `Đã làm ${da} trên ${tong} bước.` : '';
    if (dua && da) buoc[da - 1].focus();
  };
  nut.addEventListener('click', () => {
    if (da >= tong) {
      da = 0;
      ve(false);
      return;
    }
    da++;
    ve(true);
  });
  ve(false);
});
