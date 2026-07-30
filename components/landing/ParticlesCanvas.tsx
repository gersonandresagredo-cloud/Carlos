"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  d: number;
  t: 0 | 1 | 2;
  ph: number;
};

function hexToRgba(hex: string, a: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** Fixed full-viewport canvas of floating particles that drift, and react to mouse + scroll. */
export function ParticlesCanvas({
  accent = "#e0a96d",
  accent2 = "#ff6b5c",
}: {
  accent?: string;
  accent2?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let parts: Particle[] = [];
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let hasMouse = false;

    function size() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      parts = Array.from({ length: 72 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.9 + 0.6,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.14,
        d: Math.random() * 0.7 + 0.2,
        t: Math.random() < 0.3 ? 0 : Math.random() < 0.5 ? 1 : 2,
        ph: Math.random() * Math.PI * 2,
      }));
    }
    size();
    seed();

    let staticDrawn = false;
    let raf = 0;
    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const moving = !reduced;
      if (!moving && staticDrawn) {
        raf = requestAnimationFrame(tick);
        return;
      }
      ctx!.clearRect(0, 0, w, h);
      const sy = window.scrollY || 0;
      const nx = hasMouse ? mx / w - 0.5 : 0;
      const ny = hasMouse ? my / h - 0.5 : 0;
      const now = performance.now() / 1000;
      for (const p of parts) {
        if (moving) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          if (p.y > h + 10) p.y = -10;
        }
        let px = p.x + nx * p.d * 34;
        let py = p.y - sy * p.d * 0.12 + ny * p.d * 22;
        py = ((py % h) + h) % h;
        px = ((px % w) + w) % w;
        const tw = moving ? 0.6 + 0.4 * Math.sin(now * 1.4 + p.ph) : 1;
        const al = (0.16 + p.d * 0.5) * tw;
        const col = p.t === 0 ? accent : p.t === 1 ? accent2 : "#f4f1ea";
        ctx!.beginPath();
        if (p.r > 1.7) {
          ctx!.shadowBlur = 9;
          ctx!.shadowColor = col;
        } else {
          ctx!.shadowBlur = 0;
        }
        ctx!.fillStyle = hexToRgba(col, Math.min(al, 0.75));
        ctx!.arc(px, py, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.shadowBlur = 0;
      if (!moving) staticDrawn = true;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      hasMouse = true;
    };
    const onResize = () => {
      size();
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [accent, accent2]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 1,
        pointerEvents: "none",
      }}
    />
  );
}
