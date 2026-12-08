// Biến [[S-NM-03]] trong văn bản thành link tới mục nguồn (#src-S-NM-03) cùng kiểu với component Cite.
export function cites(html: string): string {
  return html.replace(
    /\[\[(S-[A-Z]{2}-\d{2})\]\]/g,
    (_m, c: string) => `<a class="cite" href="#src-${c}" aria-label="Nguồn ${c}">[${c}]</a>`,
  );
}

/** Bao bảng Markdown trong khung cuộn ngang để không làm cả trang cuộn ngang trên điện thoại. */
export function wrapTables(html: string): string {
  return html.replace(/<table>/g, '<div class="md-table"><table>').replace(/<\/table>/g, '</table></div>');
}

/** Gói thao tác dùng chung cho nội dung Markdown đã dựng. */
export function prepare(html: string): string {
  return wrapTables(cites(html));
}

/** Các mã nguồn xuất hiện (dạng [[S-XX-nn]]) trong danh sách văn bản, theo thứ tự mã. */
export function codesIn(texts: string[]): string[] {
  const set = new Set<string>();
  for (const t of texts) for (const m of t.matchAll(/\[\[(S-[A-Z]{2}-\d{2})\]\]/g)) set.add(m[1]);
  return [...set].sort();
}
