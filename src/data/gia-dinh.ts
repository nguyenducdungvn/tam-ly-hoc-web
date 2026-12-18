// Ba nhóm hoạt động thực hành gia đình (SPEC §4 F6, §15). Nội dung từng hoạt động ở src/content/gia-dinh/.
export const nhomGiaDinh = [
  { key: 'vo-chong', ten: 'Vợ chồng' },
  { key: 'cha-me-con', ten: 'Cha mẹ và con' },
  { key: 'ong-ba-chau', ten: 'Con cháu và ông bà' },
] as const;
export type NhomGiaDinh = (typeof nhomGiaDinh)[number]['key'];
export const tenNhom = (k: string) => nhomGiaDinh.find((g) => g.key === k)?.ten ?? k;
/** Học phần đi kèm một hoạt động (trường hocPhan trong frontmatter; bỏ trống = Học phần 2 'phat-trien'). */
export const hocPhanHoatDong = (d: { hocPhan?: string }) => d.hocPhan ?? 'phat-trien';
