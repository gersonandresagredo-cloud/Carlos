"use client";

import { useEffect, useRef } from "react";

/**
 * Custom point + trailing ring cursor, replacing the system cursor on
 * fine-pointer devices. Ring stretches along movement direction; fast
 * movement spawns a short comet trail. Disabled entirely on touch devices
 * and under prefers-reduced-motion (falls back to the system cursor).
 */
export function CustomCursor({ enabled = true }: { enabled?: boolean }) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia && window.matchMedia("(pointer:fine)").matches;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const on = enabled && fine;
    if (!on) return;

    document.documentElement.style.cursor = "none";
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const trailHost = trailHostRef.current!;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let hasMouse = false;
    let hoverInteractive = false;
    let rx = mx;
    let ry = my;
    let rs = 1;
    let pmx = mx;
    let pmy = my;
    let vx = 0;
    let vy = 0;
    let lastTrail = 0;
    const trailPool: HTMLDivElement[] = [];

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      hasMouse = true;
    };
    const onMouseOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      hoverInteractive = !!(t && t.closest && t.closest("a,button,input,[data-tilt3d]"));
    };
    const onLeaveDoc = () => {
      hasMouse = false;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.documentElement.addEventListener("mouseleave", onLeaveDoc);

    function spawnTrail() {
      const now = performance.now();
      if (now - lastTrail < 26) return;
      lastTrail = now;
      let el = trailPool.find((t) => !t.dataset.busy);
      if (!el) {
        if (trailPool.length >= 14) return;
        el = document.createElement("div");
        el.style.cssText =
          "position:fixed;top:0;left:0;width:6px;height:6px;border-radius:999px;background:linear-gradient(120deg,var(--accent),var(--accent2));z-index:99;pointer-events:none;";
        trailHost.appendChild(el);
        trailPool.push(el);
      }
      el.dataset.busy = "1";
      el.style.transition = "none";
      el.style.opacity = "0.7";
      el.style.transform = `translate(${mx - 3}px,${my - 3}px) scale(1)`;
      requestAnimationFrame(() => {
        if (!el) return;
        el.style.transition = "opacity .5s ease-out,transform .5s ease-out";
        el.style.opacity = "0";
        el.style.transform = `translate(${mx - 3 + (Math.random() - 0.5) * 26}px,${my - 3 + 14 + Math.random() * 18}px) scale(0.2)`;
        setTimeout(() => {
          if (el) el.dataset.busy = "";
        }, 520);
      });
    }

    let raf = 0;
    const tick = () => {
      const smooth = !reduced;
      const dx = mx - pmx;
      const dy = my - pmy;
      pmx = mx;
      pmy = my;
      vx = vx * 0.82 + dx * 0.18;
      vy = vy * 0.82 + dy * 0.18;
      const speed = Math.min(Math.hypot(vx, vy), 38);
      rx += (mx - rx) * (smooth ? 0.16 : 1);
      ry += (my - ry) * (smooth ? 0.16 : 1);
      const target = (hoverInteractive ? 1.7 : 1) + (smooth ? speed * 0.02 : 0);
      rs += (target - rs) * (smooth ? 0.18 : 1);
      const stretch = smooth ? Math.min(speed * 0.014, 0.42) : 0;
      const ang = Math.atan2(vy, vx);
      dot.style.opacity = hasMouse ? "1" : "0";
      ring.style.opacity = hasMouse ? "0.9" : "0";
      dot.style.transform = `translate(${mx - 4}px,${my - 4}px) scale(${(1 + speed * 0.05).toFixed(2)})`;
      ring.style.transform = `translate(${rx - 18}px,${ry - 18}px) rotate(${ang.toFixed(3)}rad) scale(${(rs + stretch).toFixed(3)},${Math.max(rs - stretch * 0.7, 0.5).toFixed(3)})`;
      ring.style.borderColor = hoverInteractive ? "var(--accent)" : "rgba(244,241,234,0.55)";
      if (smooth && hasMouse && speed > 2.5) spawnTrail();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.style.cursor = "";
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.documentElement.removeEventListener("mouseleave", onLeaveDoc);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  return (
    <div ref={trailHostRef} aria-hidden="true">
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: 999,
          border: "1.5px solid rgba(244,241,234,0.55)",
          zIndex: 100,
          pointerEvents: "none",
          opacity: 0,
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: 999,
          background: "linear-gradient(120deg,var(--accent),var(--accent2))",
          zIndex: 100,
          pointerEvents: "none",
          opacity: 0,
        }}
      />
    </div>
  );
}
