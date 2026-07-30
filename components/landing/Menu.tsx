"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { scrambleInto } from "@/lib/scramble";
import { scrollToId } from "@/lib/nav";

const LINKS = [
  { n: "01", label: "Inicio", id: "inicio" },
  { n: "02", label: "Quién soy", id: "quien-soy" },
  { n: "03", label: "Mis servicios", id: "servicios" },
  { n: "04", label: "Contacto", id: "contacto" },
];

function MenuLink({
  n,
  label,
  index,
  onNavigate,
}: {
  n: string;
  label: string;
  index: number;
  onNavigate: () => void;
}) {
  const textRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  return (
    <motion.a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        onNavigate();
      }}
      onMouseEnter={() => {
        if (textRef.current) scrambleInto(textRef.current, label, 460, !!reduced);
      }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.13 + index * 0.07, ease: [0.6, 0, 0.2, 1] } }}
      exit={{ opacity: 0, y: 24, transition: { duration: 0.3 } }}
      className="group"
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "clamp(14px,3vw,26px)",
        fontWeight: 700,
        fontSize: "clamp(2.2rem,8.5vw,4.6rem)",
        lineHeight: 1.08,
        letterSpacing: "-0.03em",
        color: "#F4F1EA",
        textDecoration: "none",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          fontWeight: 600,
          fontSize: "0.76rem",
          letterSpacing: "0.22em",
          background: "linear-gradient(120deg,var(--accent),var(--accent2))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          minWidth: 34,
        }}
      >
        {n}
      </span>
      <span ref={textRef} className="group-hover:text-accent transition-colors duration-300">
        {label}
      </span>
    </motion.a>
  );
}

export function Menu({
  open,
  onToggle,
  onClose,
  onOpenChat,
}: {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onOpenChat: () => void;
}) {
  const navigate = (id: string) => {
    onClose();
    setTimeout(() => scrollToId(id), 300);
  };

  return (
    <>
      <button
        onClick={onToggle}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        style={{
          position: "fixed",
          top: "clamp(16px,3vw,26px)",
          right: "clamp(16px,3vw,26px)",
          zIndex: 60,
          width: 56,
          height: 56,
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(18px) saturate(1.3)",
          WebkitBackdropFilter: "blur(18px) saturate(1.3)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          boxShadow: "0 14px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
          transition: "transform .3s cubic-bezier(.6,0,.2,1), border-color .3s",
          cursor: "pointer",
        }}
        className="hover:scale-[1.06] hover:border-white/30"
      >
        <span
          style={{
            display: "block",
            width: 22,
            height: 1.8,
            background: "#F4F1EA",
            borderRadius: 2,
            transition: "transform .45s cubic-bezier(.7,0,.2,1)",
            transform: open ? "translateY(7.8px) rotate(45deg)" : "none",
          }}
        />
        <span
          style={{
            display: "block",
            width: 22,
            height: 1.8,
            background: "#F4F1EA",
            borderRadius: 2,
            transition: "opacity .3s",
            opacity: open ? 0 : 1,
          }}
        />
        <span
          style={{
            display: "block",
            width: 22,
            height: 1.8,
            background: "#F4F1EA",
            borderRadius: 2,
            transition: "transform .45s cubic-bezier(.7,0,.2,1)",
            transform: open ? "translateY(-7.8px) rotate(-45deg)" : "none",
          }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menú principal"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.6, 0, 0.2, 1] } }}
            exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.4 } }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 50,
              background: "rgba(5,5,5,0.72)",
              backdropFilter: "blur(30px) saturate(1.2)",
              WebkitBackdropFilter: "blur(30px) saturate(1.2)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-15%",
                left: "50%",
                width: "min(760px,110vw)",
                height: 520,
                transform: "translateX(-50%)",
                background: "radial-gradient(circle,var(--glow),transparent 62%)",
                filter: "blur(30px)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "relative",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "clamp(4px,1.4vh,14px)",
                padding: "110px clamp(24px,7vw,96px) 30px",
              }}
            >
              {LINKS.map((l, i) => (
                <MenuLink key={l.id} n={l.n} label={l.label} index={i} onNavigate={() => navigate(l.id)} />
              ))}
            </div>
            <div
              style={{
                position: "relative",
                padding: "26px clamp(24px,7vw,96px) clamp(30px,5vh,50px)",
                display: "flex",
                flexWrap: "wrap",
                gap: 18,
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <button
                onClick={() => {
                  onClose();
                  onOpenChat();
                }}
                className="hover:[border-color:var(--accent)] hover:-translate-y-0.5"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  fontWeight: 500,
                  fontSize: "0.95rem",
                  color: "#F4F1EA",
                  background: "rgba(255,255,255,0.045)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 16,
                  padding: "8px 8px 8px 22px",
                  transition: "border-color .35s, transform .35s",
                }}
              >
                Reserva tu llamada
                <span
                  aria-hidden="true"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    background: "linear-gradient(130deg,var(--accent),var(--accent2))",
                    color: "#050505",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.05rem",
                    fontWeight: 600,
                  }}
                >
                  →
                </span>
              </button>
              <span style={{ fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.26em", color: "rgba(244,241,234,0.4)" }}>
                MADRID · ESPAÑA
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
