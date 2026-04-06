"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/shared/SectionLabel";

// ─── Datos técnicos reales — Catálogo DFG 2025 ───────────────────────────
const TECH_LABELS = [
  {
    id: "label-1",
    ref: "Ref. 1607079",
    title: "Barra V Suspensión Neumática",
    detail: "662 mm · Volvo FH / FM / FMX",
  },
  {
    id: "label-2",
    ref: "Ref. 20582212",
    title: "Bolsa de Aire Posterior",
    detail: "Con Base · FH12 / FM12 / FL16",
  },
  {
    id: "label-3",
    ref: "Ref. 1629405",
    title: "Amortiguador Posterior OJO/PUNTA",
    detail: "70 × 46 cm · Volvo FH12 / 16",
  },
  {
    id: "label-4",
    ref: "Ref. 20702095",
    title: "Kit Goma Barra Templadora",
    detail: "95 mm H21×130 · FH / FM / FL10",
  },
];

const trustAnchors = [
  "+18 años en el mercado",
  "Presencia en 5 países",
  "+500 referencias",
];

// ─── Variantes de animación ────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, delay },
});

export default function HeroSection() {
  const [activeLabel, setActiveLabel] = useState(0);

  // Rotar etiquetas técnicas cada 3.5 s — toque tecnológico sin costo de scroll
  useEffect(() => {
    const id = setInterval(
      () => setActiveLabel((prev) => (prev + 1) % TECH_LABELS.length),
      3500
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative h-screen overflow-hidden bg-[#0A0A0A] flex items-center"
      aria-label="Hero — DFG Repuestos Heavy Duty"
    >
      {/* ── VIDEO DE FONDO — autoplay, sin pausa, sin intervención del usuario ── */}
      {/*
        preload="metadata" — descarga solo la metadata y el primer frame del poster.
        El video completo se buffer de forma progresiva una vez que el resto
        de la página está cargada. Evita competir con recursos críticos (LCP).
        El poster actúa como placeholder visible mientras el video se carga.
      */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-fallback.jpg"
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/hero-dfg-video.mp4" type="video/mp4" />
      </video>

      {/* ── OVERLAYS ────────────────────────────────────────────────────────── */}
      {/* Gradiente direccional: protege legibilidad del texto */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/25 z-[1]"
        aria-hidden="true"
      />
      {/* Gradiente inferior: suaviza transición a la sección siguiente */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0A0A0A] to-transparent z-[2]"
        aria-hidden="true"
      />
      {/* Patrón diagonal DFG — sutil, solo visible en pantallas grandes */}
      <div
        className="absolute inset-0 opacity-[0.02] z-[1] hidden lg:block"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #D72323 0px, #D72323 1px, transparent 1px, transparent 60px)",
        }}
        aria-hidden="true"
      />

      {/* ── NÚMERO GRÁFICO 2007 ─────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 text-[clamp(10rem,25vw,24rem)] font-black leading-none tracking-tighter text-white/[0.02] select-none pointer-events-none z-[2]"
        style={{ fontFamily: "'Now', sans-serif" }}
      >
        2007
      </div>

      {/* ── CONTENIDO PRINCIPAL ─────────────────────────────────────────────── */}
      <div className="relative z-10 container-dfg pt-24 pb-20 w-full">
        <div className="max-w-[600px]">
          {/* Label de categoría */}
          <motion.div {...fadeUp(0.15)}>
            <SectionLabel text="Repuestos Heavy Duty — B2B" />
          </motion.div>

          {/* Headline display */}
          <motion.h1
            {...fadeUp(0.25)}
            className="text-display uppercase text-white mb-6"
            style={{ letterSpacing: "-0.03em", lineHeight: "1.05" }}
          >
            Excelencia
            <br />
            en cada
            <br />
            <span className="text-[#D72323]">pieza.</span>
          </motion.h1>

          {/* Bajada */}
          <motion.p
            {...fadeUp(0.38)}
            className="text-[#C4C4C4] text-base md:text-lg leading-relaxed mb-10 max-w-[500px]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Desde 2007 respaldamos flotas, distribuidores y operaciones en toda
            Sudamérica con repuestos de precisión y calidad europea.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp(0.48)}
            className="flex flex-col xs:flex-row gap-4 mb-10"
          >
            <Button
              variant="primary"
              size="lg"
              href="/contacto"
              icon={<ArrowRight size={18} />}
            >
              Conviértete en Distribuidor
            </Button>
            <Button variant="ghost" size="lg" href="/productos">
              Ver Catálogo →
            </Button>
          </motion.div>

          {/* Trust anchors */}
          <motion.div
            {...fadeIn(0.65)}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
            aria-label="Credenciales de confianza"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {trustAnchors.map((anchor, i) => (
              <span
                key={i}
                className="flex items-center gap-2 text-sm text-[#7A7A7A]"
              >
                {i > 0 && (
                  <span aria-hidden="true" className="text-[#3A3A3A]">
                    |
                  </span>
                )}
                <span className="text-[#22C55E] text-xs" aria-hidden="true">
                  ✓
                </span>
                {anchor}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── ETIQUETAS TÉCNICAS ROTATIVAS (desktop) ──────────────────────────── */}
      {/* Aparecen una a la vez, rotan cada 3.5 s con AnimatePresence */}
      <div
        className="hidden lg:flex absolute right-[clamp(1.5rem,5vw,6rem)] top-1/2 -translate-y-1/2 z-10 w-72 flex-col items-end pointer-events-none"
        aria-hidden="true"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={TECH_LABELS[activeLabel].id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-end gap-1.5"
          >
            {/* Línea de conexión con punto */}
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                className="h-[1px] w-24 bg-[#D72323] origin-right"
              />
              <div className="w-2 h-2 rounded-full bg-[#D72323] flex-shrink-0" />
            </div>

            {/* Datos técnicos */}
            <div className="text-right">
              <p
                className="text-[0.6rem] font-medium text-[#D72323] uppercase tracking-[0.12em] mb-0.5"
                style={{ fontFamily: "'Now', sans-serif" }}
              >
                {TECH_LABELS[activeLabel].ref}
              </p>
              <p
                className="text-white text-sm font-medium leading-tight"
                style={{ fontFamily: "'Now', sans-serif" }}
              >
                {TECH_LABELS[activeLabel].title}
              </p>
              <p
                className="text-[#7A7A7A] text-xs mt-0.5"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {TECH_LABELS[activeLabel].detail}
              </p>
            </div>

            {/* Indicador de posición — 4 dots */}
            <div className="flex items-center gap-1.5 mt-2">
              {TECH_LABELS.map((_, i) => (
                <div
                  key={i}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === activeLabel ? "16px" : "4px",
                    height: "4px",
                    backgroundColor:
                      i === activeLabel ? "#D72323" : "#3A3A3A",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── INDICADOR DE SCROLL ─────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        {...fadeIn(1.1)}
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-[#3A3A3A]" />
        </motion.div>
      </motion.div>

      {/* ── DIAGONAL DFG — transición a la sección siguiente ────────────────── */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-20 bg-[#111111] z-[3]"
        style={{ clipPath: "polygon(0 70%, 100% 0%, 100% 100%, 0% 100%)" }}
      />
    </section>
  );
}
