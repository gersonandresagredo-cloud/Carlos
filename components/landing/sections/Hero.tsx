"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/landing/Reveal";
import { scrambleInto } from "@/lib/scramble";
import { scrollToId } from "@/lib/nav";

const HEADLINE = "Devuélvele el tiempo a tu negocio.";

export function Hero({ onOpenChat }: { onOpenChat: () => void }) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (headlineRef.current) scrambleInto(headlineRef.current, HEADLINE, 1200, !!reduced);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="inicio"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        padding: "110px 0 90px",
        scrollMarginTop: 20,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-14%",
          left: "38%",
          width: "min(820px,110vw)",
          height: 620,
          transform: "translateX(-50%)",
          background: "radial-gradient(circle,var(--glow),transparent 60%)",
          filter: "blur(26px)",
          animation: "carlosGlow 7s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-22%",
          right: "-16%",
          width: "min(640px,90vw)",
          height: 540,
          background: "radial-gradient(circle,var(--glow2),transparent 60%)",
          filter: "blur(30px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: 1080,
          margin: "0 auto",
          padding: "0 clamp(24px,5vw,52px)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Reveal
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontWeight: 600,
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(244,241,234,0.75)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderRadius: 999,
            padding: "10px 18px",
            marginBottom: 34,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: "linear-gradient(120deg,var(--accent),var(--accent2))",
            }}
          />
          Creativo + IA · Madrid
        </Reveal>

        <Reveal
          style={{
            fontWeight: 700,
            fontSize: "clamp(2.6rem,7.4vw,5.6rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: "#F4F1EA",
            maxWidth: "16ch",
            margin: "0 0 26px",
            textWrap: "balance",
          }}
        >
          <h1 ref={headlineRef} style={{ margin: 0 }}>
            {HEADLINE}
          </h1>
        </Reveal>

        <Reveal
          stagger={1}
          style={{
            fontWeight: 300,
            fontSize: "clamp(1.05rem,1.8vw,1.3rem)",
            lineHeight: 1.55,
            color: "rgba(244,241,234,0.6)",
            maxWidth: "40ch",
            margin: "0 0 40px",
            textWrap: "pretty",
          }}
        >
          Contenido, redes y mensajes, resueltos con IA. Tú, a lo tuyo.
        </Reveal>

        <Reveal stagger={2} style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <button
            onClick={onOpenChat}
            className="hover:[border-color:var(--accent)] hover:-translate-y-0.5"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              fontWeight: 500,
              fontSize: "0.98rem",
              color: "#F4F1EA",
              background: "rgba(255,255,255,0.045)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 18,
              padding: "9px 9px 9px 24px",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 34px rgba(0,0,0,0.4)",
              transition: "border-color .35s, transform .35s cubic-bezier(.6,0,.2,1), box-shadow .35s",
            }}
          >
            Reserva tu llamada
            <span
              aria-hidden="true"
              style={{
                width: 42,
                height: 42,
                borderRadius: 13,
                background: "linear-gradient(130deg,var(--accent),var(--accent2))",
                color: "#050505",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.1rem",
                fontWeight: 600,
              }}
            >
              →
            </span>
          </button>
          <a
            href="#solucion"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("solucion");
            }}
            className="hover:border-white/30 hover:bg-white/5 hover:-translate-y-0.5"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              fontWeight: 500,
              fontSize: "0.98rem",
              color: "rgba(244,241,234,0.85)",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 18,
              padding: "19px 28px",
              transition: "border-color .35s, background .35s, transform .35s",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 7,
                height: 7,
                borderRadius: 2,
                transform: "rotate(45deg)",
                background: "linear-gradient(130deg,var(--accent),var(--accent2))",
              }}
            />
            Ver el agente
          </a>
        </Reveal>
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 30,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            width: 26,
            height: 42,
            borderRadius: 999,
            border: "1.5px solid rgba(244,241,234,0.3)",
            display: "flex",
            justifyContent: "center",
            paddingTop: 7,
          }}
        >
          <span
            style={{
              width: 4,
              height: 8,
              borderRadius: 999,
              background: "linear-gradient(var(--accent),var(--accent2))",
              animation: "carlosWheel 1.8s ease-in-out infinite",
            }}
          />
        </span>
      </div>
    </section>
  );
}
