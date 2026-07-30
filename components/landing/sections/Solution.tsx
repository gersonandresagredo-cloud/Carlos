import type { CSSProperties } from "react";
import { Reveal } from "@/components/landing/Reveal";
import { Tilt3D } from "@/components/landing/Tilt3D";
import { OrbitAgent } from "@/components/landing/OrbitAgent";

const CARD_STYLE: CSSProperties = {
  height: "100%",
  background: "rgba(255,255,255,0.035)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.09)",
  borderRadius: 24,
  padding: 26,
  boxShadow: "0 18px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
};

function IconContent() {
  return (
    <div aria-hidden="true" style={{ position: "relative", width: 46, height: 46, marginBottom: 18 }}>
      <span
        style={{
          position: "absolute",
          top: 4,
          left: 2,
          width: 28,
          height: 28,
          borderRadius: 999,
          background: "linear-gradient(130deg,var(--accent),var(--accent2))",
          boxShadow: "0 6px 18px var(--glow)",
        }}
      />
      <span
        style={{
          position: "absolute",
          bottom: 2,
          right: 4,
          width: 16,
          height: 16,
          borderRadius: 999,
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      />
    </div>
  );
}

function IconSocial() {
  return (
    <div aria-hidden="true" style={{ position: "relative", width: 46, height: 46, marginBottom: 18 }}>
      <span style={{ position: "absolute", top: 2, left: 2, width: 12, height: 12, borderRadius: 999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }} />
      <span style={{ position: "absolute", top: 2, right: 6, width: 12, height: 12, borderRadius: 999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }} />
      <span style={{ position: "absolute", bottom: 6, left: 10, width: 12, height: 12, borderRadius: 999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }} />
      <span
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 20,
          height: 20,
          borderRadius: 999,
          background: "linear-gradient(130deg,var(--accent),var(--accent2))",
          boxShadow: "0 6px 18px var(--glow2)",
        }}
      />
    </div>
  );
}

function IconMessages() {
  return (
    <div aria-hidden="true" style={{ position: "relative", width: 46, height: 46, marginBottom: 18 }}>
      <span
        style={{
          position: "absolute",
          top: 2,
          left: 0,
          width: 30,
          height: 24,
          borderRadius: "10px 10px 10px 3px",
          background: "linear-gradient(130deg,var(--accent),var(--accent2))",
          boxShadow: "0 6px 18px var(--glow)",
        }}
      />
      <span
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 24,
          height: 20,
          borderRadius: "10px 10px 3px 10px",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      />
    </div>
  );
}

function IconLearn() {
  return (
    <div aria-hidden="true" style={{ position: "relative", width: 46, height: 46, marginBottom: 18 }}>
      <span style={{ position: "absolute", top: "50%", left: "50%", width: 34, height: 34, margin: "-17px 0 0 -17px", borderRadius: 999, border: "1.5px solid rgba(255,255,255,0.25)" }} />
      <span style={{ position: "absolute", top: "50%", left: "50%", width: 22, height: 22, margin: "-11px 0 0 -11px", borderRadius: 999, border: "1.5px solid var(--accent)", opacity: 0.7 }} />
      <span
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 10,
          height: 10,
          margin: "-5px 0 0 -5px",
          borderRadius: 999,
          background: "linear-gradient(130deg,var(--accent),var(--accent2))",
        }}
      />
    </div>
  );
}

const FEATURES = [
  { Icon: IconContent, title: "Crea tu contenido", desc: "Con el tono de tu marca." },
  { Icon: IconSocial, title: "Mueve tus redes", desc: "Constancia, sin improvisar." },
  { Icon: IconMessages, title: "Responde al momento", desc: "Nadie se queda esperando." },
  { Icon: IconLearn, title: "Aprende tu marca", desc: "Se nota que eres tú." },
];

export function Solution() {
  return (
    <section id="solucion" style={{ position: "relative", padding: "clamp(80px,12vh,150px) 0", scrollMarginTop: 20, overflow: "hidden" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          width: "min(700px,100vw)",
          height: 600,
          transform: "translateX(-50%)",
          background: "radial-gradient(circle,var(--glow),transparent 62%)",
          filter: "blur(34px)",
          opacity: 0.8,
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", width: "100%", maxWidth: 1200, margin: "0 auto", padding: "0 clamp(24px,5vw,52px)" }}>
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto clamp(30px,5vh,50px)" }}>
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
            <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 999, background: "var(--accent2)" }} />
            02 · La solución
          </Reveal>
          <Reveal style={{ fontWeight: 700, fontSize: "clamp(2.1rem,5.4vw,3.8rem)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "#F4F1EA", margin: "0 0 14px" }}>
            <h2 style={{ margin: 0 }}>El agente de comunicación.</h2>
          </Reveal>
          <Reveal stagger={1} style={{ fontWeight: 300, fontSize: "clamp(1rem,1.5vw,1.2rem)", lineHeight: 1.55, color: "rgba(244,241,234,0.55)", margin: 0 }}>
            Un creativo al mando. La IA, trabajando.
          </Reveal>
        </div>

        <Reveal style={{ display: "flex", justifyContent: "center", marginBottom: "clamp(30px,5vh,54px)" }}>
          <OrbitAgent />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: 16 }}>
          {FEATURES.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} stagger={i}>
              <Tilt3D style={CARD_STYLE}>
                <Icon />
                <h3 style={{ fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.02em", color: "#F4F1EA", margin: "0 0 6px" }}>{title}</h3>
                <p style={{ fontWeight: 300, fontSize: "0.9rem", lineHeight: 1.5, color: "rgba(244,241,234,0.5)", margin: 0 }}>{desc}</p>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
