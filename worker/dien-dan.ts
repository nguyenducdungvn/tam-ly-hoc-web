// Durable Object DienDan: một instance duy nhất (idFromName('dien-dan')) giữ toàn bộ diễn đàn trong SQLite.
// Mọi kiểm tra đăng nhập, Origin, dữ liệu nằm ở worker/dien-dan-api.ts; ở đây chỉ chuyển lời gọi RPC vào kho.
// Không ghi log. Không lưu IP, User-Agent.
import { DurableObject } from 'cloudflare:workers';
import type { NguoiDung } from './dien-dan-logic.ts';
import { KhoDienDan, type Sql } from './kho-dien-dan.ts';

export class DienDan extends DurableObject<Env> {
  private kho: KhoDienDan;
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.kho = new KhoDienDan(ctx.storage.sql as unknown as Sql);
  }
  toi(n: NguoiDung) {
    return this.kho.toi(n);
  }
  datBietDanh(n: NguoiDung, bietDanh: string, now: number) {
    return this.kho.datBietDanh(n, bietDanh, now);
  }
  danhSach(n: NguoiDung, trang: number) {
    return this.kho.danhSach(n, trang);
  }
  xem(n: NguoiDung, id: number) {
    return this.kho.xem(n, id);
  }
  taoChuDe(n: NguoiDung, tieuDe: string, noiDung: string, now: number) {
    return this.kho.taoChuDe(n, tieuDe, noiDung, now);
  }
  suaChuDe(n: NguoiDung, id: number, tieuDe: string, noiDung: string, now: number) {
    return this.kho.suaChuDe(n, id, tieuDe, noiDung, now);
  }
  xoaChuDe(n: NguoiDung, id: number) {
    return this.kho.xoaChuDe(n, id);
  }
  traLoi(n: NguoiDung, chuDeId: number, noiDung: string, now: number) {
    return this.kho.traLoi(n, chuDeId, noiDung, now);
  }
  suaTraLoi(n: NguoiDung, id: number, noiDung: string, now: number) {
    return this.kho.suaTraLoi(n, id, noiDung, now);
  }
  xoaTraLoi(n: NguoiDung, id: number) {
    return this.kho.xoaTraLoi(n, id);
  }
}
