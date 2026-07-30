export function scrollToId(id: string) {
  const t = document.getElementById(id);
  if (!t) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = t.getBoundingClientRect().top + window.scrollY - 10;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}
