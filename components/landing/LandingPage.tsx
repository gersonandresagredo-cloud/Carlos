"use client";

import { useEffect, useState } from "react";
import { GrainOverlay } from "@/components/landing/GrainOverlay";
import { ParticlesCanvas } from "@/components/landing/ParticlesCanvas";
import { CustomCursor } from "@/components/landing/CustomCursor";
import { Menu } from "@/components/landing/Menu";
import { Hero } from "@/components/landing/sections/Hero";
import { PhotoStrip } from "@/components/landing/sections/PhotoStrip";
import { Problem } from "@/components/landing/sections/Problem";
import { Solution } from "@/components/landing/sections/Solution";
import { Proceso } from "@/components/landing/sections/Proceso";
import { QuienSoy } from "@/components/landing/sections/QuienSoy";
import { Servicios } from "@/components/landing/sections/Servicios";
import { Contacto } from "@/components/landing/sections/Contacto";
import { Footer } from "@/components/landing/Footer";
import { ChatAssistant } from "@/components/landing/ChatAssistant";
import { LegalModal } from "@/components/landing/LegalModal";
import { CookieBanner } from "@/components/landing/CookieBanner";

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [legalView, setLegalView] = useState<"privacidad" | "cookies" | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setChatOpen(false);
        setLegalView(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div style={{ position: "relative", overflowX: "clip", minHeight: "100vh" }}>
      <ParticlesCanvas />
      <GrainOverlay />
      <CustomCursor />

      <Menu
        open={menuOpen}
        onToggle={() => setMenuOpen((v) => !v)}
        onClose={() => setMenuOpen(false)}
        onOpenChat={() => setChatOpen(true)}
      />

      <main style={{ position: "relative", zIndex: 2 }}>
        <Hero onOpenChat={() => setChatOpen(true)} />
        <PhotoStrip />
        <Problem />
        <Solution />
        <Proceso />
        <QuienSoy />
        <Servicios />
        <Contacto onOpenChat={() => setChatOpen(true)} />
      </main>

      <Footer onOpenPrivacy={() => setLegalView("privacidad")} onOpenCookies={() => setLegalView("cookies")} />

      <ChatAssistant open={chatOpen} onToggle={() => setChatOpen((v) => !v)} onClose={() => setChatOpen(false)} />

      <LegalModal view={legalView} onClose={() => setLegalView(null)} />

      <CookieBanner onOpenCookies={() => setLegalView("cookies")} />
    </div>
  );
}
