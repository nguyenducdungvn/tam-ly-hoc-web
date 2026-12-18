// Trang /dien-dan/: đọc và viết diễn đàn qua /api/dien-dan/* (SPEC §16).
// An toàn: MỌI dữ liệu người dùng (tiêu đề, nội dung, biệt danh) hiển thị bằng textContent, không bao giờ innerHTML.
// Không lưu gì vào localStorage; không có bộ nhớ đệm; khi mất mạng báo "Diễn đàn cần mạng".

interface Cfg { tieuDe: number; noiDung: number; bietDanh: number; nhac: string }
interface ChuDe { id: number; tieuDe: string; tacGia: string | null; tao: number; sua: number | null; soTraLoi: number; cuaToi: boolean; noiDung?: string }
interface TraLoi { id: number; noiDung: string; tacGia: string | null; tao: number; sua: number | null; cuaToi: boolean }
type TrangThai = 'dang-tai' | 'chua-mo' | 'chua-dang-nhap' | 'loi-mang' | 'loi' | 'biet-danh' | 'mo';

/** Lỗi khiến cả trang chuyển trạng thái (chưa mở, chưa đăng nhập, mất mạng). */
class LoiTrang extends Error {
  tt: TrangThai;
  constructor(tt: TrangThai) {
    super(tt);
    this.tt = tt;
  }
}
/** Lỗi của một thao tác, hiện tại chỗ (ô báo lỗi của biểu mẫu). */
class LoiThaoTac extends Error {
  loi: string;
  truong?: string;
  cho?: number;
  status: number;
  constructor(status: number, loi: string, truong?: string, cho?: number) {
    super(loi);
    this.status = status;
    this.loi = loi;
    this.truong = truong;
    this.cho = cho;
  }
}

