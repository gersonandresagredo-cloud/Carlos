import { Reveal } from "@/components/landing/Reveal";

export function Contacto({ onOpenChat }: { onOpenChat: () => void }) {
  return (
    <section id="contacto" style={{ position: "relative", padding: "clamp(90px,14vh,180px) 0", overflow: "hidden", scrollMarginTop: 20 }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-32%",
          left: "50%",
          width: "min(900px,120vw)",
          height: 640,
          transform: "translateX(-50%)",
          background: "radial-gradient(circle,var(--glow),transparent 60%),radial-gradient(circle at 70% 40%,var(--glow2),transparent 55%)",
          filter: "blur(32px)",
          opacity: 0.8,
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 900, margin: "0 auto", padding: "0 clamp(24px,5vw,52px)", textAlign: "center" }}>
        <Reveal
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontWeight: 600,
            fontSize: "0.68rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(244,241,234,0.6)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.09)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderRadius: 999,
            padding: "9px 16px",
            marginBottom: 28,
          }}
        >
          <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 999, background: "var(--accent2)" }} />
          06 · Contacto
        </Reveal>
        <Reveal style={{ fontWeight: 700, fontSize: "clamp(2.4rem,6.4vw,4.6rem)", lineHeight: 1.0, letterSpacing: "-0.03em", color: "#F4F1EA", margin: "0 0 20px", textWrap: "balance" }}>
          <h2 style={{ margin: 0 }}>
            Tu{" "}
            <span
              style={{
                background: "linear-gradient(120deg,var(--accent),var(--accent2))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              tiempo
            </span>{" "}
            vuelve a ser tuyo.
          </h2>
        </Reveal>
        <Reveal stagger={1} style={{ fontWeight: 300, fontSize: "clamp(1.02rem,1.6vw,1.25rem)", lineHeight: 1.55, color: "rgba(244,241,234,0.55)", margin: "0 auto 38px", maxWidth: "36ch" }}>
          La primera llamada es para conocernos.
        </Reveal>
        <Reveal stagger={2} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          <button
            onClick={onOpenChat}
            className="hover:[border-color:var(--accent)] hover:-translate-y-0.5"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              fontWeight: 500,
              fontSize: "1.05rem",
              color: "#F4F1EA",
              background: "rgba(255,255,255,0.045)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 20,
              padding: "10px 10px 10px 28px",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 16px 40px rgba(0,0,0,0.45)",
              transition: "border-color .35s, transform .35s cubic-bezier(.6,0,.2,1), box-shadow .35s",
            }}
          >
            Reserva tu llamada
            <span
              aria-hidden="true"
              style={{
                width: 48,
                height: 48,
                borderRadius: 15,
                background: "linear-gradient(130deg,var(--accent),var(--accent2))",
                color: "#050505",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
                fontWeight: 600,
              }}
            >
              →
            </span>
          </button>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            <a
              href="mailto:hola@carlos.com"
              style={{
                fontWeight: 500,
                fontSize: "0.82rem",
                letterSpacing: "0.1em",
                color: "rgba(244,241,234,0.7)",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                borderRadius: 12,
                padding: "11px 20px",
              }}
            >
              HOLA@CARLOS.COM <span style={{ color: "var(--accent)" }}>[email]</span>
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{
                fontWeight: 500,
                fontSize: "0.82rem",
                letterSpacing: "0.1em",
                color: "rgba(244,241,234,0.7)",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                borderRadius: 12,
                padding: "11px 20px",
              }}
            >
              INSTAGRAM <span style={{ color: "var(--accent2)" }}>[perfil]</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
