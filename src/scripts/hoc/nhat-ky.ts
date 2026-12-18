// Trang /nhat-ky/: viết, sửa, xóa (có xác nhận), lọc mục nhật ký. Chỉ lưu trong trình duyệt (khóa "tlh:nhatky").
// Mọi nội dung người dùng được hiển thị bằng textContent (không chèn HTML).
import { GIOI_HAN, HOAT_DONG, SLUG, lamSachMucNhatKy, sapXepNhatKy, type MucNhatKy } from '../../lib/hoc/kho';
import { baoLoiLuu, cauLoiLuu, courseIds, docNhatKy, ghiNhatKy } from './luu';

interface Cfg { hp: { id: string; ten: string; url: string; bai: { id: string; ten: string }[] }[]; tenHp: Record<string, string> }

const root = document.querySelector<HTMLElement>('[data-nk]');
if (root) {
  const cfg = JSON.parse(root.dataset.cfg || '{}') as Cfg;
  root.hidden = false;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const form = $<HTMLFormElement>('[data-nk-form]');
  const fT = form.elements.namedItem('t') as HTMLInputElement;
  const fC = form.elements.namedItem('c') as HTMLTextAreaElement;
  const fK = $<HTMLSelectElement>('[data-nk-hp]');
  const fB = $<HTMLSelectElement>('[data-nk-bai]');
  const baiField = $('[data-nk-bai-field]');
  const hdField = $('[data-nk-hd-field]');
  const hdTen = $('[data-nk-hd-ten]');
  const dem = $('[data-nk-dem]');
  const loi = $('[data-nk-loi]');
  const btnLuu = $<HTMLButtonElement>('[data-nk-luu]');
  const btnHuy = $<HTMLButtonElement>('[data-nk-huy]');
  const formH = $('[data-nk-form-h]');
  const loc = $<HTMLSelectElement>('[data-nk-loc]');
  const listEl = $('[data-nk-list]');
  const tong = $('[data-nk-tong]');
  const say = $('[data-nk-say]');
  const dlg = document.getElementById('dlg-nk-xoa') as HTMLDialogElement;

  let list: MucNhatKy[] = docNhatKy();
  let dangSua: string | null = null;
  let hd = { h: '', hn: '' };
  let xoaId: string | null = null;
  let xoaTu: HTMLElement | null = null;

  const tenHp = (id: string) => cfg.hp.find((h) => h.id === id)?.ten ?? cfg.tenHp[id] ?? id;
  const tenBai = (k: string, b: string) => cfg.hp.find((h) => h.id === k)?.bai.find((x) => x.id === b)?.ten ?? b;
  const urlBai = (k: string, b: string) => {
    const h = cfg.hp.find((x) => x.id === k);
    return h && h.bai.some((x) => x.id === b) ? `${h.url}${b}/` : '';
  };
  const fmtTime = (iso: string) =>
    new Date(iso).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const thongBao = (m: string) => {
    say.textContent = '';
    // Đặt lại nội dung để trình đọc màn hình đọc cả khi thông báo trùng lần trước.
    requestAnimationFrame(() => (say.textContent = m));
  };

  /** Bảo đảm có <option> cho học phần hợp lệ chưa nằm trong danh sách (ví dụ học phần mới mở từ nút Nhật ký). */
  function coLuaChonHp(k: string) {
    if (!k || [...fK.options].some((o) => o.value === k)) return;
    fK.add(new Option(tenHp(k), k));
    if (![...loc.options].some((o) => o.value === `k:${k}`)) loc.add(new Option(tenHp(k), `k:${k}`), loc.options[loc.options.length - 2]);
  }
  function veBai(k: string, b = '') {
    const h = cfg.hp.find((x) => x.id === k);
    fB.length = 1;
    if (h) for (const x of h.bai) fB.add(new Option(x.ten, x.id));
    if (b && SLUG.test(b) && ![...fB.options].some((o) => o.value === b)) fB.add(new Option(b, b));
    fB.value = b;
    baiField.hidden = fB.options.length <= 1;
  }
  function veHd() {
    hdField.hidden = !hd.h;
    hdTen.textContent = hd.hn || hd.h.replace(/^gia-dinh\//, '');
  }
  function veDem() {
    const n = fC.value.length;
    dem.textContent = `${n.toLocaleString('vi-VN')}/${GIOI_HAN.nkNoiDung.toLocaleString('vi-VN')} ký tự`;
  }

  function datForm(m: Partial<MucNhatKy>) {
    fT.value = m.t ?? '';
    fC.value = m.c ?? '';
    const k = m.k && courseIds.has(m.k) ? m.k : '';
    coLuaChonHp(k);
    fK.value = k;
    veBai(k, m.b ?? '');
    hd = { h: m.h ?? '', hn: m.hn ?? '' };
    veHd();
    veDem();
    loi.textContent = '';
  }
  function ketThucSua() {
    dangSua = null;
    formH.textContent = 'Viết mục mới';
    btnLuu.textContent = 'Lưu vào nhật ký';
    btnHuy.hidden = true;
  }

  function locList(): MucNhatKy[] {
    const v = loc.value;
    if (!v) return list;
    if (v === 'hd') return list.filter((m) => m.h);
    if (v === 'khong') return list.filter((m) => !m.k && !m.h);
    const k = v.slice(2);
    return list.filter((m) => m.k === k);
  }

  function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function veList() {
    const items = locList();
    tong.textContent = list.length
      ? `Đang hiện ${items.length}/${list.length} mục, mới nhất trước. Tối đa ${GIOI_HAN.nkSoMuc} mục.`
      : 'Chưa có mục nào. Hãy viết mục đầu tiên ở trên.';
    listEl.replaceChildren(
      ...items.map((m) => {
        const art = el('article', 'nk-muc');
        art.dataset.id = m.id;
        const hid = `nk-h-${m.id}`;
        art.setAttribute('aria-labelledby', hid);
        const h = el('h3', '', m.t || 'Không có tiêu đề');
        h.id = hid;
        const meta = el('p', 'muted nk-meta', `Viết lúc ${fmtTime(m.tao)}${m.sua ? `, sửa lần cuối ${fmtTime(m.sua)}` : ''}`);
        const tags = el('p', 'nk-tags');
        if (m.k) {
          tags.append(el('span', 'tag', tenHp(m.k)));
          if (m.b) {
            const u = urlBai(m.k, m.b);
            if (u) {
              const a = el('a', 'tag', tenBai(m.k, m.b));
              a.href = u;
              tags.append(' ', a);
            } else tags.append(' ', el('span', 'tag', tenBai(m.k, m.b)));
          }
        }
        if (m.h) tags.append(' ', el('span', 'tag tag-y', `Hoạt động gia đình: ${m.hn || m.h.replace(/^gia-dinh\//, '')}`));
        const body = el('div', 'nk-noi-dung', m.c);
        const row = el('div', 'btn-row');
        const sua = el('button', 'btn secondary', 'Sửa');
        sua.type = 'button';
        sua.dataset.sua = m.id;
        sua.setAttribute('aria-label', `Sửa mục: ${m.t || 'Không có tiêu đề'}`);
        const xoa = el('button', 'btn secondary nk-xoa', 'Xóa');
        xoa.type = 'button';
        xoa.dataset.xoa = m.id;
        xoa.setAttribute('aria-label', `Xóa mục: ${m.t || 'Không có tiêu đề'}`);
        row.append(sua, xoa);
        art.append(h, meta);
        if (tags.childNodes.length) art.append(tags);
        art.append(body, row);
        return art;
      }),
    );
  }

  /** Ghi danh sách mới. Chỉ khi ghi được mới đổi `list`; lỗi thì báo rõ (trong biểu mẫu và dải cảnh báo cuối màn hình). */
  function luu(next: MucNhatKy[], viec: string): boolean {
    const ok = ghiNhatKy(next);
    if (ok) {
      list = next;
      return true;
    }
    loi.textContent = cauLoiLuu(viec);
    baoLoiLuu(viec);
    return false;
  }

  function maMoi(): string {
    const a = new Uint8Array(10);
    crypto.getRandomValues(a);
    return Array.from(a, (x) => (x % 36).toString(36)).join('');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    loi.textContent = '';
    if (!fC.value.trim()) {
      loi.textContent = 'Hãy viết nội dung trước khi lưu.';
      fC.setAttribute('aria-invalid', 'true');
      fC.focus();
      return;
    }
    fC.removeAttribute('aria-invalid');
    if (!dangSua && list.length >= GIOI_HAN.nkSoMuc) {
      loi.textContent = `Nhật ký đã đủ ${GIOI_HAN.nkSoMuc} mục. Hãy xuất dữ liệu ở trang Hồ sơ rồi xóa bớt mục cũ.`;
      return;
    }
    const now = new Date().toISOString();
    const cu = dangSua ? list.find((m) => m.id === dangSua) : undefined;
    const m = lamSachMucNhatKy(
      { id: cu?.id ?? maMoi(), t: fT.value, c: fC.value, k: fK.value, b: fK.value ? fB.value : '', h: hd.h, hn: hd.hn, tao: cu?.tao ?? now, sua: cu ? now : '' },
      courseIds,
    );
    if (!m) { loi.textContent = 'Không lưu được mục này.'; return; }
    const next = sapXepNhatKy(cu ? list.map((x) => (x.id === cu.id ? m : x)) : [m, ...list]);
    const daSua = !!cu;
    if (!luu(next, daSua ? 'thay đổi của mục nhật ký' : 'mục nhật ký mới')) {
      // Không lưu được: giữ nguyên chữ trong ô (và chế độ sửa nếu đang sửa), không thêm mục vào danh sách.
      thongBao(loi.textContent || '');
      fC.focus();
      return;
    }
    ketThucSua();
    datForm({ k: m.k, b: m.b, h: m.h, hn: m.hn });
    // Bỏ lọc nếu mục vừa lưu không hiện với bộ lọc đang chọn.
    if (!locList().some((x) => x.id === m.id)) loc.value = '';
    veList();
    thongBao(daSua ? 'Đã lưu thay đổi.' : 'Đã lưu mục mới vào nhật ký trên máy này.');
    const art = listEl.querySelector<HTMLElement>(`[data-id="${m.id}"]`);
    if (art) {
      art.tabIndex = -1;
      art.focus();
    }
  });

  fC.addEventListener('input', veDem);
  fK.addEventListener('change', () => veBai(fK.value));
  $('[data-nk-hd-bo]').addEventListener('click', () => {
    hd = { h: '', hn: '' };
    veHd();
    thongBao('Đã bỏ gắn hoạt động gia đình.');
    fC.focus();
  });
  btnHuy.addEventListener('click', () => {
    const id = dangSua;
    ketThucSua();
    datForm({});
    thongBao('Đã hủy sửa, nội dung cũ được giữ nguyên.');
    listEl.querySelector<HTMLElement>(`[data-sua="${id}"]`)?.focus();
  });
  loc.addEventListener('change', () => {
    veList();
    thongBao(tong.textContent || '');
  });

  listEl.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.dataset.sua) {
      const m = list.find((x) => x.id === b.dataset.sua);
      if (!m) return;
      dangSua = m.id;
      datForm(m);
      formH.textContent = 'Sửa mục nhật ký';
      btnLuu.textContent = 'Lưu thay đổi';
      btnHuy.hidden = false;
      formH.scrollIntoView({ block: 'start' });
      fT.focus({ preventScroll: true });
      thongBao('Đang sửa mục. Sửa xong bấm "Lưu thay đổi", hoặc "Hủy sửa".');
    } else if (b.dataset.xoa) {
      const m = list.find((x) => x.id === b.dataset.xoa);
      if (!m) return;
      xoaId = m.id;
      xoaTu = b;
      dlg.querySelector<HTMLElement>('[data-nk-xoa-ten]')!.textContent = `"${m.t || m.c.slice(0, 60) + (m.c.length > 60 ? '…' : '')}"`;
      dlg.showModal();
      dlg.querySelector<HTMLButtonElement>('[data-nk-xoa-khong]')!.focus();
    }
  });

  dlg.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b) return;
    if (b.hasAttribute('data-nk-xoa-co') && xoaId) {
      const idx = locList().findIndex((x) => x.id === xoaId);
      const id = xoaId;
      xoaId = null;
      dlg.close();
      if (!luu(list.filter((x) => x.id !== id), 'việc xóa mục nhật ký')) {
        xoaTu?.focus();
        return;
      }
      if (dangSua === id) { ketThucSua(); datForm({}); }
      veList();
      thongBao('Đã xóa mục nhật ký.');
      const rest = listEl.querySelectorAll<HTMLButtonElement>('[data-xoa]');
      (rest[Math.min(idx, rest.length - 1)] ?? $('#cac-muc')).focus();
    } else if (b.hasAttribute('data-nk-xoa-khong')) {
      xoaId = null;
      dlg.close();
      xoaTu?.focus();
    }
  });
  dlg.addEventListener('cancel', () => {
    xoaId = null;
    setTimeout(() => xoaTu?.focus());
  });

  /** Mở từ nút "Viết vào Nhật ký": #viet?hp=<courseId>&bai=<slug>&hd=gia-dinh/<slug>&ten=...&td=... */
  function docNguCanh() {
    const h = location.hash;
    if (!h.startsWith('#viet')) return;
    const q = new URLSearchParams(h.slice(h.indexOf('?') + 1 || h.length));
    if (dangSua) ketThucSua();
    const hp = q.get('hp') ?? '';
    const k = courseIds.has(hp) ? hp : '';
    const b = q.get('bai') ?? '';
    const hdv = q.get('hd') ?? '';
    const hOk = HOAT_DONG.test(hdv) ? hdv : '';
    datForm({
      t: (q.get('td') ?? '').slice(0, GIOI_HAN.nkTieuDe),
      c: fC.value,
      k,
      b: k && SLUG.test(b) ? b : '',
      h: hOk,
      hn: hOk ? (q.get('ten') ?? '').slice(0, GIOI_HAN.nkNhan) : '',
    });
    // Bỏ phần ngữ cảnh khỏi địa chỉ (tránh điền lại khi tải lại trang).
    history.replaceState(null, '', location.pathname);
    const vao = () => {
      formH.scrollIntoView({ block: 'start' });
      fC.focus({ preventScroll: true });
    };
    vao();
    // Trình duyệt có thể xử lý phần "#" sau khi trang tải xong và làm mất tiêu điểm: đặt lại một lần nữa.
    if (document.readyState !== 'complete') addEventListener('load', () => setTimeout(vao), { once: true });
  }

  list.forEach((m) => coLuaChonHp(m.k));
  datForm({});
  veList();
  docNguCanh();
  addEventListener('hashchange', docNguCanh);
}
