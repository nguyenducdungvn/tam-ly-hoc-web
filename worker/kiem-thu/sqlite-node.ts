// Bộ chuyển node:sqlite thành giao diện Sql tối giản giống ctx.storage.sql của Durable Object (chỉ dùng trong test).
import { DatabaseSync } from 'node:sqlite';
import type { GiaTriSql, Sql } from '../kho-dien-dan.ts';

export function sqlNode(): { sql: Sql; db: DatabaseSync } {
  const db = new DatabaseSync(':memory:');
  const sql: Sql = {
    exec(q: string, ...b: GiaTriSql[]) {
      const rows = db.prepare(q).all(...b).map((r) => ({ ...r }));
      return { toArray: () => rows };
    },
  };
  return { sql, db };
}