const root = document.querySelector<HTMLElement>('[data-dd]');
if (root) {
  const cfg = JSON.parse(root.dataset.cfg || '{}') as Cfg;
  root.hidden = false;
  const $ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = root) => el.querySelector<T>(s)!;
  const $$ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = root) => [...el.querySelectorAll<T>(s)];
  const say = $('[data-dd-say]');
  const dlg = document.getElementById('dlg-dd-xoa') as HTMLDialogElement;

  let toi: { bietDanh: string | null; laQuanTri: boolean } | null = null;
  let chuDeHienTai: number | null = null;

  const fmtSo = (n: number) => n.toLocaleString('vi-VN');
  const fmtGio = (ms: number) =>
    new Date(ms).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const demKyTu = (s: string) => [...s].length;
  // Cùng bộ lọc với máy chủ (worker/dien-dan-logic.ts): ký tự vô hình/định dạng/điều khiển không được tính.
  const VO_HINH = /[\p{Cf}\p{Default_Ignorable_Code_Point}\p{Cc}\u3164\u115F\u1160\uFFA0\u2800\u180E\u{E0000}-\u{E007F}]/gu;
  const nhinThay = (s: string) => s.replace(VO_HINH, '').replace(/\s+/g, '');
  const coChuSo = (s: string) => /[\p{L}\p{N}]/u.test(s);
  /** Kiểm nhanh phía trình duyệt; máy chủ vẫn kiểm lại. Trả câu báo lỗi hoặc null. */
  function kiemNhanh(truong: 'tieuDe' | 'noiDung' | 'bietDanh', v: string): string | null {
    const ten = TEN_TRUONG[truong];
    if (!nhinThay(v)) return cauThieu(ten);
    if (truong !== 'noiDung' && !coChuSo(v)) return cauKhongCoChu(ten);
    if (truong === 'bietDanh' && v.normalize('NFKC').includes('@')) return CAU_A_CONG;
    return null;
  }
  const cauThieu = (ten: string) => `Bạn chưa nhập ${ten}. Khoảng trắng và ký tự vô hình không được tính.`;
  const cauKhongCoChu = (ten: string) => `${ten[0].toUpperCase() + ten.slice(1)} cần có ít nhất một chữ cái hoặc chữ số.`;
  const CAU_A_CONG = 'Biệt danh không được chứa dấu @ (để không lộ email).';
  const thongBao = (m: string) => {
    say.textContent = '';
    requestAnimationFrame(() => (say.textContent = m));
  };
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  // ---------- Gọi API ----------
  async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
    if (!navigator.onLine) throw new LoiTrang('loi-mang');
    let res: Response;
    try {
      res = await fetch('/api/dien-dan' + path, {
        method,
        headers: body === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
        credentials: 'same-origin',
        cache: 'no-store',
        // Phiên Access hết hạn thì Cloudflare chuyển hướng sang trang đăng nhập: coi là "chưa đăng nhập".
        redirect: 'manual',
      });
    } catch {
      throw new LoiTrang('loi-mang');
    }
    if (res.type === 'opaqueredirect' || res.status === 0) throw new LoiTrang('chua-dang-nhap');
    let data: Record<string, unknown> | null = null;
    if ((res.headers.get('content-type') || '').includes('application/json')) {
      try {
        data = (await res.json()) as Record<string, unknown>;
      } catch {
        data = null;
      }
    }
    const loi = typeof data?.loi === 'string' ? data.loi : '';
    if (res.ok && data) return data as T;
    if (res.status === 503 && loi === 'chua-cau-hinh') throw new LoiTrang('chua-mo');
    if (res.status === 401 || loi === 'chua-dang-nhap' || loi === 'jwt-khong-hop-le' || (res.status === 403 && !data)) throw new LoiTrang('chua-dang-nhap');
    if (res.status >= 500 || !data) throw new LoiThaoTac(res.status, 'tam-loi');
    const cho = Number(res.headers.get('retry-after')) || undefined;
    throw new LoiThaoTac(res.status, loi || 'tam-loi', typeof data.truong === 'string' ? data.truong : undefined, cho);
  }

  const TEN_TRUONG: Record<string, string> = { tieuDe: 'tiêu đề', noiDung: 'nội dung', bietDanh: 'biệt danh', trang: 'số trang' };
  const MAX: Record<string, number> = { tieuDe: cfg.tieuDe, noiDung: cfg.noiDung, bietDanh: cfg.bietDanh };
  function cauLoi(e: unknown): string {
    if (e instanceof LoiTrang) {
      if (e.tt === 'loi-mang') return 'Không gửi được vì không có mạng. Nội dung bạn viết vẫn còn trong ô; hãy thử lại khi có mạng.';
      return 'Không thực hiện được. Hãy tải lại trang.';
    }
    if (!(e instanceof LoiThaoTac)) return 'Có lỗi không mong muốn. Hãy thử lại.';
    const t = TEN_TRUONG[e.truong || ''] || 'nội dung';
    switch (e.loi) {
      case 'du-lieu-thieu': return cauThieu(t);
      case 'du-lieu-khong-co-chu': return cauKhongCoChu(t);
      case 'du-lieu-qua-dai': return `${t[0].toUpperCase() + t.slice(1)} dài quá, tối đa ${fmtSo(MAX[e.truong || ''] ?? cfg.noiDung)} ký tự.`;
      case 'du-lieu-sai': return e.truong === 'bietDanh' ? CAU_A_CONG : `${t[0].toUpperCase() + t.slice(1)} không hợp lệ.`;
      case 'con-bai': return 'Bạn còn bài trên diễn đàn. Hãy xóa bài trước, hoặc chọn xóa luôn mọi bài của bạn.';
      case 'biet-danh-trung': return 'Biệt danh này đã có người dùng. Hãy chọn biệt danh khác.';
      case 'can-biet-danh': return 'Bạn cần đặt biệt danh trước khi viết.';
      case 'qua-nhanh': {
        const phut = Math.max(1, Math.ceil((e.cho ?? 60) / 60));
        return `Bạn viết hơi nhanh: tối đa 10 bài trong 10 phút. Hãy thử lại sau khoảng ${phut} phút. Nội dung vẫn còn trong ô.`;
      }
      case 'khong-duoc-phep': return 'Bạn chỉ sửa hoặc xóa được bài của mình.';
      case 'khong-co': return 'Bài này không còn nữa (có thể đã bị xóa).';
      case 'chu-de-day': return 'Chủ đề này đã đủ số trả lời tối đa. Hãy mở một chủ đề mới.';
      case 'qua-lon': return 'Bài quá dài, hãy rút gọn.';
      case 'origin': return 'Yêu cầu bị từ chối vì không gửi từ trang tamlyhoc.fyi. Hãy mở diễn đàn tại https://tamlyhoc.fyi/dien-dan/.';
      case 'chi-nhan-json': case 'json': return 'Trình duyệt gửi dữ liệu sai dạng. Hãy tải lại trang.';
      default: return 'Diễn đàn đang tạm lỗi. Hãy thử lại sau ít phút; nội dung vẫn còn trong ô.';
    }
  }

  // ---------- Trạng thái trang ----------
  function hien(tt: TrangThai, dongFocus = false) {
    for (const s of $$('[data-dd-tt]')) s.hidden = s.dataset.ddTt !== tt;
    if (dongFocus) {
      const h = $(`[data-dd-tt="${tt}"] h2`);
      h?.focus();
    }
  }
  function xuLyLoiTrang(e: unknown): boolean {
    if (e instanceof LoiTrang) {
      hien(e.tt, true);
      return true;
    }
    return false;
  }

  /** Gắn đếm ký tự và xóa lỗi cũ khi gõ. */
  function ganDem(form: HTMLFormElement) {
    const ta = form.querySelector<HTMLTextAreaElement>('textarea');
    const dem = form.querySelector<HTMLElement>('[data-dd-dem]');
    const loi = form.querySelector<HTMLElement>('[data-dd-loi]');
    const capNhat = () => {
      if (ta && dem) dem.textContent = `${fmtSo(demKyTu(ta.value))}/${fmtSo(cfg.noiDung)} ký tự`;
    };
    form.addEventListener('input', () => {
      capNhat();
      if (loi) loi.textContent = '';
    });
    capNhat();
    return capNhat;
  }
  function baoLoi(form: HTMLElement, m: string) {
    const loi = form.querySelector<HTMLElement>('[data-dd-loi]');
    if (loi) loi.textContent = m;
  }
  /** Chạy một thao tác gửi: khóa nút trong lúc gửi, báo lỗi tại chỗ hoặc chuyển trạng thái trang. */
  async function gui(form: HTMLElement, fn: () => Promise<void>) {
    const nut = [...form.querySelectorAll<HTMLButtonElement>('button')];
    nut.forEach((b) => (b.disabled = true));
    baoLoi(form, '');
    try {
      await fn();
    } catch (e) {
      if (e instanceof LoiThaoTac && e.loi === 'can-biet-danh') moBietDanh(false);
      else if (e instanceof LoiTrang && e.tt !== 'loi-mang') xuLyLoiTrang(e);
      else baoLoi(form, cauLoi(e));
    } finally {
      nut.forEach((b) => (b.disabled = false));
    }
  }

  // ---------- Biệt danh ----------
  const formBd = $<HTMLFormElement>('[data-dd-form-bd]');
  const oBd = formBd.elements.namedItem('bietDanh') as HTMLInputElement;
  const huyBd = $<HTMLButtonElement>('[data-dd-bd-huy]');
  function moBietDanh(doi: boolean) {
    $('[data-dd-bd-h]').textContent = doi ? 'Đổi biệt danh' : 'Đặt biệt danh';
    $('[data-dd-bd-gt]').textContent = doi
      ? 'Biệt danh mới sẽ hiện ở mọi bài bạn đã viết và sẽ viết.'
      : 'Trước khi viết, hãy chọn một biệt danh. Mọi người trong diễn đàn sẽ thấy biệt danh này thay cho email của bạn.';
    oBd.value = toi?.bietDanh ?? '';
    huyBd.hidden = !doi;
    baoLoi(formBd, '');
    hien('biet-danh', true);
  }
  formBd.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const v = oBd.value.trim();
    const loiBd = kiemNhanh('bietDanh', v);
    if (loiBd) return baoLoi(formBd, loiBd);
    void gui(formBd, async () => {
      toi = await api<{ bietDanh: string; laQuanTri: boolean }>('PUT', '/toi', { bietDanh: v });
      veToi();
      hien('mo');
      thongBao('Đã lưu biệt danh ' + toi.bietDanh + '.');
      await dieuHuong(true);
    });
  });
  huyBd.addEventListener('click', () => {
    hien('mo');
    $('[data-dd-doi-bd]').focus();
  });
  $('[data-dd-doi-bd]').addEventListener('click', () => moBietDanh(true));
  function veToi() {
    $('[data-dd-ten]').textContent = toi?.bietDanh ?? '';
    $('[data-dd-qt]').hidden = !toi?.laQuanTri;
  }

  // ---------- Danh sách chủ đề ----------
  const viewDs = $('[data-dd-view="ds"]');
  const viewCd = $('[data-dd-view="cd"]');
  const list = $('[data-dd-list]');
  const formCd = $<HTMLFormElement>('[data-dd-form-cd]');
  const moViet = $<HTMLButtonElement>('[data-dd-mo-viet]');
  const capNhatDemCd = ganDem(formCd);
  function datMoViet(mo: boolean) {
    formCd.hidden = !mo;
    moViet.setAttribute('aria-expanded', String(mo));
    if (mo) (formCd.elements.namedItem('tieuDe') as HTMLInputElement).focus();
  }
  moViet.addEventListener('click', () => datMoViet(formCd.hidden !== false));
  $('[data-dd-dong-viet]').addEventListener('click', () => {
    datMoViet(false);
    moViet.focus();
  });
  formCd.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const tieuDe = (formCd.elements.namedItem('tieuDe') as HTMLInputElement).value;
    const noiDung = (formCd.elements.namedItem('noiDung') as HTMLTextAreaElement).value;
    const loiCd = kiemNhanh('tieuDe', tieuDe) ?? kiemNhanh('noiDung', noiDung);
    if (loiCd) return baoLoi(formCd, loiCd);
    void gui(formCd, async () => {
      const r = await api<{ id: number }>('POST', '/chu-de', { tieuDe, noiDung });
      formCd.reset();
      capNhatDemCd();
      datMoViet(false);
      thongBao('Đã đăng chủ đề.');
      location.hash = 'chu-de-' + r.id;
    });
  });

  function trangTuHash(): { cd: number | null; trang: number } {
    const h = location.hash.slice(1);
    const m1 = /^chu-de-([1-9][0-9]{0,9})$/.exec(h);
    if (m1) return { cd: Number(m1[1]), trang: 1 };
    const m2 = /^trang-([1-9][0-9]{0,5})$/.exec(h);
    return { cd: null, trang: m2 ? Number(m2[1]) : 1 };
  }

  async function veDanhSach(trang: number, focus: boolean) {
    const r = await api<{ chuDe: ChuDe[]; trang: number; soTrang: number; tong: number; laQuanTri: boolean }>('GET', '/chu-de?trang=' + trang);
    chuDeHienTai = null;
    viewCd.hidden = true;
    viewDs.hidden = false;
    list.replaceChildren();
    for (const c of r.chuDe) {
      const li = el('li', 'dd-muc');
      const a = el('a', 'dd-tieu-de', c.tieuDe);
      a.href = '#chu-de-' + c.id;
      const meta = el('p', 'dd-meta');
      meta.textContent = `${c.tacGia ?? 'Người dùng chưa đặt biệt danh'} · ${fmtGio(c.tao)} · ${fmtSo(c.soTraLoi)} trả lời${c.cuaToi ? ' · bài của bạn' : ''}`;
      li.append(a, meta);
      list.append(li);
    }
    $('[data-dd-tong]').textContent = r.tong === 0 ? 'Chưa có chủ đề nào. Hãy mở chủ đề đầu tiên.' : `Có ${fmtSo(r.tong)} chủ đề, mới nhất ở trên.`;
    const pt = $('[data-dd-phan-trang]');
    pt.hidden = r.soTrang <= 1;
    const truoc = $<HTMLAnchorElement>('[data-dd-truoc]');
    const sau = $<HTMLAnchorElement>('[data-dd-sau]');
    truoc.hidden = r.trang <= 1;
    sau.hidden = r.trang >= r.soTrang;
    truoc.href = '#trang-' + (r.trang - 1);
    sau.href = '#trang-' + (r.trang + 1);
    $('[data-dd-so-trang]').textContent = `Trang ${fmtSo(r.trang)}/${fmtSo(r.soTrang)}`;
    if (focus) $('#dd-ds-h').focus();
  }

  // ---------- Một chủ đề ----------
  const vungCd = $('[data-dd-cd]');
  const listTl = $('[data-dd-tl]');
  const formTl = $<HTMLFormElement>('[data-dd-form-tl]');
  const capNhatDemTl = ganDem(formTl);
  formTl.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const ta = formTl.elements.namedItem('noiDung') as HTMLTextAreaElement;
    const loiTl = kiemNhanh('noiDung', ta.value);
    if (loiTl) return baoLoi(formTl, loiTl);
    const id = chuDeHienTai;
    if (id === null) return;
    void gui(formTl, async () => {
      const r = await api<{ id: number }>('POST', `/chu-de/${id}/tra-loi`, { noiDung: ta.value });
      formTl.reset();
      capNhatDemTl();
      await veChuDe(id, false);
      thongBao('Đã gửi trả lời.');
      document.getElementById('tl-' + r.id)?.focus();
    });
  });

  function nutHanhDong(bai: { cuaToi: boolean }, sua: () => void, xoa: () => void): HTMLElement | null {
    const coXoa = bai.cuaToi || !!toi?.laQuanTri;
    if (!bai.cuaToi && !coXoa) return null;
    const row = el('div', 'btn-row dd-nut');
    if (bai.cuaToi) {
      const b = el('button', 'btn secondary', 'Sửa');
      b.type = 'button';
      b.addEventListener('click', sua);
      row.append(b);
    }
    if (coXoa) {
      const b = el('button', 'btn secondary dd-xoa', bai.cuaToi ? 'Xóa' : 'Xóa (quản trị)');
      b.type = 'button';
      b.addEventListener('click', xoa);
      row.append(b);
    }
    return row;
  }

  function metaBai(b: { tacGia: string | null; tao: number; sua: number | null; cuaToi: boolean }) {
    const p = el('p', 'dd-meta');
    p.textContent = `${b.tacGia ?? 'Người dùng chưa đặt biệt danh'} · ${fmtGio(b.tao)}${b.sua ? ' · đã sửa ' + fmtGio(b.sua) : ''}${b.cuaToi ? ' · bài của bạn' : ''}`;
    return p;
  }

  /** Biểu mẫu sửa tại chỗ (có lời nhắc E5). */
  function formSua(coTieuDe: boolean, tieuDe: string, noiDung: string, luu: (t: string, n: string) => Promise<void>, huy: () => void) {
    const f = el('form', 'dd-form dd-form-sua');
    f.noValidate = true;
    f.autocomplete = 'off';
    const uid = 'sua-' + Math.random().toString(36).slice(2, 8);
    let oT: HTMLInputElement | null = null;
    if (coTieuDe) {
      const d = el('div', 'field');
      const l = el('label', undefined, `Tiêu đề (tối đa ${cfg.tieuDe} ký tự)`);
      l.htmlFor = uid + '-t';
      oT = el('input');
      oT.type = 'text';
      oT.id = uid + '-t';
      oT.maxLength = cfg.tieuDe;
      oT.value = tieuDe;
      d.append(l, oT);
      f.append(d);
    }
    const d = el('div', 'field');
    const l = el('label', undefined, 'Nội dung');
    l.htmlFor = uid + '-n';
    const nhac = el('p', 'dd-nhac', cfg.nhac);
    nhac.id = uid + '-nhac';
    const ta = el('textarea');
    ta.id = uid + '-n';
    ta.rows = 6;
    ta.maxLength = cfg.noiDung;
    ta.value = noiDung;
    const dem = el('p', 'hint');
    dem.id = uid + '-dem';
    dem.dataset.ddDem = '';
    ta.setAttribute('aria-describedby', `${nhac.id} ${dem.id}`);
    d.append(l, nhac, ta, dem);
    const loi = el('p', 'dd-loi');
    loi.dataset.ddLoi = '';
    loi.setAttribute('role', 'alert');
    const row = el('div', 'btn-row');
    const bL = el('button', 'btn', 'Lưu thay đổi');
    bL.type = 'submit';
    const bH = el('button', 'btn secondary', 'Hủy sửa');
    bH.type = 'button';
    bH.addEventListener('click', huy);
    row.append(bL, bH);
    f.append(d, loi, row);
    ganDem(f);
    f.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const loiSua = (oT ? kiemNhanh('tieuDe', oT.value) : null) ?? kiemNhanh('noiDung', ta.value);
      if (loiSua) return baoLoi(f, loiSua);
      void gui(f, () => luu(oT?.value ?? '', ta.value));
    });
    requestAnimationFrame(() => (oT ?? ta).focus());
    return f;
  }

  async function veChuDe(id: number, focus: boolean) {
    const r = await api<{ chuDe: ChuDe & { noiDung: string }; traLoi: TraLoi[]; laQuanTri: boolean }>('GET', '/chu-de/' + id);
    chuDeHienTai = id;
    viewDs.hidden = true;
    viewCd.hidden = false;
    const c = r.chuDe;

    const art = el('article', 'dd-bai dd-bai-chinh');
    const h = el('h2', 'dd-tieu-de-cd', c.tieuDe);
    h.id = 'dd-cd-h';
    h.tabIndex = -1;
    const nd = el('div', 'dd-noi-dung', c.noiDung);
    art.append(h, metaBai(c), nd);
    const nut = nutHanhDong(
      c,
      () => {
        art.replaceChildren(
          formSua(true, c.tieuDe, c.noiDung, async (t, n) => {
            await api('PATCH', '/chu-de/' + id, { tieuDe: t, noiDung: n });
            await veChuDe(id, true);
            thongBao('Đã lưu thay đổi.');
          }, () => void veChuDe(id, true)),
        );
      },
      () => moXoa('cd', id, c.cuaToi, c.tieuDe),
    );
    if (nut) art.append(nut);
    vungCd.replaceChildren(art);
    document.title = `${c.tieuDe} | Diễn đàn | Tâm lý học tự học`;

    $('[data-dd-tl-h]').textContent = r.traLoi.length ? `Trả lời (${fmtSo(r.traLoi.length)})` : 'Chưa có trả lời';
    listTl.replaceChildren();
    for (const t of r.traLoi) {
      const li = el('li', 'dd-bai');
      li.id = 'tl-' + t.id;
      li.tabIndex = -1;
      const veLai = () => {
        li.replaceChildren(metaBai(t), el('div', 'dd-noi-dung', t.noiDung));
        const n = nutHanhDong(
          t,
          () => {
            li.replaceChildren(
              metaBai(t),
              formSua(false, '', t.noiDung, async (_t, n2) => {
                await api('PATCH', '/tra-loi/' + t.id, { noiDung: n2 });
                await veChuDe(id, false);
                thongBao('Đã lưu thay đổi.');
                document.getElementById('tl-' + t.id)?.focus();
              }, () => {
                veLai();
                li.focus();
              }),
            );
          },
          () => moXoa('tl', t.id, t.cuaToi, 'trả lời này'),
        );
        if (n) li.append(n);
      };
      veLai();
      listTl.append(li);
    }
    if (focus) h.focus();
  }

  // ---------- Xóa (có xác nhận) ----------
  let canXoa: { loai: 'cd' | 'tl'; id: number } | null = null;
  let xoaTu: HTMLElement | null = null;
  function moXoa(loai: 'cd' | 'tl', id: number, cuaToi: boolean, ten: string) {
    canXoa = { loai, id };
    xoaTu = document.activeElement as HTMLElement | null;
    const gt = $('[data-dd-xoa-gt]', dlg);
    const phan = loai === 'cd' ? `Chủ đề "${ten}" và mọi trả lời trong đó` : 'Trả lời này';
    gt.textContent = `${phan} sẽ bị xóa hẳn khỏi máy chủ, không khôi phục được.${cuaToi ? '' : ' Đây là bài của người khác; bạn đang xóa với quyền quản trị.'}`;
    $('[data-dd-xoa-loi]', dlg).textContent = '';
    dlg.showModal();
    $<HTMLButtonElement>('[data-dd-xoa-khong]', dlg).focus();
  }
  $('[data-dd-xoa-khong]', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => {
    if (canXoa && xoaTu?.isConnected) xoaTu.focus();
    canXoa = null;
  });
  $('[data-dd-xoa-co]', dlg).addEventListener('click', async () => {
    if (!canXoa) return;
    const { loai, id } = canXoa;
    const loiEl = $('[data-dd-xoa-loi]', dlg);
    const nut = $$<HTMLButtonElement>('button', dlg);
    nut.forEach((b) => (b.disabled = true));
    try {
      await api('DELETE', (loai === 'cd' ? '/chu-de/' : '/tra-loi/') + id);
      canXoa = null;
      dlg.close();
      if (loai === 'cd') {
        thongBao('Đã xóa chủ đề.');
        veDs();
      } else {
        await veChuDe(chuDeHienTai ?? 0, false);
        thongBao('Đã xóa trả lời.');
        $('[data-dd-tl-h]').setAttribute('tabindex', '-1');
        $('[data-dd-tl-h]').focus();
      }
    } catch (e) {
      if (e instanceof LoiTrang && e.tt !== 'loi-mang') {
        dlg.close();
        xuLyLoiTrang(e);
      } else loiEl.textContent = cauLoi(e);
    } finally {
      nut.forEach((b) => (b.disabled = false));
    }
  });

  // ---------- Xóa hồ sơ của mình (có xác nhận) ----------
  const dlgHs = document.getElementById('dlg-dd-xoa-hs') as HTMLDialogElement;
  const nutHsCo = $<HTMLButtonElement>('[data-dd-hs-co]', dlgHs);
  const nutHsCaBai = $<HTMLButtonElement>('[data-dd-hs-ca-bai]', dlgHs);
  const loiHs = $('[data-dd-hs-loi]', dlgHs);
  const nutMoHs = $<HTMLButtonElement>('[data-dd-xoa-hs]');
  let daXoaHs = false;
  nutMoHs.addEventListener('click', () => {
    daXoaHs = false;
    loiHs.textContent = '';
    nutHsCo.hidden = false;
    nutHsCaBai.hidden = true;
    dlgHs.showModal();
    $<HTMLButtonElement>('[data-dd-hs-khong]', dlgHs).focus();
  });
  $('[data-dd-hs-khong]', dlgHs).addEventListener('click', () => dlgHs.close());
  dlgHs.addEventListener('close', () => {
    if (!daXoaHs && nutMoHs.isConnected && !nutMoHs.closest('[hidden]')) nutMoHs.focus();
  });
  async function xoaHoSo(xoaBai: boolean) {
    const nut = $$<HTMLButtonElement>('button', dlgHs);
    nut.forEach((b) => (b.disabled = true));
    loiHs.textContent = '';
    try {
      const r = await api<{ daXoa: { chuDe: number; traLoi: number } }>('DELETE', '/toi' + (xoaBai ? '?xoaBai=1' : ''));
      daXoaHs = true;
      dlgHs.close();
      toi = { bietDanh: null, laQuanTri: !!toi?.laQuanTri };
      veToi();
      moBietDanh(false);
      const bai = r.daXoa.chuDe + r.daXoa.traLoi > 0 ? ` cùng ${fmtSo(r.daXoa.chuDe)} chủ đề và ${fmtSo(r.daXoa.traLoi)} trả lời của bạn` : '';
      const m = `Đã xóa hồ sơ của bạn khỏi diễn đàn${bai}. Máy chủ không còn biệt danh hay email của bạn. Nếu muốn viết lại, hãy đặt biệt danh mới; nếu không, bạn chỉ cần đóng trang.`;
      $('[data-dd-bd-gt]').textContent = m;
      thongBao(m);
    } catch (e) {
      if (e instanceof LoiThaoTac && e.loi === 'con-bai') {
        loiHs.textContent =
          'Bạn còn bài trên diễn đàn. Hãy đóng hộp này và xóa bài trước, hoặc bấm "Xóa hồ sơ và mọi bài của tôi": mọi chủ đề bạn mở (kèm mọi trả lời trong đó, kể cả của người khác) và mọi trả lời bạn viết sẽ bị xóa hẳn, không khôi phục được.';
        nutHsCo.hidden = true;
        nutHsCaBai.hidden = false;
        $<HTMLButtonElement>('[data-dd-hs-khong]', dlgHs).focus();
      } else if (e instanceof LoiTrang && e.tt !== 'loi-mang') {
        dlgHs.close();
        xuLyLoiTrang(e);
      } else loiHs.textContent = cauLoi(e);
    } finally {
      nut.forEach((b) => (b.disabled = false));
    }
  }
  nutHsCo.addEventListener('click', () => void xoaHoSo(false));
  nutHsCaBai.addEventListener('click', () => void xoaHoSo(true));

  // ---------- Điều hướng theo #hash ----------
  async function dieuHuong(focus: boolean) {
    const { cd, trang } = trangTuHash();
    try {
      if (cd !== null) await veChuDe(cd, focus);
      else {
        document.title = 'Diễn đàn | Tâm lý học tự học';
        await veDanhSach(trang, focus);
      }
    } catch (e) {
      if (xuLyLoiTrang(e)) return;
      if (e instanceof LoiThaoTac && e.loi === 'khong-co') {
        thongBao('Chủ đề này không còn nữa.');
        veDs();
        return;
      }
      hien('loi', true);
    }
  }
  /** Về danh sách chủ đề (trang 1). */
  function veDs() {
    if (location.hash && location.hash !== '#') location.hash = '';
    else void dieuHuong(true);
  }
  window.addEventListener('hashchange', () => {
    if (toi?.bietDanh && $('[data-dd-tt="mo"]').hidden === false) void dieuHuong(true);
  });
  $('[data-dd-ve]').addEventListener('click', (ev) => {
    ev.preventDefault();
    veDs();
  });

  // ---------- Khởi động ----------
  async function batDau() {
    hien('dang-tai');
    try {
      toi = await api<{ bietDanh: string | null; laQuanTri: boolean }>('GET', '/toi');
    } catch (e) {
      if (!xuLyLoiTrang(e)) hien('loi', true);
      return;
    }
    veToi();
    if (!toi.bietDanh) {
      moBietDanh(false);
      return;
    }
    hien('mo');
    await dieuHuong(false);
  }
  for (const b of $$('[data-dd-thu-lai]')) b.addEventListener('click', () => void batDau());
  $('[data-dd-tai-lai]').addEventListener('click', () => location.reload());
  window.addEventListener('online', () => {
    if (!$('[data-dd-tt="loi-mang"]').hidden) void batDau();
  });
  void batDau();
}
