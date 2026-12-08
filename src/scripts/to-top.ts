// Nút "Về đầu trang": cuộn lên đầu, rồi đưa focus về liên kết "Bỏ qua, đến nội dung" (điểm đầu trang) cho người dùng bàn phím.
document.querySelector<HTMLAnchorElement>('[data-to-top]')?.addEventListener('click', (e) => {
  e.preventDefault();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  document.querySelector<HTMLElement>('.skip')?.focus({ preventScroll: true });
});
