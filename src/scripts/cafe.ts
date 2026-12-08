// Logic "Mời cà phê" (SPEC 13d). Chạy hoàn toàn trong trình duyệt; không gọi dịch vụ ngoài.
import { readBai, writeBai, readCafe, writeCafe } from './bai-store';
import { buildVietQR } from '../lib/vietqr';

interface Acc { nganHang: string; bin: string; soTaiKhoan: string; chuTaiKhoan: string }
const root = document.querySelector<HTMLElement>('[data-cafe]');
if (root) init(root);

function init(root: HTMLElement) {
  const cfg = JSON.parse(root.querySelector('[data-cafe-cfg]')!.textContent || '{}') as {
    taiKhoan: Acc[]; noiDungCK: string; tienToiThieu: number; tienToiDa: number;
  };
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const bai = root.dataset.bai!;
  const btn = $('[data-bai-btn]');
  const mark = $('[data-mark]');
  const status = $('[data-cafe-status]');
  const rate = $('[data-rate]');
  const invite = $('[data-invite]');
  const err = $('[data-err]');
  const khac = $<HTMLInputElement>('[data-khac]');
  const custom = $('[data-custom]');
  const accSel = $<HTMLSelectElement>('[data-acc]');
  const qrWrap = $('[data-qr-wrap]');
  const fmt = (n: number) => n.toLocaleString('vi-VN');
  let list = readBai();
  let cafe = readCafe();
  let payload = '';
  const say = (m: string) => { status.textContent = m; };

  root.hidden = false;

  const radios = (name: string) => Array.from(root.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`));

  function render(msg?: string) {
    const done = list.includes(bai);
    btn.setAttribute('aria-pressed', String(done));
    mark.textContent = done ? '✓' : '○';
    const enough = list.length >= 3;
    rate.hidden = !enough;
    radios('cafe-sao').forEach((r) => (r.checked = Number(r.value) === cafe.rating));
    const suppressed = cafe.never || Date.now() < cafe.later;
    const canInvite = enough && cafe.rating >= 4 && !suppressed && cfg.taiKhoan.length > 0;
    invite.hidden = !canInvite;
    if (canInvite) setupAccounts();
    if (msg) say(msg);
  }

  function setupAccounts() {
    if (accSel.options.length === cfg.taiKhoan.length) return;
    accSel.replaceChildren(...cfg.taiKhoan.map((a, i) => new Option(`${a.nganHang} - ${a.chuTaiKhoan}`, String(i))));
    $('[data-acc-pick]').hidden = cfg.taiKhoan.length < 2;
  }

  btn.addEventListener('click', () => {
    const done = list.includes(bai);
    list = done ? list.filter((x) => x !== bai) : [...list, bai];
    writeBai(list);
    const n = list.length;
    render(done ? 'Đã bỏ đánh dấu bài này.' : n >= 3 ? `Đã đánh dấu. Bạn đã học xong ${n} bài. Mời bạn chấm sao cho chương trình bên dưới.` : `Đã đánh dấu. Bạn đã học xong ${n} bài.`);
  });

  root.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name === 'cafe-sao') {
      cafe = { ...readCafe(), rating: Number(t.value) };
      writeCafe(cafe);
      const canInvite = cafe.rating >= 4 && cfg.taiKhoan.length > 0 && !(cafe.never || Date.now() < cafe.later);
      render(
        cafe.rating <= 3
          ? `Cảm ơn bạn đã chấm ${cafe.rating} sao và đã góp ý. Chương trình sẽ còn được cải thiện.`
          : canInvite
            ? `Cảm ơn bạn đã chấm ${cafe.rating} sao! Bên dưới có lời mời tự nguyện.`
            : `Cảm ơn bạn đã chấm ${cafe.rating} sao!`,
      );
    } else if (t.name === 'cafe-tien') {
      custom.hidden = t.value !== 'khac';
      if (t.value === 'khac') khac.focus();
      update();
    } else if (t.id === "cafe-tk") update();
  });

  khac.addEventListener('input', () => {
    const raw = khac.value;
    if (/^[0-9. ]*$/.test(raw)) {
      const d = raw.replace(/\D/g, '').replace(/^0+/, '');
      if (d.length <= 12) khac.value = d ? fmt(Number(d)) : '';
    }
    update();
  });

  function amount(): { v: number } | { e: string } | null {
    const sel = radios('cafe-tien').find((r) => r.checked);
    if (!sel) return null;
    if (sel.value !== 'khac') return { v: Number(sel.value) };
    const raw = khac.value.trim();
    if (!raw) return { e: 'Hãy nhập số tiền.' };
    if (!/^[0-9. ]+$/.test(raw)) return { e: 'Chỉ nhập chữ số nguyên (có thể có dấu chấm ngăn hàng nghìn), không nhập chữ, dấu phẩy hay số lẻ.' };
    const v = Number(raw.replace(/\D/g, ''));
    if (v < cfg.tienToiThieu) return { e: `Số tiền tối thiểu là ${fmt(cfg.tienToiThieu)} đồng.` };
    if (v > cfg.tienToiDa) return { e: `Số tiền tối đa là ${fmt(cfg.tienToiDa)} đồng.` };
    return { v };
  }

  let seq = 0;
  async function update() {
    const a = amount();
    const my = ++seq;
    err.textContent = '';
    khac.removeAttribute('aria-invalid');
    if (!a || 'e' in a) {
      qrWrap.hidden = true;
      payload = '';
      if (a && 'e' in a) {
        khac.setAttribute('aria-invalid', 'true');
        if (khac.value) err.textContent = a.e;
      }
      return;
    }
    const acc = cfg.taiKhoan[Number(accSel.value) || 0];
    if (!acc) return;
    payload = buildVietQR(acc.bin, acc.soTaiKhoan, a.v, cfg.noiDungCK);
    const qr = await import('../lib/qr-draw');
    if (my !== seq) return;
    $('[data-qr]').innerHTML = qr.toSvg(payload);
    $('[data-qr]').setAttribute('data-payload', payload);
    const set = (k: string, v: string) => ($(`[data-i="${k}"]`).textContent = v);
    set('chu', acc.chuTaiKhoan); set('bank', acc.nganHang); set('so', acc.soTaiKhoan); set('tien', `${fmt(a.v)} đồng`); set('nd', cfg.noiDungCK);
    qrWrap.hidden = false;
    say(`Đã tạo mã QR cho ${fmt(a.v)} đồng.`);
  }

  root.addEventListener('click', async (e) => {
    const t = (e.target as HTMLElement).closest('button');
    if (!t) return;
    if (t.hasAttribute('data-later')) {
      cafe = { ...readCafe(), later: Date.now() + 30 * 86400000 };
      writeCafe(cafe);
      render('Đã ẩn lời mời trong 30 ngày. Cảm ơn bạn đã ghé học.');
    } else if (t.hasAttribute('data-never')) {
      cafe = { ...readCafe(), never: true };
      writeCafe(cafe);
      render('Sẽ không hiện lời mời nữa. Cảm ơn bạn đã ghé học.');
    } else if (t.dataset.copy) {
      const text = $(`[data-i="${t.dataset.copy}"]`).textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        say(t.dataset.copy === 'so' ? 'Đã sao chép số tài khoản.' : 'Đã sao chép nội dung chuyển khoản.');
      } catch {
        say('Không sao chép tự động được. Bạn hãy chọn và chép chữ hiển thị.');
      }
    } else if (t.hasAttribute('data-dl') && payload) {
      const qr = await import('../lib/qr-draw');
      qr.toPngBlob(payload).then((blob) => {
        if (!blob) return say('Không tạo được ảnh. Bạn có thể chụp màn hình mã QR.');
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'tamlyhoc-qr-cafe.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        say('Đã tạo ảnh QR trên máy bạn.');
      });
    }
  });

  render();
}
