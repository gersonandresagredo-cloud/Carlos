import { Reveal } from "@/components/landing/Reveal";
import { scrollToId } from "@/lib/nav";

function NicheCard({
  index,
  tag,
  tagGradient,
  title,
  chips,
  accentVar,
}: {
  index: number;
  tag: string;
  tagGradient: string;
  title: string;
  chips: string[];
  accentVar: string;
}) {
  return (
    <Reveal stagger={index}>
      <article
        style={{
          position: "relative",
          background: "rgba(255,255,255,0.035)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: 28,
          padding: "clamp(26px,3vw,38px)",
          overflow: "hidden",
          boxShadow: "0 18px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-40%",
            right: "-30%",
            width: 340,
            height: 340,
            background: `radial-gradient(circle,${accentVar === "var(--accent)" ? "var(--glow)" : "var(--glow2)"},transparent 62%)`,
            filter: "blur(20px)",
            pointerEvents: "none",
          }}
        />
        <span
          style={{
            position: "relative",
            alignSelf: "flex-start",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontWeight: 600,
            fontSize: "0.64rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#050505",
            background: tagGradient,
            borderRadius: 10,
            padding: "8px 14px",
          }}
        >
          {tag}
        </span>
        <h3 style={{ position: "relative", fontWeight: 700, fontSize: "clamp(1.5rem,2.6vw,2rem)", letterSpacing: "-0.03em", color: "#F4F1EA", margin: "18px 0 20px" }}>
          {title}
        </h3>
        <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
          {chips.map((c) => (
            <span
              key={c}
              style={{
                fontWeight: 500,
                fontSize: "0.78rem",
                color: "rgba(244,241,234,0.75)",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10,
                padding: "8px 14px",
              }}
            >
              {c}
            </span>
          ))}
        </div>
        <div style={{ position: "relative", marginTop: "auto", display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 500, fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(244,241,234,0.4)" }}>
            A medida · <span style={{ color: accentVar }}>[ precio ]</span>
          </span>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("contacto");
            }}
            className="hover:gap-3"
            style={{ fontWeight: 600, fontSize: "0.94rem", color: accentVar, display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            Hablar con Carlos →
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function Servicios() {
  return (
    <section id="servicios" style={{ padding: "clamp(70px,10vh,130px) 0", scrollMarginTop: 20 }}>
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
            05 · Mis servicios
          </Reveal>
          <Reveal style={{ fontWeight: 700, fontSize: "clamp(2rem,5vw,3.4rem)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "#F4F1EA", margin: 0 }}>
            <h2 style={{ margin: 0 }}>A la medida de tu negocio.</h2>
          </Reveal>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 18 }}>
          <NicheCard
            index={0}
            tag="Restaurantes"
            tagGradient="linear-gradient(120deg,var(--accent),var(--accent2))"
            title="Llena mesas, no solo el feed."
            chips={["Reels que abren apetito", "Publicación constante", "Reseñas atendidas"]}
            accentVar="var(--accent)"
          />
          <NicheCard
            index={1}
            tag="Clínicas estéticas"
            tagGradient="linear-gradient(120deg,var(--accent2),var(--accent))"
            title="Que te elijan antes de la cita."
            chips={["Contenido que da confianza", "Presencia que convierte", "Dudas al momento"]}
            accentVar="var(--accent2)"
          />
        </div>
      </div>
    </section>
  );
}
