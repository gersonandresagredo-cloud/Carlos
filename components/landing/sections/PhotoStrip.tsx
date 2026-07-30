import { DriftRow } from "@/components/landing/DriftRow";

const ROW1 = [
  { label: "[ PLATO ]", glow: null },
  { label: "[ REEL ]", glow: "var(--glow)" },
  { label: "[ SALA ]", glow: null },
  { label: "[ TRATAMIENTO ]", glow: "var(--glow2)" },
  { label: "[ EQUIPO ]", glow: null },
] as const;

const ROW2 = [
  { label: "[ RESULTADO ]", glow: "var(--glow2)" },
  { label: "[ DETALLE ]", glow: null },
  { label: "[ PROCESO ]", glow: "var(--glow)" },
  { label: "[ ANTES / DESPUÉS ]", glow: null },
  { label: "[ CARLOS ]", glow: null },
] as const;

function PhotoCard({ label, glow, glowY }: { label: string; glow: string | null; glowY: string }) {
  return (
    <div
      style={{
        position: "relative",
        width: "clamp(150px,20vw,220px)",
        aspectRatio: "4/5",
        borderRadius: 20,
        border: "1px solid rgba(255,255,255,0.09)",
        background: glow
          ? `radial-gradient(circle at 50% ${glowY},${glow},transparent 60%),repeating-linear-gradient(135deg,rgba(244,241,234,0.025) 0 12px,rgba(244,241,234,0.05) 12px 24px),rgba(255,255,255,0.02)`
          : "repeating-linear-gradient(135deg,rgba(244,241,234,0.025) 0 12px,rgba(244,241,234,0.05) 12px 24px),rgba(255,255,255,0.02)",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        padding: 14,
      }}
    >
      <span style={{ fontWeight: 600, fontSize: "0.6rem", letterSpacing: "0.2em", color: "rgba(244,241,234,0.45)" }}>
        {label}
      </span>
    </div>
  );
}

export function PhotoStrip() {
  return (
    <section aria-label="Contenido visual" style={{ padding: "clamp(20px,4vh,50px) 0 clamp(50px,8vh,90px)", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <DriftRow speed={0.22 * 0.14}>
          {ROW1.map((c) => (
            <PhotoCard key={c.label} label={c.label} glow={c.glow} glowY="110%" />
          ))}
        </DriftRow>
        <DriftRow speed={-0.22 * 0.14}>
          {ROW2.map((c) => (
            <PhotoCard key={c.label} label={c.label} glow={c.glow} glowY="-10%" />
          ))}
        </DriftRow>
      </div>
    </section>
  );
}
