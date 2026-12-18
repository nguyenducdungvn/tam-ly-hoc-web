// Thẻ ghi nhớ có lịch ôn Leitner (thành phần src/components/hoc/TheGhiNho.astro).
// Lưu trong trình duyệt (khóa "tlh:the"), không gửi gì lên máy chủ.
import { homNay, ngayVN, type TheTrangThai } from '../../lib/hoc/kho';
import { cham, chenLai, taoPhien, thongKe, KHOANG_NGAY } from '../../lib/hoc/leitner';
import { baoLoiLuu, cauLoiLuu, docThe, ghiThe } from './luu';

function khoiDong(root: HTMLElement) {
  const course = root.dataset.course!;
  // Phần điều khiển ở trên thẻ (chủ đề, chế độ, thống kê) và ở dưới thẻ (Lật thẻ, Nhớ / Chưa nhớ...).
  const uis = Array.from(root.querySelectorAll<HTMLElement>('[data-the-ui]'));
  const deck = root.querySelector<HTMLElement>('[data-deck]')!;
  const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-card]'));
  const byId = new Map(cards.map((c) => [c.dataset.id!, c]));
  const sel = root.querySelector<HTMLSelectElement>('[data-the-topic]')!;
  const say = root.querySelector<HTMLElement>('[data-the-say]')!;
  const dueEl = root.querySelector<HTMLElement>('[data-the-due]')!;
  const info = root.querySelector<HTMLElement>('[data-the-info]')!;
  const infoXem = root.querySelector<HTMLElement>('[data-the-info-xem]')!;
  const grade = root.querySelector<HTMLElement>('[data-the-grade]')!;
  const flipRow = root.querySelector<HTMLElement>('[data-the-flip-row]')!;
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-panel]'));
  const modeBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-mode]'));
  uis.forEach((u) => (u.hidden = false));
  deck.classList.add('deck-on');

  let tt: Record<string, TheTrangThai> = docThe()[course] ?? {};
  let mode: 'on' | 'xem' = 'on';
  let hang: string[] = []; // hàng đợi phiên ôn
  let xem: HTMLElement[] = []; // thứ tự ở chế độ xem tất cả
  let i = 0;
  let today = homNay();

  const idsLoc = () => cards.filter((c) => !sel.value || c.dataset.topic === sel.value).map((c) => c.dataset.id!);
  const details = (c: HTMLElement) => c.querySelector('details')!;

  const loiEl = root.querySelector<HTMLElement>('[data-the-loi]')!;
  /** Lưu lịch ôn; trả về false nếu không lưu được (đã báo lỗi nhìn thấy được). */
  function luu(): boolean {
    const all = docThe();
    all[course] = tt;
    if (ghiThe(all)) {
      loiEl.hidden = true;
      return true;
    }
    loiEl.textContent = cauLoiLuu('lịch ôn thẻ');
    loiEl.hidden = false;
    baoLoiLuu('lịch ôn thẻ');
    return false;
  }

  function moTaHop(id: string) {
    const st = tt[id];
    if (!st) return 'Thẻ mới, chưa ôn lần nào.';
    return st.d <= today ? `Đang ở hộp ${st.b}, đến hạn ôn hôm nay.` : `Đang ở hộp ${st.b}, ôn lại ngày ${ngayVN(st.d)}.`;
  }

  function thongKeVe() {
    today = homNay();
    const ids = idsLoc();
    const k = thongKe(ids, tt, today);
    const pham = sel.value ? ' của chủ đề này' : '';
    dueEl.textContent = `Hôm nay có ${k.denHan} thẻ đến hạn${pham}${k.moi ? ` (gồm ${k.moi} thẻ mới)` : ''}, trên tổng ${ids.length} thẻ.`;
    root.querySelector<HTMLElement>('[data-hop-n="0"]')!.textContent = String(k.moi);
    k.hop.forEach((n, j) => (root.querySelector<HTMLElement>(`[data-hop-n="${j + 1}"]`)!.textContent = String(n)));
    return k;
  }

  function anTatCa() {
    cards.forEach((c) => {
      c.hidden = true;
      details(c).open = false;
    });
  }

  function veOn() {
    anTatCa();
    grade.hidden = true;
    flipRow.hidden = false;
    const k = thongKeVe();
    if (!hang.length) {
      flipRow.hidden = true;
      info.textContent = k.ke
        ? `Bạn đã ôn hết thẻ đến hạn${sel.value ? ' của chủ đề này' : ''}. Thẻ tiếp theo đến hạn ngày ${ngayVN(k.ke)}.`
        : `Không còn thẻ nào đến hạn${sel.value ? ' trong chủ đề này' : ''}.`;
      return;
    }
    const c = byId.get(hang[0])!;
    c.hidden = false;
    const hop = c.querySelector<HTMLElement>('[data-hop]')!;
    hop.hidden = false;
    hop.textContent = moTaHop(hang[0]);
    info.textContent = `Còn ${hang.length} thẻ trong lượt ôn này.`;
    capNhatLat();
  }

  function veXem() {
    anTatCa();
    thongKeVe();
    if (!xem.length) { infoXem.textContent = 'Không có thẻ.'; return; }
    const c = xem[i];
    c.hidden = false;
    const hop = c.querySelector<HTMLElement>('[data-hop]')!;
    hop.hidden = false;
    hop.textContent = moTaHop(c.dataset.id!);
    infoXem.textContent = `Thẻ ${i + 1}/${xem.length}`;
    capNhatLat();
  }

  function the(): HTMLElement | undefined {
    return mode === 'on' ? (hang.length ? byId.get(hang[0]) : undefined) : xem[i];
  }
  function capNhatLat() {
    const c = the();
    const open = !!c && details(c).open;
    root.querySelectorAll<HTMLButtonElement>('[data-act="flip"]').forEach((b) => {
      b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? 'Úp thẻ' : 'Lật thẻ';
    });
    if (mode === 'on') grade.hidden = !open || !hang.length;
  }

  function batDauOn() {
    hang = taoPhien(idsLoc(), tt, homNay());
    veOn();
  }
  function batDauXem(xao: boolean) {
    const t = sel.value;
    xem = cards.filter((c) => !t || c.dataset.topic === t);
    if (xao) {
      for (let k = xem.length - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        [xem[k], xem[j]] = [xem[j], xem[k]];
      }
    }
    i = 0;
    veXem();
  }
  function doiCheDo(m: 'on' | 'xem') {
    mode = m;
    modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    panels.forEach((p) => (p.hidden = p.dataset.panel !== m));
    if (m === 'on') batDauOn();
    else batDauXem(false);
  }

  function danhGia(nho: boolean) {
    const id = hang[0];
    if (!id) return;
    const st = cham(tt[id], nho, today);
    tt = { ...tt, [id]: st };
    const daLuu = luu();
    hang = nho ? hang.slice(1) : chenLai(hang.slice(1), id);
    let m = nho
      ? `Đã lên hộp ${st.b}, ôn lại ${KHOANG_NGAY[st.b - 1] === 0 ? 'hôm nay' : `sau ${KHOANG_NGAY[st.b - 1]} ngày (ngày ${ngayVN(st.d)})`}.`
      : 'Đã đưa về hộp 1. Thẻ này sẽ quay lại sau vài thẻ khác.';
    veOn();
    m += hang.length ? ` Còn ${hang.length} thẻ.` : ` ${info.textContent}`;
    if (!daLuu) m = `${loiEl.textContent} ${m}`;
    say.textContent = m;
    const flip = flipRow.querySelector<HTMLButtonElement>('[data-act="flip"]')!;
    if (hang.length) flip.focus();
    else dueEl.focus();
  }

  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b || !uis.some((u) => u.contains(b))) return;
    if (b.dataset.mode) { doiCheDo(b.dataset.mode as 'on' | 'xem'); return; }
    const act = b.dataset.act;
    if (act === 'flip') {
      const c = the();
      if (!c) return;
      const d = details(c);
      d.open = !d.open; // sự kiện "toggle" sẽ gọi capNhatLat()
      if (mode === 'on' && d.open) say.textContent = 'Đã lật thẻ. Bạn nhớ đúng không? Chọn "Nhớ" hoặc "Chưa nhớ".';
    } else if (act === 'nho') danhGia(true);
    else if (act === 'chua') danhGia(false);
    else if (mode === 'xem' && xem.length) {
      if (act === 'next') { i = (i + 1) % xem.length; veXem(); }
      else if (act === 'prev') { i = (i - 1 + xem.length) % xem.length; veXem(); }
      else if (act === 'shuffle') { batDauXem(true); say.textContent = 'Đã xáo trộn thẻ.'; }
    }
  });
  // Người học có thể bấm thẳng vào mặt trước thẻ để lật.
  cards.forEach((c) => details(c).addEventListener('toggle', capNhatLat));
  sel.addEventListener('change', () => (mode === 'on' ? batDauOn() : batDauXem(false)));
  // Quay lại tab sau nửa đêm: tính lại thẻ đến hạn.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && homNay() !== today && mode === 'on') batDauOn();
  });
  dueEl.tabIndex = -1;
  doiCheDo('on');
}

document.querySelectorAll<HTMLElement>('[data-the]').forEach(khoiDong);
