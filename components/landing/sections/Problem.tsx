import { Reveal } from "@/components/landing/Reveal";

export function Problem() {
  return (
    <section
      id="problema"
      style={{ minHeight: "88vh", display: "flex", alignItems: "center", padding: "clamp(70px,10vh,130px) 0", scrollMarginTop: 20 }}
    >
      <div style={{ width: "100%", maxWidth: 1120, margin: "0 auto", padding: "0 clamp(24px,5vw,52px)", textAlign: "center" }}>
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
            marginBottom: 34,
          }}
        >
          <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 999, background: "var(--accent)" }} />
          01 · El problema
        </Reveal>
        <Reveal
          tilt
          style={{
            fontWeight: 700,
            fontSize: "clamp(2rem,5.6vw,4.2rem)",
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: "#F4F1EA",
            margin: "0 auto 18px",
            maxWidth: "16ch",
            textWrap: "balance",
          }}
        >
          <p style={{ margin: 0 }}>
            Hoy se decide en{" "}
            <span
              style={{
                background: "linear-gradient(120deg,var(--accent),var(--accent2))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              redes
            </span>{" "}
            y en la{" "}
            <span
              style={{
                background: "linear-gradient(120deg,var(--accent),var(--accent2))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              IA
            </span>
            .
          </p>
        </Reveal>
        <Reveal
          stagger={1}
          style={{ fontWeight: 300, fontSize: "clamp(1.1rem,2vw,1.5rem)", lineHeight: 1.5, color: "rgba(244,241,234,0.42)", margin: 0 }}
        >
          Puedes ser el mejor de tu ciudad y ser invisible.
        </Reveal>
      </div>
    </section>
  );
}
