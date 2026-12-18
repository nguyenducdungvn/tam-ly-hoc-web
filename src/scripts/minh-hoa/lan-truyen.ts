import { $, $$, reduced } from './util';
import { taoMang, lanTruyen, XAC_SUAT, SO_NGUOI, type KetQua } from '../../lib/lan-truyen-mo-phong';

// Tin đồn lan qua mạng người giả (Học phần 6, bài 4). Lượt đầu (hạt cố định, công tắc tắt) đã vẽ lúc build.
// Công tắc: chạy lại cùng hạt giống với xác suất chia sẻ thấp hơn. "Chạy lại": hạt giống + 1.
// Hiện theo từng vòng (tắt khi giảm chuyển động). Đang chạy: cờ busy + aria-disabled trên hai nút, không dùng disabled.
$$<HTMLElement>(document, '[data-mh-lt]').forEach((root) => {
  const ct = $<HTMLButtonElement>(root, '[data-lt-ct]');
  const nut = $<HTMLButtonElement>(root, '[data-lt-nut]');
  const so = $<HTMLElement>(root, '[data-lt-so]');
  const ds = $<HTMLOListElement>(root, '[data-lt-ds]');
  const m = taoMang(Number(root.dataset.hatMang));
  const goc = Number(root.dataset.goc);
  const nodes = $$<SVGGElement>(root, '[data-n]');
  const canh = $$<SVGLineElement>(root, '[data-c]');
  let hat = Number(root.dataset.hat), luot = 1, bat = false, busy = false;
  root.classList.add('js');
  $$<HTMLElement>(root, '[data-chi-js]').forEach((el) => (el.hidden = false));

  const veDen = (kq: KetQua, v: number) => {
    nodes.forEach((g) => {
      const i = Number(g.dataset.n), r = kq.vong[i];
      const nhan = r >= 0 && r <= v;
      g.classList.toggle('nhan', nhan);
      g.classList.toggle('chia', nhan && kq.chiaSe[i] && r < v);
    });
    canh.forEach((l) => {
      const [a, b] = l.dataset.c!.split('-').map(Number);
      const ra = kq.vong[a], rb = kq.vong[b];
      const qua = (x: number, rx: number, ry: number) => kq.chiaSe[x] && rx >= 0 && ry === rx + 1 && ry <= v;
      l.classList.toggle('di', qua(a, ra, rb) || qua(b, rb, ra));
    });
  };
  const ghiDs = (kq: KetQua, v: number) => {
    ds.replaceChildren(...kq.congDon.slice(1, v + 1).map((s, k) => {
      const li = document.createElement('li');
      li.textContent = `Sau vòng ${k + 1}: ${s} người`;
      return li;
    }));
  };
  const ban = (b: boolean) => {
    busy = b;
    [ct, nut].forEach((el) => (b ? el.setAttribute('aria-disabled', 'true') : el.removeAttribute('aria-disabled')));
  };

  const chay = () => {
    const kq = lanTruyen(m, hat, bat ? XAC_SUAT.kiemTra : XAC_SUAT.thuong, goc);
    const soVong = kq.congDon.length - 1;
    const tong = kq.congDon[soVong];
    const soChia = kq.chiaSe.filter(Boolean).length;
    const nhan = `Lượt ${luot} (công tắc ${bat ? 'bật' : 'tắt'}).`;
    const xong = () => {
      veDen(kq, soVong + 1);
      ghiDs(kq, soVong);
      so.textContent = `${nhan} Kết thúc sau ${soVong} vòng: ${tong} trên ${SO_NGUOI} người đã nhận tin, ${soChia} người chia sẻ tiếp.`;
      ban(false);
    };
    if (reduced()) return xong();
    ban(true);
    let v = 0;
    const buoc = () => {
      if (v >= soVong) return xong();
      v++;
      veDen(kq, v);
      ghiDs(kq, v);
      so.textContent = `${nhan} Sau vòng ${v}: ${kq.congDon[v]} trên ${SO_NGUOI} người đã nhận tin.`;
      window.setTimeout(buoc, 550);
    };
    veDen(kq, 0);
    ghiDs(kq, 0);
    window.setTimeout(buoc, 300);
  };

  ct.addEventListener('click', () => {
    if (busy) return;
    bat = !bat;
    ct.setAttribute('aria-checked', String(bat));
    luot++;
    chay();
  });
  nut.addEventListener('click', () => {
    if (busy) return;
    hat++;
    luot++;
    chay();
  });
});
