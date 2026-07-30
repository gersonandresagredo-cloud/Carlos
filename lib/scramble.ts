const GLYPHS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789#*·/—";

/** Scrambles `el`'s text into `text` over `duration`ms, revealing left to right. */
export function scrambleInto(
  el: HTMLElement,
  text: string,
  duration: number,
  reduced: boolean
) {
  if (reduced) {
    el.textContent = text;
    return;
  }
  const start = performance.now();
  const n = text.length;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const rev = Math.floor(p * n);
    let out = "";
    for (let i = 0; i < n; i++) {
      const c = text[i];
      out += c === " " || i < rev ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = text;
  };
  requestAnimationFrame(tick);
}
