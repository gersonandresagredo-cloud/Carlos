"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "carlos_cookie_consent";

export function CookieBanner({ onOpenCookies }: { onOpenCookies: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let consent: string | null = null;
    try {
      consent = localStorage.getItem(STORAGE_KEY);
    } catch {
      // localStorage unavailable (privacy mode) — skip persistence, just show the banner
    }
    if (!consent) {
      const t = setTimeout(() => setVisible(true), 1100);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Aviso de cookies"
          initial={{ opacity: 0, y: "140%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "140%" }}
          transition={{ duration: 0.5, ease: [0.6, 0, 0.2, 1] }}
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 55,
            display: "flex",
            justifyContent: "center",
            padding: "0 clamp(14px,4vw,28px) clamp(14px,4vw,28px)",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 680,
              background: "rgba(13,13,13,0.8)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 18,
              padding: "18px 20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "14px 20px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}
          >
            <p style={{ flex: 1, minWidth: 220, margin: 0, fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.5, color: "rgba(244,241,234,0.7)" }}>
              Usamos cookies para que la web funcione y para mejorarla.{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenCookies();
                }}
                style={{ color: "var(--accent)", borderBottom: "1px solid" }}
              >
                Ver política
              </a>
              .
            </p>
            <button
              onClick={accept}
              className="hover:-translate-y-0.5"
              style={{
                flex: "none",
                fontWeight: 600,
                fontSize: "0.92rem",
                color: "#050505",
                background: "linear-gradient(120deg,var(--accent),var(--accent2))",
                border: "none",
                borderRadius: 12,
                padding: "11px 22px",
                transition: "transform .3s",
              }}
            >
              Aceptar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
