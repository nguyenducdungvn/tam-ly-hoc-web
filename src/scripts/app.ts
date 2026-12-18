import { semesters, allCourses } from '../data/curriculum';
import { load, save, clearAll, sanitize, defaults, stats, storageOk, type Data, type Status } from './store';
import { lamSachBai, lamSachNhatKy, lamSachQuiz, lamSachThe } from '../lib/hoc/kho';
import { courseIds, docBai, docNhatKy, docQuiz, docThe, ghiBai, ghiNhatKy, ghiQuiz, ghiThe, xoaBoNhoTam, SU_KIEN_DOI } from './hoc/luu';

/** Định dạng file xuất. Phiên bản 1: chỉ có `data` (tlh:v1). Phiên bản 2: thêm bai, quiz, the, nhatky. */
const EXPORT_VERSION = 2;
const MAX_IMPORT_BYTES = 15 * 1024 * 1024;
const daDoi = () => document.dispatchEvent(new CustomEvent(SU_KIEN_DOI));

let data: Data = load();
const $$ = <T extends HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));
const mq = matchMedia('(prefers-color-scheme: dark)');

function applyPrefs() {
  const root = document.documentElement;
  const t = data.prefs.theme;
  root.setAttribute('data-theme', t === 'dark' || (t === 'system' && mq.matches) ? 'dark' : 'light');
  if (data.prefs.fontSize === 18) root.removeAttribute('data-fs');
  else root.setAttribute('data-fs', String(data.prefs.fontSize));
}
mq.addEventListener('change', applyPrefs);

function say(msg: string) {
  $$('[data-status]').forEach((el) => (el.textContent = msg));
}

function renderProgress() {
  const all = stats(data);
  $$('[data-prog]').forEach((el) => {
    const key = el.dataset.prog!;
    let done = all.done, total = all.total, label = 'Đã xong';
    if (key !== 'all') {
      const s = semesters.find((x) => String(x.id) === key)!;
      total = s.courses.reduce((a, c) => a + c.credits, 0);
      done = s.courses.reduce((a, c) => a + (data.progress[c.id] === 'done' ? c.credits : 0), 0);
      label = `Học kỳ ${key}`;
    }
    const pct = total ? Math.round((done / total) * 100) : 0;
    el.querySelector('[data-prog-text]')!.textContent = `${label}: ${done}/${total} tín chỉ (${pct}%)`;
    const bar = el.querySelector('progress')!;
    bar.value = done;
    bar.max = total;
  });
  const doing = allCourses.filter((c) => data.progress[c.id] === 'doing').length;
  $$('[data-doing]').forEach((el) => (el.textContent = `Đang học: ${doing} học phần.`));
}

