export function Footer({ onOpenPrivacy, onOpenCookies }: { onOpenPrivacy: () => void; onOpenCookies: () => void }) {
  return (
    <footer style={{ position: "relative", zIndex: 2, borderTop: "1px solid rgba(255,255,255,0.07)", padding: "34px 0" }}>
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 clamp(24px,5vw,52px)",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px 28px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <span
            aria-hidden="true"
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.04)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "1rem",
              color: "var(--accent)",
            }}
          >
            C
          </span>
          <span style={{ fontWeight: 700, fontSize: "1.05rem", letterSpacing: "-0.02em", color: "#F4F1EA" }}>Carlos</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", alignItems: "center" }}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onOpenPrivacy();
            }}
            style={{ fontWeight: 400, fontSize: "0.84rem", color: "rgba(244,241,234,0.55)" }}
          >
            Privacidad
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onOpenCookies();
            }}
            style={{ fontWeight: 400, fontSize: "0.84rem", color: "rgba(244,241,234,0.55)" }}
          >
            Cookies
          </a>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ fontWeight: 400, fontSize: "0.84rem", color: "rgba(244,241,234,0.55)" }}>
            Instagram <span style={{ color: "rgba(244,241,234,0.3)" }}>[perfil]</span>
          </a>
        </div>
        <span style={{ fontWeight: 400, fontSize: "0.78rem", letterSpacing: "0.06em", color: "rgba(244,241,234,0.35)" }}>© 2026 Carlos · Madrid</span>
      </div>
    </footer>
  );
}
