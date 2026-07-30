"use client";

import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";

const H3: CSSProperties = { fontWeight: 700, fontSize: "1.1rem", color: "#F4F1EA", margin: "28px 0 8px" };
const P: CSSProperties = { fontWeight: 300, fontSize: "0.98rem", lineHeight: 1.7, color: "rgba(244,241,234,0.6)", margin: 0 };

function Privacidad() {
  return (
    <div>
      <h3 style={H3}>1. Responsable</h3>
      <p style={P}>
        El responsable del tratamiento de tus datos es Carlos [apellido / razón social], con domicilio en Madrid (España). [Datos identificativos y de contacto a completar.]
      </p>
      <h3 style={H3}>2. Qué datos recogemos</h3>
      <p style={P}>Los que nos facilitas al contactar o reservar una llamada: nombre, email o teléfono y el motivo de tu consulta.</p>
      <h3 style={H3}>3. Con qué fin</h3>
      <p style={P}>Atender tu solicitud, preparar una propuesta y, si lo aceptas, mantener el contacto comercial. No usamos tus datos para nada más.</p>
      <h3 style={H3}>4. Base legal</h3>
      <p style={P}>Tu consentimiento al escribirnos y nuestro interés legítimo en responder a tu solicitud.</p>
      <h3 style={H3}>5. Conservación</h3>
      <p style={P}>Guardamos tus datos el tiempo necesario para atender tu consulta y cumplir las obligaciones legales aplicables.</p>
      <h3 style={H3}>6. Tus derechos</h3>
      <p style={P}>Puedes acceder, rectificar o eliminar tus datos y oponerte a su tratamiento escribiendo a [email de contacto].</p>
      <h3 style={H3}>7. Contacto</h3>
      <p style={P}>Para cualquier duda sobre privacidad, escríbenos a [email de contacto].</p>
    </div>
  );
}

function Cookies() {
  return (
    <div>
      <h3 style={H3}>1. Qué son las cookies</h3>
      <p style={P}>Pequeños archivos que se guardan en tu dispositivo para que la web funcione y para entender cómo se usa.</p>
      <h3 style={H3}>2. Cookies que usamos</h3>
      <p style={{ ...P, marginBottom: 8 }}>Necesarias — imprescindibles para que la web funcione.</p>
      <p style={{ ...P, marginBottom: 8 }}>Analíticas — nos ayudan a mejorar, solo si las aceptas.</p>
      <p style={P}>Marketing — para medir campañas, solo si las aceptas. [Listado a completar.]</p>
      <h3 style={H3}>3. Cómo gestionarlas</h3>
      <p style={P}>Puedes aceptarlas o rechazarlas desde el aviso inicial y cambiar la configuración de tu navegador cuando quieras.</p>
      <h3 style={H3}>4. Cambios</h3>
      <p style={P}>Podemos actualizar esta política; publicaremos aquí cualquier cambio.</p>
    </div>
  );
}

export function LegalModal({ view, onClose }: { view: "privacidad" | "cookies" | null; onClose: () => void }) {
  const title = view === "cookies" ? "Política de cookies" : "Política de privacidad";
  return (
    <AnimatePresence>
      {view && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 70,
            background: "rgba(5,5,5,0.9)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            overflowY: "auto",
          }}
        >
          <div style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(76px,12vh,120px) clamp(24px,6vw,40px) 80px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, marginBottom: 30 }}>
              <h2 style={{ fontWeight: 700, fontSize: "clamp(1.8rem,4.6vw,2.8rem)", letterSpacing: "-0.03em", margin: 0, color: "#F4F1EA" }}>{title}</h2>
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="hover:bg-white/10"
                style={{
                  flex: "none",
                  width: 46,
                  height: 46,
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.16)",
                  background: "rgba(255,255,255,0.04)",
                  color: "#F4F1EA",
                  fontSize: "1.4rem",
                  lineHeight: 1,
                  transition: "background .3s",
                }}
              >
                ×
              </button>
            </div>
            <p
              style={{
                fontWeight: 600,
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                lineHeight: 1.6,
                color: "var(--accent)",
                background: "var(--glow)",
                borderRadius: 12,
                padding: "13px 16px",
                margin: "0 0 34px",
              }}
            >
              [ TEXTO ORIENTATIVO — DEBE REVISARLO UN PROFESIONAL LEGAL ANTES DE PUBLICAR ]
            </p>
            {view === "privacidad" ? <Privacidad /> : <Cookies />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
