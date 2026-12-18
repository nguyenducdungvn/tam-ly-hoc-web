// Durable Object DienDan: một instance duy nhất (idFromName('dien-dan')) giữ toàn bộ diễn đàn trong SQLite.
// Mọi kiểm tra đăng nhập, Origin, dữ liệu nằm ở worker/dien-dan-api.ts; ở đây chỉ chuyển lời gọi RPC vào kho.
// Không ghi log. Không lưu IP, User-Agent.
// Bảng nhịp: kho tự dọn hàng cũ hơn 10 phút ở mọi lời gọi; thêm hẹn giờ (alarm, cùng cách lớp Counter dọn mã tab)
// để hàng nhịp bị xóa khoảng 10 phút sau lần viết kể cả khi không còn ai gọi diễn đàn.
import { DurableObject } from 'cloudflare:workers';
import type { NguoiDung } from './dien-dan-logic.ts';
import { KhoDienDan, type Sql } from './kho-dien-dan.ts';

export class DienDan extends DurableObject<Env> {
  private kho: KhoDienDan;
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.kho = new KhoDienDan(ctx.storage.sql as unknown as Sql);
  }

  /** Đặt hẹn giờ dọn bảng nhịp nếu chưa có: lúc hàng nhịp cũ nhất hết hạn. */
  private async henDon(): Promise<void> {
    if ((await this.ctx.storage.getAlarm()) === null) {
      const han = this.kho.hanDonNhip();
      if (han !== null) await this.ctx.storage.setAlarm(han);
    }
  }
  /** Sau một thao tác có thể ghi vào bảng nhịp: bảo đảm có hẹn giờ dọn. */
  private async sauKhiViet<T>(kq: T): Promise<T> {
    await this.henDon();
    return kq;
  }

  async alarm(): Promise<void> {
    this.kho.donNhip(Date.now());
    await this.henDon();
  }

  toi(n: NguoiDung) {
    return this.kho.toi(n);
  }
  datBietDanh(n: NguoiDung, bietDanh: string, now: number) {
    return this.kho.datBietDanh(n, bietDanh, now);
  }
  xoaHoSo(n: NguoiDung, xoaBai: boolean) {
    return this.kho.xoaHoSo(n, xoaBai);
  }
  danhSach(n: NguoiDung, trang: number) {
    return this.kho.danhSach(n, trang);
  }
  xem(n: NguoiDung, id: number) {
    return this.kho.xem(n, id);
  }
  taoChuDe(n: NguoiDung, tieuDe: string, noiDung: string, now: number) {
    return this.sauKhiViet(this.kho.taoChuDe(n, tieuDe, noiDung, now));
  }
  suaChuDe(n: NguoiDung, id: number, tieuDe: string, noiDung: string, now: number) {
    return this.sauKhiViet(this.kho.suaChuDe(n, id, tieuDe, noiDung, now));
  }
  xoaChuDe(n: NguoiDung, id: number) {
    return this.kho.xoaChuDe(n, id);
  }
  traLoi(n: NguoiDung, chuDeId: number, noiDung: string, now: number) {
    return this.sauKhiViet(this.kho.traLoi(n, chuDeId, noiDung, now));
  }
  suaTraLoi(n: NguoiDung, id: number, noiDung: string, now: number) {
    return this.sauKhiViet(this.kho.suaTraLoi(n, id, noiDung, now));
  }
  xoaTraLoi(n: NguoiDung, id: number) {
    return this.kho.xoaTraLoi(n, id);
  }
}
