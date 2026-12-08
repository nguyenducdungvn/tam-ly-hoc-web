// Toàn bộ dữ liệu người học lưu trong localStorage, dưới MỘT khóa gốc có phiên bản.
// Không gửi gì lên máy chủ.
import { allCourses } from '../data/curriculum';

export const KEY = 'tlh:v1';
export type Status = 'todo' | 'doing' | 'done';
export type Tier = '' | 'chuyen-sau' | 'pho-thong';
export type Theme = 'system' | 'light' | 'dark';
export type FontSize = 18 | 20 | 22;

export interface Data {
  profile: { nickname: string; tier: Tier; goal: string };
  prefs: { theme: Theme; fontSize: FontSize };
  progress: Record<string, Status>;
}

export const defaults = (): Data => ({
  profile: { nickname: '', tier: '', goal: '' },
  prefs: { theme: 'system', fontSize: 18 },
  progress: {},
});

const courseIds = new Set(allCourses.map((c) => c.id));
const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** Làm sạch dữ liệu bất kỳ (từ localStorage hoặc file nhập) về đúng dạng, bỏ mọi thứ lạ. */
export function sanitize(raw: unknown): Data {
  const d = defaults();
  if (!isObj(raw)) return d;
  const p = raw.profile;
  if (isObj(p)) {
    if (typeof p.nickname === 'string') d.profile.nickname = p.nickname.slice(0, 40);
    if (p.tier === 'chuyen-sau' || p.tier === 'pho-thong') d.profile.tier = p.tier;
    if (typeof p.goal === 'string') d.profile.goal = p.goal.slice(0, 500);
  }
  const f = raw.prefs;
  if (isObj(f)) {
    if (f.theme === 'light' || f.theme === 'dark' || f.theme === 'system') d.prefs.theme = f.theme;
    if (f.fontSize === 18 || f.fontSize === 20 || f.fontSize === 22) d.prefs.fontSize = f.fontSize;
  }
  const g = raw.progress;
  if (isObj(g)) {
    for (const [id, v] of Object.entries(g)) {
      if (courseIds.has(id) && (v === 'doing' || v === 'done')) d.progress[id] = v;
    }
  }
  return d;
}

let memory: Data | null = null; // dự phòng khi trình duyệt chặn localStorage
export let storageOk = true;

export function load(): Data {
  try {
    const s = localStorage.getItem(KEY);
    return s ? sanitize(JSON.parse(s)) : defaults();
  } catch {
    storageOk = false;
    return memory ?? defaults();
  }
}

export function save(d: Data): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    storageOk = false;
    memory = d;
  }
}

/** Xóa mọi khóa của website (bắt đầu bằng "tlh:"). */
export function clearAll(): void {
  memory = null;
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('tlh:'))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* bỏ qua */
  }
}

export function stats(d: Data) {
  const total = allCourses.reduce((a, c) => a + c.credits, 0);
  const done = allCourses.reduce((a, c) => a + (d.progress[c.id] === 'done' ? c.credits : 0), 0);
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}
