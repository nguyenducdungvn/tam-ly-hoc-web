import { $, $$ } from './util';

// Gọi tên ngụy biện (Học phần 6, bài 2). Có JS: ẩn phần dành cho bản không JS, mỗi lần hiện một đoạn.
// Bấm phương án: đánh dấu đúng/sai bằng chữ và dấu ✓/✗ (không chỉ màu), hiện giải thích; các phương án của đoạn đó
// chuyển sang aria-disabled (vẫn nhận tiêu điểm, bấm lại không đổi gì). "Đoạn tiếp" đưa tiêu điểm tới tiêu đề đoạn mới.
// Hết đoạn: nút thành "Làm lại từ đầu". Điểm chỉ nằm trong biến, không lưu, không gửi đi.
$$<HTMLElement>(document, '[data-mh-nb]').forEach((root) => {
  const doan = $$<HTMLElement>(root, '[data-nb-d]');
  const tiep = $<HTMLButtonElement>(root, '[data-nb-tiep]');
  const so = $<HTMLElement>(root, '[data-nb-so]');
  const tong = doan.length;
  let i = 0, dung = 0, daLam = 0;
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));
  $$<HTMLElement>(root, '[data-chi-nojs]').forEach((el) => (el.hidden = true));

  const nhanTiep = () => (i >= tong - 1 ? 'Làm lại từ đầu' : 'Đoạn tiếp →');
  const hien = (dua: boolean) => {
    doan.forEach((d, k) => (d.hidden = k !== i));
    tiep.parentElement!.hidden = true;
    so.textContent = `Đoạn ${i + 1} trên ${tong}. Đúng ${dung} trên ${daLam} đoạn đã làm.`;
    if (dua) $<HTMLElement>(doan[i], '.nb-h').focus();
  };
  const datLai = (d: HTMLElement) => {
    $$<HTMLButtonElement>(d, '.nb-o').forEach((b) => {
      b.removeAttribute('aria-disabled');
      b.classList.remove('is-right', 'is-wrong');
      $<HTMLElement>(b, '[data-tag]').textContent = '';
    });
    $<HTMLElement>(d, '[data-nb-ph]').hidden = true;
  };

  doan.forEach((d) => {
    const dungK = Number(d.dataset.dung);
    const nut = $$<HTMLButtonElement>(d, '.nb-o');
    nut.forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      const k = Number(b.dataset.k);
      const ok = k === dungK;
      daLam++;
      if (ok) dung++;
      nut.forEach((x, j) => {
        x.setAttribute('aria-disabled', 'true');
        const tag = $<HTMLElement>(x, '[data-tag]');
        if (j === dungK) { x.classList.add('is-right'); tag.textContent = j === k ? ' (Đúng)' : ' (Đáp án đúng)'; }
        else if (j === k) { x.classList.add('is-wrong'); tag.textContent = ' (Bạn chọn, chưa đúng)'; }
      });
      const ten = nut[dungK].querySelector('span:nth-child(2)')!.textContent!.toLowerCase();
      $<HTMLElement>(d, '[data-nb-kq]').textContent = ok ? `✓ Đúng: ${ten}.` : `✗ Chưa đúng. Đáp án là: ${ten}.`;
      $<HTMLElement>(d, '[data-nb-ph]').hidden = false;
      so.textContent = `Đoạn ${i + 1} trên ${tong}: ${ok ? 'đúng' : 'chưa đúng'}. Đúng ${dung} trên ${daLam} đoạn đã làm.` + (i >= tong - 1 ? ' Đã hết các đoạn.' : '');
      tiep.textContent = nhanTiep();
      tiep.parentElement!.hidden = false;
    }));
  });

  tiep.addEventListener('click', () => {
    if (i >= tong - 1) {
      i = 0; dung = 0; daLam = 0;
      doan.forEach(datLai);
    } else i++;
    hien(true);
  });
  hien(false);
});
