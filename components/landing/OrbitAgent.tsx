"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const CHIPS: { label: string; dot: "accent" | "accent2"; anim: string; delay: string; offsetLeft: number }[] = [
  { label: "CONTENIDO", dot: "accent", anim: "orbitA", delay: "0s", offsetLeft: -52 },
  { label: "REDES", dot: "accent2", anim: "orbitA", delay: "-7.3s", offsetLeft: -40 },
  { label: "MENSAJES", dot: "accent", anim: "orbitA", delay: "-14.6s", offsetLeft: -48 },
  { label: "AGENDA", dot: "accent2", anim: "orbitB", delay: "0s", offsetLeft: -42 },
  { label: "TU MARCA", dot: "accent", anim: "orbitB", delay: "-15s", offsetLeft: -46 },
];

export function OrbitAgent() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onResize = () => {
      const w = window.innerWidth;
      el.style.transform = w < 430 ? "scale(.62)" : w < 580 ? "scale(.78)" : "scale(1)";
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", width: 400, height: 400, flex: "none", transformOrigin: "center" }}>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 230,
          height: 230,
          margin: "-115px 0 0 -115px",
          borderRadius: 999,
          border: "1px dashed rgba(255,255,255,0.1)",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 326,
          height: 326,
          margin: "-163px 0 0 -163px",
          borderRadius: 999,
          border: "1px dashed rgba(255,255,255,0.07)",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 130,
          height: 130,
          margin: "-65px 0 0 -65px",
          borderRadius: 999,
          border: "1.5px solid var(--accent)",
          animation: reduced ? undefined : "carlosPulse 2.8s ease-out infinite",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 130,
          height: 130,
          margin: "-65px 0 0 -65px",
          borderRadius: 999,
          border: "1.5px solid var(--accent2)",
          animation: reduced ? undefined : "carlosPulse 2.8s ease-out infinite 1.4s",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 130,
          height: 130,
          margin: "-65px 0 0 -65px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.14)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontWeight: 700,
            fontSize: "3rem",
            letterSpacing: "-0.03em",
            background: "linear-gradient(120deg,var(--accent),var(--accent2))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          C
        </span>
      </div>
      {CHIPS.map((c) => (
        <span
          key={c.label}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            margin: `-16px 0 0 ${c.offsetLeft}px`,
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            fontWeight: 600,
            fontSize: "0.62rem",
            letterSpacing: "0.18em",
            color: "rgba(244,241,234,0.85)",
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 10,
            padding: "8px 14px",
            animation: reduced ? undefined : `${c.anim} ${c.anim === "orbitA" ? 22 : 30}s linear infinite ${c.delay}`,
          }}
        >
          <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 999, background: `var(--${c.dot})` }} />
          {c.label}
        </span>
      ))}
    </div>
  );
}
