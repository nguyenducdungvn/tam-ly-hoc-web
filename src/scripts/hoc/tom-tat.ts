// Trang Hồ sơ: tóm tắt công cụ học (thẻ đến hạn hôm nay, kết quả tự kiểm tra gần nhất, số bài đã học xong, số mục nhật ký).
// Chỉ đọc dữ liệu trong trình duyệt.
import { homNay, ngayVN } from '../../lib/hoc/kho';
import { thongKe } from '../../lib/hoc/leitner';
import { docBai, docNhatKy, docQuiz, docThe, SU_KIEN_DOI } from './luu';

interface Hp { id: string; ten: string; url: string; theUrl: string; baiPrefix: string; cards: string[]; nCau: number; nBai: number }

const root = document.querySelector<HTMLElement>('[data-hoc-tomtat]');
if (root) {
  const hps = JSON.parse(root.dataset.cfg || '[]') as Hp[];
  const list = root.querySelector<HTMLElement>('[data-tt-list]')!;
  const nk = root.querySelector<HTMLElement>('[data-tt-nk]')!;

  const ve = () => {
    const today = homNay();
    const quiz = docQuiz();
    const the = docThe();
    const bai = docBai();
    list.replaceChildren(
      ...hps.map((h) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = h.url;
        a.className = 't';
        a.textContent = h.ten;
        const k = thongKe(h.cards, the[h.id] ?? {}, today);
        const q = quiz[h.id];
        const done = q ? Object.keys(q.a).length : 0;
        const nb = bai.filter((x) => x.startsWith(h.baiPrefix + '/')).length;
        const ul = document.createElement('ul');
        const add = (txt: string, href?: string, label?: string) => {
          const it = document.createElement('li');
          it.textContent = txt;
          if (href && label) {
            const l = document.createElement('a');
            l.href = href;
            l.textContent = label;
            l.className = 'tt-link';
            it.append(' ', l);
          }
          ul.append(it);
        };
        add(`Thẻ ghi nhớ: ${k.denHan}/${h.cards.length} thẻ đến hạn hôm nay${k.moi ? ` (gồm ${k.moi} thẻ mới)` : ''}.`, h.theUrl, 'Ôn thẻ');
        add(
          q?.last
            ? `Tự kiểm tra: lần làm trọn gần nhất (ngày ${ngayVN(q.last.at)}) đúng ${q.last.right}/${q.last.total} câu, đạt ${q.last.pct}%.${done && done < h.nCau ? ` Lượt hiện tại: đã làm ${done}/${h.nCau} câu.` : ''}`
            : done
              ? `Tự kiểm tra: đang làm, đã trả lời ${done}/${h.nCau} câu.`
              : `Tự kiểm tra: chưa làm câu nào (${h.nCau} câu).`,
          `${h.url}#tu-kiem-tra`,
          'Làm câu hỏi',
        );
        add(`Bài đã đánh dấu học xong: ${nb}/${h.nBai} bài.`);
        li.append(a, ul);
        return li;
      }),
    );
    const n = docNhatKy().length;
    nk.textContent = n ? `Nhật ký: ${n} mục.` : 'Nhật ký: chưa có mục nào.';
  };
  ve();
  document.addEventListener(SU_KIEN_DOI, ve);
}
