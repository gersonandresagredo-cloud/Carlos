import { Reveal } from "@/components/landing/Reveal";

const STEPS = [
  { n: "01", title: "Diagnóstico", desc: "Vemos dónde no apareces." },
  { n: "02", title: "Agente a medida", desc: "Tu agente, con tu tono." },
  { n: "03", title: "En marcha", desc: "Tu tiempo, de vuelta." },
];

export function Proceso() {
  return (
    <section id="proceso" style={{ padding: "clamp(70px,10vh,130px) 0", scrollMarginTop: 20 }}>
      <div style={{ width: "100%", maxWidth: 1100, margin: "0 auto", padding: "0 clamp(24px,5vw,52px)" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(36px,6vh,60px)" }}>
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
              marginBottom: 26,
            }}
          >
            <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 999, background: "var(--accent)" }} />
            03 · Cómo funciona
          </Reveal>
          <Reveal style={{ fontWeight: 700, fontSize: "clamp(2rem,5vw,3.4rem)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "#F4F1EA", margin: 0 }}>
            <h2 style={{ margin: 0 }}>Empezar es fácil.</h2>
          </Reveal>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 16 }}>
          {STEPS.map((s, i) => (
            <Reveal
              key={s.n}
              stagger={i}
              style={{
                background: "rgba(255,255,255,0.035)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: 24,
                padding: 28,
                boxShadow: "0 18px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <span
                style={{
                  fontWeight: 700,
                  fontSize: "2rem",
                  letterSpacing: "-0.03em",
                  background: "linear-gradient(120deg,var(--accent),var(--accent2))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {s.n}
              </span>
              <h3 style={{ fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em", color: "#F4F1EA", margin: "12px 0 6px" }}>{s.title}</h3>
              <p style={{ fontWeight: 300, fontSize: "0.92rem", lineHeight: 1.5, color: "rgba(244,241,234,0.5)", margin: 0 }}>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
