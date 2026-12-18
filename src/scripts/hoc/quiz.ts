// Câu tự kiểm tra dùng chung (thành phần src/components/hoc/Quiz.astro).
// Chọn đáp án thì mới hiện đáp án đúng và giải thích. Lựa chọn lưu trong trình duyệt (khóa "tlh:quiz", theo học phần),
// tải lại trang vẫn còn. Không gửi gì lên máy chủ.
import { homNay, ngayVN } from '../../lib/hoc/kho';
import { baoLoiLuu, cauLoiLuu, docQuiz, ghiQuiz } from './luu';

function khoiDong(root: HTMLElement) {
  const course = root.dataset.course!;
  const need = Number(root.dataset.need || '80');
  const qs = Array.from(root.querySelectorAll<HTMLElement>('[data-q]'));
  const total = qs.length;
  const say = root.querySelector<HTMLElement>('[data-quiz-say]')!;
  const status = root.querySelector<HTMLElement>('[data-quiz-status]')!;
  const lastEl = root.querySelector<HTMLElement>('[data-quiz-last]')!;
  const wrongBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-quiz-wrong]'));
  root.classList.add('quiz-on');
  root.querySelectorAll<HTMLElement>('[data-quiz-tools]').forEach((el) => (el.hidden = false));

  const all = docQuiz();
  const hp = all[course] ?? { a: {}, n: total, last: null };
  // Bỏ lựa chọn của câu không còn trong dữ liệu (ví dụ sau khi sửa câu hỏi).
  const valid = new Set(qs.map((q) => q.dataset.qid!));
  for (const id of Object.keys(hp.a)) if (!valid.has(id)) delete hp.a[id];

  function luu() {
    hp.n = total;
    const d = docQuiz();
    d[course] = hp;
    if (!ghiQuiz(d)) {
      status.textContent = cauLoiLuu('kết quả tự kiểm tra');
      baoLoiLuu('kết quả tự kiểm tra');
    }
  }

  function ve(q: HTMLElement) {
    const ans = Number(q.dataset.answer);
    const pick = hp.a[q.dataset.qid!];
    const done = pick !== undefined;
    if (done) q.dataset.state = pick === ans ? 'right' : 'wrong';
    else delete q.dataset.state;
    q.querySelectorAll<HTMLButtonElement>('button[data-opt]').forEach((b) => {
      const i = Number(b.dataset.opt);
      b.disabled = done;
      b.classList.toggle('is-right', done && i === ans);
      b.classList.toggle('is-wrong', done && i === pick && i !== ans);
      const tag = b.querySelector<HTMLElement>('[data-tag]');
      if (tag) tag.textContent = !done ? '' : i === ans ? (i === pick ? 'Đúng. ' : 'Đáp án đúng. ') : i === pick ? 'Bạn chọn, chưa đúng. ' : '';
    });
    const ex = q.querySelector<HTMLElement>('[data-explain]');
    if (ex) ex.hidden = !done;
    const res = q.querySelector<HTMLElement>('[data-result]');
    if (res) res.textContent = !done ? '' : pick === ans ? 'Đúng.' : 'Chưa đúng.';
  }

  function dem() {
    let done = 0, right = 0;
    for (const q of qs) {
      if (q.dataset.state === 'right') { done++; right++; }
      else if (q.dataset.state === 'wrong') done++;
    }
    return { done, right, wrong: done - right };
  }

  function capNhat() {
    const { done, right, wrong } = dem();
    root.querySelectorAll<HTMLElement>('[data-topic-score]').forEach((el) => {
      const mine = qs.filter((q) => q.dataset.topic === el.dataset.topicScore);
      const d = mine.filter((q) => q.dataset.state).length;
      const r = mine.filter((q) => q.dataset.state === 'right').length;
      el.textContent = `Đã trả lời ${d}/${mine.length} câu, đúng ${r}.`;
    });
    const pct = total ? Math.round((right / total) * 100) : 0;
    const must = Math.ceil((need / 100) * total);
    let msg = done ? `Đã trả lời ${done}/${total} câu, đúng ${right} câu (${pct}% trên tổng ${total} câu).` : 'Bạn chưa trả lời câu nào.';
    if (done === total && total) {
      msg += pct >= need
        ? ` Bạn đã đạt ngưỡng ${need}% (cần ít nhất ${must} câu đúng). Phần còn lại là bài phản tư.`
        : ` Chưa đạt ngưỡng ${need}% (cần ít nhất ${must} câu đúng). Hãy đọc lại phần giải thích, ôn thêm rồi bấm "Chỉ làm lại câu sai".`;
    }
    root.querySelector<HTMLElement>('[data-quiz-summary]')!.textContent = msg;
    const l = hp.last;
    lastEl.textContent = l
      ? `Lần làm trọn gần nhất (ngày ${ngayVN(l.at)}): đúng ${l.right}/${l.total} câu, đạt ${l.pct}%. ${l.pct >= need ? 'Đã đạt' : 'Chưa đạt'} ngưỡng ${need}%.`
      : 'Bạn chưa làm trọn lượt nào. Khi trả lời hết các câu, kết quả lần đó được ghi lại ở đây.';
    wrongBtns.forEach((b) => {
      b.disabled = wrong === 0;
      b.textContent = wrong ? `Chỉ làm lại câu sai (${wrong} câu)` : 'Chỉ làm lại câu sai';
    });
    return { done, right, pct };
  }

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const btn = t.closest<HTMLButtonElement>('button[data-opt]');
    if (btn) {
      const q = btn.closest<HTMLElement>('[data-q]')!;
      if (q.dataset.state) return;
      const pick = Number(btn.dataset.opt);
      hp.a[q.dataset.qid!] = pick;
      ve(q);
      const r = capNhat();
      if (r.done === total) {
        hp.last = { pct: r.pct, right: r.right, total, at: homNay() };
        capNhat();
      }
      luu();
      const right = pick === Number(q.dataset.answer);
      say.textContent = `${right ? 'Đúng.' : 'Chưa đúng.'} Đã trả lời ${r.done}/${total} câu, đúng ${r.right}.${r.done === total ? ` Đã làm trọn lượt: ${r.pct}%.` : ''}`;
      // Giữ tiêu điểm trong câu vừa làm (nút đã bị vô hiệu): chuyển tới khối giải thích.
      const ex = q.querySelector<HTMLElement>('[data-explain]');
      if (ex) { ex.tabIndex = -1; ex.focus({ preventScroll: true }); }
      return;
    }
    if (t.closest('[data-quiz-reset]')) {
      hp.a = {};
      qs.forEach(ve);
      capNhat();
      luu();
      const m = hp.last
        ? `Đã xóa các câu đã làm của học phần này. Kết quả lần làm trọn gần nhất (${hp.last.pct}%) vẫn được giữ để bạn so sánh.`
        : 'Đã xóa các câu đã làm của học phần này.';
      status.textContent = m;
      say.textContent = m;
      const first = qs[0]?.querySelector<HTMLButtonElement>('button[data-opt]');
      root.querySelector<HTMLElement>('[data-quiz-tools]')!.scrollIntoView({ block: 'start' });
      first?.focus({ preventScroll: true });
      return;
    }
    if (t.closest('[data-quiz-wrong]')) {
      const wrong = qs.filter((q) => q.dataset.state === 'wrong');
      if (!wrong.length) return;
      for (const q of wrong) delete hp.a[q.dataset.qid!];
      wrong.forEach(ve);
      capNhat();
      luu();
      const m = `Đã mở lại ${wrong.length} câu sai; các câu đúng được giữ nguyên. Câu đầu tiên cần làm lại đang được chọn.`;
      status.textContent = m;
      say.textContent = m;
      wrong[0].scrollIntoView({ block: 'start' });
      wrong[0].querySelector<HTMLButtonElement>('button[data-opt]')?.focus({ preventScroll: true });
    }
  });

  qs.forEach(ve);
  capNhat();
}

document.querySelectorAll<HTMLElement>('[data-quiz]').forEach(khoiDong);
