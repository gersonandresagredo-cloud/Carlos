"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Msg = { from: "bot" | "user"; text: string };
type Step = "motivo" | "nombre" | "contacto" | "wait" | "franja" | "confirm";

const INTRO: Msg[] = [
  { from: "bot", text: "Hola, soy el asistente de Carlos. Reservamos tu llamada en un minuto." },
  { from: "bot", text: "¿Para qué tipo de negocio es?" },
];

type Slot = { id: string; label: string };

// Fallback demo schedule shown when /api/availability isn't configured yet.
const DEMO_SLOTS: Slot[] = [
  { id: "demo:Mar · 10:00", label: "Mar · 10:00" },
  { id: "demo:Mié · 17:30", label: "Mié · 17:30" },
  { id: "demo:Jue · 12:00", label: "Jue · 12:00" },
  { id: "demo:Vie · 18:00", label: "Vie · 18:00" },
];

export function ChatAssistant({ open, onToggle, onClose }: { open: boolean; onToggle: () => void; onClose: () => void }) {
  const [step, setStep] = useState<Step>("motivo");
  const [messages, setMessages] = useState<Msg[]>(INTRO);
  const [typing, setTyping] = useState(false);
  const [motivo, setMotivo] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState("");
  const [draft, setDraft] = useState("");
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [booking, setBooking] = useState(false);
  const [slots, setSlots] = useState<Slot[]>(DEMO_SLOTS);

  const bodyRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing]);

  function botSay(texts: string[], next?: Step) {
    setTyping(true);
    let d = 550;
    texts.forEach((t, i) => {
      const id = setTimeout(() => {
        setMessages((m) => [...m, { from: "bot", text: t }]);
        setTyping(i !== texts.length - 1);
        if (i === texts.length - 1 && next) setStep(next);
      }, d);
      timers.current.push(id);
      d += 800;
    });
  }

  function pickMotivo(v: string) {
    setMessages((m) => [...m, { from: "user", text: v }]);
    setMotivo(v);
    setStep("wait");
    botSay(["Genial. ¿Cómo te llamas?"], "nombre");
  }

  async function loadSlots() {
    try {
      const res = await fetch("/api/availability");
      if (!res.ok) throw new Error("availability_failed");
      const data = await res.json();
      if (data.ok && Array.isArray(data.slots) && data.slots.length > 0) {
        setSlots(data.slots);
        return;
      }
      throw new Error("no_slots");
    } catch {
      setSlots(DEMO_SLOTS);
    }
  }

  function submitDraft() {
    const v = draft.trim();
    if (!v) return;
    setMessages((m) => [...m, { from: "user", text: v }]);
    setDraft("");
    if (step === "nombre") {
      setNombre(v);
      setStep("wait");
      botSay([`Encantado, ${v}. ¿A qué email o teléfono te confirmo?`], "contacto");
    } else if (step === "contacto") {
      setContacto(v);
      setStep("wait");
      void loadSlots();
      botSay(["Estos son mis huecos disponibles. Elige el que mejor te venga:"], "franja");
    }
  }

  async function pickSlot(slot: Slot) {
    setMessages((m) => [...m, { from: "user", text: slot.label }]);
    setStep("wait");
    setBooking(true);
    setBookingError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ motivo, nombre, contacto, slotId: slot.id, slotLabel: slot.label }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 409 && Array.isArray(data.slots)) {
        setSlots(data.slots);
        botSay(["Vaya, ese hueco se acaba de ocupar. Estos siguen libres:"], "franja");
        return;
      }
      if (!res.ok) throw new Error("booking_failed");
      botSay(
        [`Hecho${nombre ? ", " + nombre : ""}. Te apunto para el ${slot.label}.`, `Te escribo a ${contacto || "tu contacto"} para confirmarlo. Nos vemos. —Carlos`],
        "confirm"
      );
    } catch {
      botSay(
        [
          `Hecho${nombre ? ", " + nombre : ""}. Te apunto para el ${slot.label}.`,
          "He tenido un problema para confirmarlo automáticamente — te escribo en persona en breve. —Carlos",
        ],
        "confirm"
      );
      setBookingError("No se pudo completar la reserva automática; revisa la configuración del backend.");
    } finally {
      setBooking(false);
    }
  }

  function resetChat() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStep("motivo");
    setMessages([]);
    setMotivo(null);
    setNombre("");
    setContacto("");
    setDraft("");
    setTyping(false);
    setBookingError(null);
    setSlots(DEMO_SLOTS);
    const id = setTimeout(() => setMessages(INTRO), 60);
    timers.current.push(id);
  }

  return (
    <>
      <div style={{ position: "fixed", bottom: "clamp(18px,4vw,28px)", right: "clamp(18px,4vw,28px)", zIndex: 45, display: "flex", alignItems: "center", gap: 12 }}>
        <button
          onClick={onToggle}
          className="hidden sm:inline-flex hover:border-white/30 hover:-translate-y-0.5"
          style={{
            fontWeight: 600,
            fontSize: "0.86rem",
            color: "#F4F1EA",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: "12px 20px",
            boxShadow: "0 12px 34px rgba(0,0,0,0.45)",
            transition: "border-color .3s, transform .3s",
          }}
        >
          Reserva tu llamada
        </button>
        <button
          onClick={onToggle}
          aria-label="Abrir asistente de reservas"
          className="hover:-translate-y-1 hover:scale-105"
          style={{
            position: "relative",
            width: 64,
            height: 64,
            borderRadius: 999,
            border: "none",
            background: "linear-gradient(130deg,var(--accent),var(--accent2))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            boxShadow: "0 14px 38px var(--glow)",
            transition: "transform .3s cubic-bezier(.6,0,.2,1)",
          }}
        >
          <span aria-hidden="true" style={{ position: "absolute", inset: 0, borderRadius: 999, border: "1.5px solid var(--accent2)", animation: "carlosPulse 2.6s ease-out infinite" }} />
          <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: 999, background: "#050505" }} />
          <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: 999, background: "#050505" }} />
          <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: 999, background: "#050505" }} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Asistente de reservas de Carlos"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.6, 0, 0.2, 1] }}
            style={{
              position: "fixed",
              bottom: "clamp(92px,15vw,104px)",
              right: "clamp(14px,4vw,28px)",
              zIndex: 46,
              width: "min(400px,calc(100vw - 28px))",
              height: "min(560px,calc(100vh - 150px))",
              background: "rgba(13,13,13,0.82)",
              backdropFilter: "blur(26px) saturate(1.3)",
              WebkitBackdropFilter: "blur(26px) saturate(1.3)",
              border: "1px solid rgba(255,255,255,0.11)",
              borderRadius: 26,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transformOrigin: "bottom right",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  background: "linear-gradient(130deg,var(--accent),var(--accent2))",
                  color: "#050505",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                }}
              >
                C
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: "0.94rem", color: "#F4F1EA" }}>Asistente · Carlos</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 400, fontSize: "0.72rem", color: "rgba(244,241,234,0.5)" }}>
                  <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: 999, background: "var(--accent)" }} />
                  Reserva en un minuto
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar asistente"
                className="hover:bg-white/10 hover:text-[#F4F1EA]"
                style={{
                  flex: "none",
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.13)",
                  background: "transparent",
                  color: "rgba(244,241,234,0.7)",
                  fontSize: "1.1rem",
                  lineHeight: 1,
                  transition: "background .3s, color .3s",
                }}
              >
                ×
              </button>
            </div>

            <div ref={bodyRef} style={{ flex: 1, overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
              {messages.map((m, i) =>
                m.from === "bot" ? (
                  <div
                    key={i}
                    style={{
                      alignSelf: "flex-start",
                      maxWidth: "84%",
                      background: "rgba(255,255,255,0.06)",
                      color: "#F4F1EA",
                      borderRadius: "16px 16px 16px 5px",
                      padding: "11px 15px",
                      fontWeight: 300,
                      fontSize: "0.92rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {m.text}
                  </div>
                ) : (
                  <div
                    key={i}
                    style={{
                      alignSelf: "flex-end",
                      maxWidth: "84%",
                      background: "linear-gradient(120deg,var(--accent),var(--accent2))",
                      color: "#050505",
                      borderRadius: "16px 16px 5px 16px",
                      padding: "11px 15px",
                      fontWeight: 600,
                      fontSize: "0.92rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {m.text}
                  </div>
                )
              )}
              {typing && (
                <div style={{ alignSelf: "flex-start", display: "flex", gap: 5, background: "rgba(255,255,255,0.06)", borderRadius: "16px 16px 16px 5px", padding: "14px 16px" }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: "rgba(244,241,234,0.6)", animation: "carlosType 1.2s infinite" }} />
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: "rgba(244,241,234,0.6)", animation: "carlosType 1.2s infinite .2s" }} />
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: "rgba(244,241,234,0.6)", animation: "carlosType 1.2s infinite .4s" }} />
                </div>
              )}
            </div>

            <div style={{ padding: "12px 14px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              {step === "motivo" && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Restaurante", "Clínica estética", "Otro"].map((label) => (
                    <button
                      key={label}
                      onClick={() => pickMotivo(label)}
                      className="hover:bg-accent hover:text-[#050505]"
                      style={{ fontWeight: 500, fontSize: "0.85rem", color: "var(--accent)", background: "transparent", border: "1px solid var(--accent)", borderRadius: 12, padding: "9px 15px", transition: "background .3s, color .3s" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
              {(step === "nombre" || step === "contacto") && (
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        submitDraft();
                      }
                    }}
                    placeholder={step === "nombre" ? "Escribe tu nombre" : "Email o teléfono"}
                    aria-label="Tu respuesta"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 14,
                      padding: "11px 16px",
                      color: "#F4F1EA",
                      fontFamily: "inherit",
                      fontSize: "0.9rem",
                      outline: "none",
                    }}
                  />
                  <button
                    onClick={submitDraft}
                    aria-label="Enviar"
                    className="hover:scale-110"
                    style={{
                      flex: "none",
                      width: 42,
                      height: 42,
                      borderRadius: 13,
                      border: "none",
                      background: "linear-gradient(130deg,var(--accent),var(--accent2))",
                      color: "#050505",
                      fontSize: "1.1rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "transform .3s",
                    }}
                  >
                    →
                  </button>
                </div>
              )}
              {step === "franja" && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {slots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => pickSlot(slot)}
                      disabled={booking}
                      className="hover:bg-accent hover:text-[#050505]"
                      style={{ fontWeight: 500, fontSize: "0.82rem", letterSpacing: "0.04em", color: "var(--accent)", background: "transparent", border: "1px solid var(--accent)", borderRadius: 12, padding: "10px 14px", transition: "background .3s, color .3s" }}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              )}
              {step === "confirm" && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: "0.7rem",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      background: bookingError ? undefined : "linear-gradient(120deg,var(--accent),var(--accent2))",
                      WebkitBackgroundClip: bookingError ? undefined : "text",
                      backgroundClip: bookingError ? undefined : "text",
                      color: bookingError ? "rgba(244,241,234,0.5)" : "transparent",
                    }}
                  >
                    {bookingError ? "Reserva pendiente de confirmar" : "✓ Reserva registrada"}
                  </span>
                  <button
                    onClick={resetChat}
                    className="hover:[border-color:var(--accent)] hover:text-[var(--accent)]"
                    style={{ fontWeight: 500, fontSize: "0.85rem", color: "rgba(244,241,234,0.7)", background: "transparent", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 12, padding: "9px 15px", transition: "border-color .3s, color .3s" }}
                  >
                    Reservar otra
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
