// Thẻ đánh dấu trong Markdown: một dòng riêng  [[MH:ten-minh-hoa]]
// Trang [slug].astro tách HTML của bài tại các thẻ này và chèn component tương ứng (xem components/minh-hoa/MinhHoa.astro).
export type Part = { html: string; mh?: undefined } | { mh: string; html?: undefined };

export function splitMh(html: string): Part[] {
  const re = /<p>\s*\[\[MH:([a-z0-9-]+)\]\]\s*<\/p>/g;
  const out: Part[] = [];
  let last = 0;
  for (const m of html.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ html: html.slice(last, i) });
    out.push({ mh: m[1] });
    last = i + m[0].length;
  }
  if (last < html.length) out.push({ html: html.slice(last) });
  return out;
}