function render(full: boolean) {
  applyPrefs();
  $$('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === data.prefs.theme)));
  $$('[data-fs-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fsSet === String(data.prefs.fontSize))));
  $$('[data-tier-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tierSet === data.profile.tier)));
  $$<HTMLSelectElement>('select[data-course]').forEach((s) => (s.value = data.progress[s.dataset.course!] ?? 'todo'));
  const form = document.getElementById('form-ho-so') as HTMLFormElement | null;
  if (form) {
    (form.elements.namedItem('theme') as HTMLSelectElement).value = data.prefs.theme;
    (form.elements.namedItem('fontSize') as HTMLSelectElement).value = String(data.prefs.fontSize);
    if (full) {
      (form.elements.namedItem('nickname') as HTMLInputElement).value = data.profile.nickname;
      (form.elements.namedItem('tier') as HTMLSelectElement).value = data.profile.tier;
      (form.elements.namedItem('goal') as HTMLTextAreaElement).value = data.profile.goal;
    }
  }
  renderProgress();
}

function commit(msg = 'Đã lưu trong trình duyệt này.') {
  save(data);
  render(false);
  say(storageOk ? msg : 'Trình duyệt đang chặn lưu trữ: thay đổi chỉ giữ đến khi đóng trang.');
}

document.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!t) return;
  if (t.dataset.themeSet) {
    data.prefs.theme = t.dataset.themeSet as Data['prefs']['theme'];
    commit();
  } else if (t.dataset.fsSet) {
    data.prefs.fontSize = Number(t.dataset.fsSet) as Data['prefs']['fontSize'];
    commit();
  } else if (t.dataset.tierSet) {
    data.profile.tier = data.profile.tier === t.dataset.tierSet ? '' : (t.dataset.tierSet as Data['profile']['tier']);
    commit();
  } else if (t.id === 'btn-export') {
    const payload = {
      app: 'tamlyhoc.fyi',
      version: EXPORT_VERSION,
      exportedAt: new Date().toISOString(),
      data,
      bai: docBai(),
      quiz: docQuiz(),
      the: docThe(),
      nhatky: docNhatKy(),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `tamlyhoc-du-lieu-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    say('Đã tạo file JSON trên máy bạn.');
  } else if (t.id === 'btn-clear') {
    (document.getElementById('dlg-clear') as HTMLDialogElement).showModal();
  } else if (t.id === 'btn-clear-yes') {
    clearAll();
    xoaBoNhoTam();
    data = defaults();
    (document.getElementById('dlg-clear') as HTMLDialogElement).close();
    render(true);
    say('Đã xóa toàn bộ dữ liệu trong trình duyệt này.');
    daDoi();
  } else if (t.id === 'btn-clear-no') {
    (document.getElementById('dlg-clear') as HTMLDialogElement).close();
  }
});

document.addEventListener('change', (e) => {
  const t = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  if (t.matches('select[data-course]')) {
    const id = (t as HTMLSelectElement).dataset.course!;
    const v = t.value as Status;
    if (v === 'todo') delete data.progress[id];
    else data.progress[id] = v;
    commit();
  } else if (t.closest('#form-ho-so')) {
    if (t.name === 'theme') data.prefs.theme = t.value as Data['prefs']['theme'];
    else if (t.name === 'fontSize') data.prefs.fontSize = Number(t.value) as Data['prefs']['fontSize'];
    else if (t.name === 'tier') data.profile.tier = t.value as Data['profile']['tier'];
    else return;
    commit();
  } else if (t.id === 'file-import') {
    const file = (t as HTMLInputElement).files?.[0];
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      say('File quá lớn (hơn 15 MB). Hãy chọn đúng file JSON đã xuất từ website này.');
      (t as HTMLInputElement).value = '';
      return;
    }
    file.text().then((txt) => {
      try {
        const j = JSON.parse(txt);
        if (!j || typeof j !== 'object' || Array.isArray(j)) throw new Error('format');
        const src = 'data' in j ? j.data : j;
        if (!src || typeof src !== 'object' || !('profile' in src || 'prefs' in src || 'progress' in src)) throw new Error('format');
        // Phiên bản 2 trở lên: thay toàn bộ các khóa công cụ học. Phiên bản 1: chỉ thay hồ sơ, tiến độ, giao diện.
        const v2 = typeof j.version === 'number' && j.version >= 2;
        data = sanitize(src);
        save(data);
        let ok = true;
        if (v2) {
          ok = ghiBai(lamSachBai(j.bai, courseIds)) && ok;
          ok = ghiQuiz(lamSachQuiz(j.quiz, courseIds)) && ok;
          ok = ghiThe(lamSachThe(j.the, courseIds)) && ok;
          ok = ghiNhatKy(lamSachNhatKy(j.nhatky, courseIds)) && ok;
        }
        render(true);
        daDoi();
        say(
          !ok
            ? 'Đã nhập một phần: trình duyệt không cho lưu hết (bộ nhớ đầy hoặc bị chặn).'
            : v2
              ? 'Đã nhập dữ liệu từ file (hồ sơ, tiến độ, bài đã học, tự kiểm tra, thẻ ghi nhớ, nhật ký). Dữ liệu cũ trên trình duyệt này đã được thay thế.'
              : 'Đã nhập hồ sơ và tiến độ từ file định dạng cũ. Các bài đã học, tự kiểm tra, thẻ ghi nhớ và nhật ký hiện có được giữ nguyên.',
        );
      } catch {
        say('File không đúng định dạng. Hãy chọn file JSON đã xuất từ website này.');
      }
      (t as HTMLInputElement).value = '';
    });
  }
});

document.addEventListener('input', (e) => {
  const t = e.target as HTMLInputElement | HTMLTextAreaElement;
  if (!t.closest('#form-ho-so')) return;
  if (t.name === 'nickname') data.profile.nickname = t.value.slice(0, 40);
  else if (t.name === 'goal') data.profile.goal = t.value.slice(0, 500);
  else return;
  commit();
});

document.getElementById('form-ho-so')?.addEventListener('submit', (e) => e.preventDefault());

render(true);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
