// Hiện dấu ✓ cạnh các bài đã đánh dấu xong (trang học phần).
import { readBai } from './bai-store';
const done = new Set(readBai());
document.querySelectorAll<HTMLElement>('[data-tick]').forEach((el) => {
  if (done.has(el.dataset.tick!)) el.hidden = false;
});
