// Worker của tamlyhoc.fyi: chỉ xử lý /api/*, còn lại chuyển cho tệp tĩnh (ASSETS).
// Bộ đếm ẩn danh theo docs/SPEC.md mục 12. Không lưu IP, User-Agent, cookie; không ghi log request.
import { DurableObject } from 'cloudflare:workers';
import paths from './paths.json';
import { MAX_BODY, validPath, validTab } from './validate';

const ALLOWED: ReadonlySet<string> = new Set(paths as string[]);
const ONLINE_MS = 5 * 60 * 1000; // tab quá 5 phút bị xóa
const MIN_PING_MS = 60 * 1000; // cùng tab: bỏ qua nhịp dưới 60 giây
const MAX_TABS = 2000; // trần số tab theo dõi cùng lúc, chống nhồi dữ liệu

export interface Stats {
  views: number;
  visitors: number;
  online: number;
}

export class Counter extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS pages (path TEXT PRIMARY KEY, views INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS tabs (tab TEXT PRIMARY KEY, seen INTEGER NOT NULL);
    `);
  }

  private num(sql: string, ...args: (string | number)[]): number {
    const row = this.ctx.storage.sql.exec(sql, ...args).toArray()[0] as { n: number } | undefined;
    return row?.n ?? 0;
  }

  private online(now: number): number {
    return this.num('SELECT COUNT(*) AS n FROM tabs WHERE seen > ?', now - ONLINE_MS);
  }

  stats(path: string | null): Stats {
    const now = Date.now();
    return {
      views: path ? this.num('SELECT views AS n FROM pages WHERE path = ?', path) : 0,
      visitors: this.num("SELECT v AS n FROM meta WHERE k = 'visitors'"),
      online: this.online(now),
    };
  }

  hit(path: string, newVisitor: boolean): Stats {
    const sql = this.ctx.storage.sql;
    sql.exec('INSERT INTO pages (path, views) VALUES (?, 1) ON CONFLICT(path) DO UPDATE SET views = views + 1', path);
    if (newVisitor) {
      sql.exec("INSERT INTO meta (k, v) VALUES ('visitors', 1) ON CONFLICT(k) DO UPDATE SET v = v + 1");
    }
    return this.stats(path);
  }

  async ping(tab: string): Promise<{ online: number }> {
    const sql = this.ctx.storage.sql;
    const now = Date.now();
    const last = sql.exec('SELECT seen FROM tabs WHERE tab = ?', tab).toArray()[0] as { seen: number } | undefined;
    if (last && now - last.seen < MIN_PING_MS) return { online: this.online(now) }; // không ghi
    sql.exec('DELETE FROM tabs WHERE seen <= ?', now - ONLINE_MS);
    if (last || this.num('SELECT COUNT(*) AS n FROM tabs') < MAX_TABS) {
      sql.exec('INSERT INTO tabs (tab, seen) VALUES (?, ?) ON CONFLICT(tab) DO UPDATE SET seen = excluded.seen', tab, now);
      await this.ensureAlarm();
    }
    return { online: this.online(now) };
  }

  /** Đặt hẹn giờ dọn mã tab nếu chưa có, để mã bị xóa sau tối đa 5 phút kể cả khi không còn ai truy cập. */
  private async ensureAlarm(): Promise<void> {
    if ((await this.ctx.storage.getAlarm()) === null) {
      const oldest = this.num('SELECT MIN(seen) AS n FROM tabs');
      if (oldest > 0) await this.ctx.storage.setAlarm(oldest + ONLINE_MS);
    }
  }

  async alarm(): Promise<void> {
    this.ctx.storage.sql.exec('DELETE FROM tabs WHERE seen <= ?', Date.now() - ONLINE_MS);
    await this.ensureAlarm();
  }
}

const HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } });
const err = (status: number, error: string, extra?: Record<string, string>) => json({ error }, status, extra);

/** Đọc thân yêu cầu, dừng ngay khi vượt MAX_BODY byte. Trả null nếu quá lớn. */
async function readBody(req: Request): Promise<string | null> {
  const declared = req.headers.get('content-length');
  if (declared !== null && Number(declared) > MAX_BODY) return null;
  if (!req.body) return '';
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(total);
  let o = 0;
  for (const c of chunks) {
    all.set(c, o);
    o += c.byteLength;
  }
  return new TextDecoder().decode(all);
}

async function api(req: Request, env: Env, url: URL): Promise<Response> {
  const route = url.pathname.replace(/\/+$/, '');
  const stub = env.COUNTER.get(env.COUNTER.idFromName('global'));

  if (route === '/api/stats') {
    if (req.method !== 'GET') return err(405, 'method', { Allow: 'GET' });
    const raw = url.searchParams.get('path');
    const path = raw === null ? null : validPath(raw, ALLOWED);
    if (raw !== null && path === null) return err(400, 'path');
    return json(await stub.stats(path));
  }

  if (route === '/api/hit' || route === '/api/ping') {
    if (req.method !== 'POST') return err(405, 'method', { Allow: 'POST' });
    if (!(req.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) return err(415, 'content-type');
    const text = await readBody(req);
    if (text === null) return err(413, 'too-large');
    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(text);
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return err(400, 'body');
      body = parsed as Record<string, unknown>;
    } catch {
      return err(400, 'json');
    }
    if (route === '/api/hit') {
      const path = validPath(body.path, ALLOWED);
      if (path === null) return err(400, 'path');
      if (typeof body.newVisitor !== 'boolean') return err(400, 'newVisitor');
      return json(await stub.hit(path, body.newVisitor));
    }
    if (!validTab(body.tab)) return err(400, 'tab');
    return json(await stub.ping(body.tab));
  }
  return err(404, 'not-found');
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try {
      return await api(req, env, url);
    } catch {
      // Lỗi hoặc hết hạn mức: trả 503 êm, giao diện sẽ ẩn bộ đếm. Không ghi log.
      return err(503, 'unavailable', { 'Retry-After': '300' });
    }
  },
} satisfies ExportedHandler<Env>;
