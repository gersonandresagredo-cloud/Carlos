import { Reveal } from "@/components/landing/Reveal";
import { ParallaxY } from "@/components/landing/ParallaxY";

export function QuienSoy() {
  return (
    <section id="quien-soy" style={{ padding: "clamp(70px,10vh,130px) 0", scrollMarginTop: 20 }}>
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 clamp(24px,5vw,52px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
          gap: "clamp(30px,4vw,60px)",
          alignItems: "center",
        }}
      >
        <Reveal>
          <ParallaxY
            strength={20}
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "4/5",
              borderRadius: 26,
              border: "1px solid rgba(255,255,255,0.1)",
              background:
                "radial-gradient(circle at 50% 15%,var(--glow),transparent 55%),repeating-linear-gradient(135deg,rgba(244,241,234,0.025) 0 12px,rgba(244,241,234,0.05) 12px 24px),rgba(255,255,255,0.02)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              boxShadow: "0 24px 70px rgba(0,0,0,0.5)",
            }}
          >
            <span style={{ fontWeight: 600, fontSize: "0.68rem", letterSpacing: "0.24em", color: "rgba(244,241,234,0.45)" }}>
              [ FOTO DE CARLOS ]
            </span>
          </ParallaxY>
        </Reveal>
        <Reveal stagger={1}>
          <span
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
              marginBottom: 24,
            }}
          >
            <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 999, background: "var(--accent2)" }} />
            04 · Quién soy
          </span>
          <h2 style={{ fontWeight: 700, fontSize: "clamp(2rem,4.6vw,3.2rem)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "#F4F1EA", margin: "0 0 18px" }}>
            Detrás de la IA, un{" "}
            <span
              style={{
                background: "linear-gradient(120deg,var(--accent),var(--accent2))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              creativo
            </span>
            .
          </h2>
          <p style={{ fontWeight: 300, fontSize: "clamp(1rem,1.4vw,1.15rem)", lineHeight: 1.65, color: "rgba(244,241,234,0.6)", margin: "0 0 20px", textWrap: "pretty" }}>
            El criterio lo pongo yo; la constancia, la máquina. Tú solo ves el resultado.
          </p>
          <p
            style={{
              fontWeight: 500,
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              lineHeight: 1.7,
              color: "rgba(244,241,234,0.38)",
              borderLeft: "2px solid var(--accent)",
              paddingLeft: 14,
              margin: 0,
            }}
          >
            [ Placeholder — historia personal de Carlos: 2-3 frases. ]
          </p>
        </Reveal>
      </div>
    </section>
  );
}
