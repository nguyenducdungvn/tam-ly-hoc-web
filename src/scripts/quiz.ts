// Câu tự kiểm tra: chọn đáp án thì mới hiện đáp án đúng và giải thích. Chỉ chạy trong trang, KHÔNG gửi gì lên máy chủ
// và (ở bản này) cũng không lưu; tải lại trang thì làm lại từ đầu. Lưu kết quả sẽ làm ở hạng mục sau.
const root = document.querySelector<HTMLElement>('[data-quiz]');
if (root) {
  const qs = Array.from(root.querySelectorAll<HTMLElement>('[data-q]'));
  const need = Number(root.dataset.need || '80');
  const total = qs.length;
  root.classList.add('quiz-on');

  function update() {
    let done = 0;
    let right = 0;
    for (const q of qs) {
      if (q.dataset.state === 'right') { done++; right++; }
      else if (q.dataset.state === 'wrong') done++;
    }
    root!.querySelectorAll<HTMLElement>('[data-topic-score]').forEach((el) => {
      const mine = qs.filter((q) => q.dataset.topic === el.dataset.topicScore);
      const d = mine.filter((q) => q.dataset.state).length;
      const r = mine.filter((q) => q.dataset.state === 'right').length;
      el.textContent = `Đã trả lời ${d}/${mine.length} câu, đúng ${r}.`;
    });
    const pct = total ? Math.round((right / total) * 100) : 0;
    const sum = root!.querySelector<HTMLElement>('[data-quiz-summary]');
    if (sum) {
      const must = Math.ceil((need / 100) * total);
      let msg = `Đã trả lời ${done}/${total} câu, đúng ${right} câu (${pct}% trên tổng ${total} câu).`;
      if (done === total) {
        msg += pct >= need
          ? ` Bạn đã đạt ngưỡng ${need}% (cần ít nhất ${must} câu đúng). Phần còn lại là bài phản tư.`
          : ` Chưa đạt ngưỡng ${need}% (cần ít nhất ${must} câu đúng). Hãy đọc lại phần giải thích, ôn thêm rồi làm lại.`;
      }
      sum.textContent = msg;
    }
  }

  root.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-opt]');
    if (btn) {
      const q = btn.closest<HTMLElement>('[data-q]');
      if (!q || q.dataset.state) return;
      const pick = Number(btn.dataset.opt);
      const ans = Number(q.dataset.answer);
      q.dataset.state = pick === ans ? 'right' : 'wrong';
      q.querySelectorAll<HTMLButtonElement>('button[data-opt]').forEach((b) => {
        const i = Number(b.dataset.opt);
        b.disabled = true;
        const tag = b.querySelector<HTMLElement>('[data-tag]');
        if (i === ans) { b.classList.add('is-right'); if (tag) tag.textContent = i === pick ? 'Đúng. ' : 'Đáp án đúng. '; }
        else if (i === pick) { b.classList.add('is-wrong'); if (tag) tag.textContent = 'Bạn chọn, chưa đúng. '; }
      });
      const ex = q.querySelector<HTMLElement>('[data-explain]');
      if (ex) ex.hidden = false;
      const res = q.querySelector<HTMLElement>('[data-result]');
      if (res) res.textContent = pick === ans ? 'Đúng.' : 'Chưa đúng.';
      update();
      return;
    }
    const reset = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-quiz-reset]');
    if (reset) {
      for (const q of qs) {
        delete q.dataset.state;
        q.querySelectorAll<HTMLButtonElement>('button[data-opt]').forEach((b) => {
          b.disabled = false;
          b.classList.remove('is-right', 'is-wrong');
          const tag = b.querySelector<HTMLElement>('[data-tag]');
          if (tag) tag.textContent = '';
        });
        const ex = q.querySelector<HTMLElement>('[data-explain]');
        if (ex) ex.hidden = true;
        const res = q.querySelector<HTMLElement>('[data-result]');
        if (res) res.textContent = '';
      }
      update();
    }
  });
  update();
}
