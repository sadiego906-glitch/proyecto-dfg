"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Wrench, Lightbulb, Headphones } from "lucide-react";
import Button from "@/components/ui/Button";

const advantages = [
  {
    icon: Shield,
    title: "Calidad homologada",
    description: "Repuestos certificados bajo estándares europeos de precisión.",
  },
  {
    icon: Headphones,
    title: "Respaldo postventa",
    description: "Equipo técnico disponible para soporte y seguimiento.",
  },
  {
    icon: Lightbulb,
    title: "Desarrollos exclusivos",
    description: "Soluciones propias sin equivalente en el mercado.",
  },
  {
    icon: Wrench,
    title: "Soporte técnico",
    description: "Asesoría especializada en aplicación e instalación.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export default function WhyDFG() {
  return (
    <section
      aria-label="Por qué elegir DFG"
      className="relative overflow-hidden diagonal-both"
      style={{ paddingBlock: "clamp(5rem, 10vw, 9rem)" }}
    >
      {/* ── IMAGEN DE FONDO — colectores industriales ── */}
      <Image
        src="/images/textures/manifolds-grid.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={80}
        className="object-cover object-center"
        aria-hidden="true"
      />

      {/* Overlay oscuro con tinte rojo DFG — garantiza legibilidad */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#D72323]/85"
      />

      {/* Capa de oscurecimiento adicional para contraste de texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/55"
      />

      <div className="relative z-10 container-dfg">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              className="text-white font-bold mb-6"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 3rem)",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
              }}
            >
              Más que un proveedor.
              <br />
              <span className="opacity-80">Somos tu socio estratégico.</span>
            </h2>
            <p className="text-white/80 text-base leading-relaxed mb-8 max-w-[480px]">
              En DFG no solo entregamos repuestos: construimos relaciones de largo
              plazo basadas en calidad garantizada, soporte real y compromiso con
              la operación de tu flota.
            </p>
            <Button
              variant="secondary"
              size="lg"
              href="/nosotros"
              className="btn-white-on-red"
            >
              Conocer nuestra historia
            </Button>
          </motion.div>

          {/* Right — 2x2 grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 gap-4"
          >
            {advantages.map((adv) => {
              const Icon = adv.icon;
              return (
                <motion.div
                  key={adv.title}
                  variants={itemVariants}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-5 border border-white/20"
                >
                  <Icon
                    size={24}
                    className="text-white mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="text-white font-medium text-sm mb-1">
                    {adv.title}
                  </h3>
                  <p className="text-white/70 text-xs leading-snug">
                    {adv.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
