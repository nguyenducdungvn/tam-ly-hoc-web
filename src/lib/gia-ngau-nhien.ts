// Số giả ngẫu nhiên có hạt cố định (mulberry32) cho các minh họa cần "dữ liệu giả để minh họa" nhưng lần build nào cũng ra cùng hình.
// Chạy lúc build (frontmatter Astro), không gửi xuống trình duyệt.
export function taoNgauNhien(hat: number) {
  let a = hat >>> 0;
  const rand = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // Phân phối chuẩn tắc (Box–Muller).
  const chuan = () => {
    const u = Math.max(rand(), 1e-9);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  return { rand, chuan };
}

/** Hệ số tương quan Pearson của hai dãy cùng độ dài. */
export function pearson(x: number[], y: number[]): number {
  const n = x.length;
  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sxx += (x[i] - mx) ** 2;
    syy += (y[i] - my) ** 2;
  }
  return sxy / Math.sqrt(sxx * syy);
}

/** Làm tròn một chữ số thập phân, dấu phẩy kiểu Việt Nam ("0,8", "−0,7"). */
export const soVN = (r: number) => {
  const s = (Math.round(r * 10) / 10).toFixed(1).replace('.', ',');
  return s === '-0,0' ? '0,0' : s.replace('-', '−');
};
