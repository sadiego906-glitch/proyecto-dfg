"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/shared/SectionLabel";
import { PORTAL_FEATURES } from "@/lib/mock-data";
import { FileText, MessageSquare, Package, Layers, User, BarChart2 } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  FileText,
  MessageSquare,
  Package,
  Layers,
  User,
  BarChart2,
};

const portalFeaturesList = [
  "Catálogo técnico digital con fichas descargables",
  "Solicitud de cotizaciones en línea",
  "Seguimiento de pedidos en tiempo real",
  "Materiales de marketing exclusivos",
  "Acceso a tu ejecutivo comercial asignado",
];

export default function PortalPreview() {
  return (
    <section
      aria-label="Portal de Distribuidores DFG"
      className="bg-[#0F0F0F] section-padding"
    >
      <div className="container-dfg">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel text="Portal de Distribuidores" />
            <h2
              className="text-white font-bold mb-6"
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                lineHeight: "1.1",
              }}
            >
              Tu operación, organizada
              <br />
              en un solo lugar.
            </h2>

            <ul className="flex flex-col gap-3 mb-8" role="list">
              {portalFeaturesList.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-[#D72323] flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-[#C4C4C4] text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col xs:flex-row gap-3">
              <Button variant="primary" href="/portal">
                Solicitar Acceso al Portal
              </Button>
              <Button variant="ghost" href="/portal">
                Ya tengo cuenta — Ingresar →
              </Button>
            </div>
          </motion.div>

          {/* Right — dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="bg-[#161616] rounded-xl border border-[#1E1E1E] p-6 overflow-hidden"
              style={{ boxShadow: "0 8px 40px rgba(215, 35, 35, 0.25)" }}
              aria-label="Vista previa del portal de distribuidores"
            >
              {/* Fake titlebar */}
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-[#1E1E1E]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#D72323]" aria-hidden="true" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                <span className="ml-3 text-xs text-[#3A3A3A] font-mono">
                  portal.dfgtruckparts.com/dashboard
                </span>
              </div>

              {/* Mock metrics */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { label: "Cotizaciones activas", value: "3", trend: "↑" },
                  { label: "Pedidos en tránsito", value: "1", trend: "—" },
                  { label: "Referencias favoritas", value: "24", trend: "↑" },
                  { label: "Ejecutivo asignado", value: "Carlos M.", trend: "" },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-[#0F0F0F] rounded-lg p-3 border border-[#1E1E1E]"
                  >
                    <p className="text-[#7A7A7A] text-[0.65rem] uppercase tracking-wide mb-1">
                      {metric.label}
                    </p>
                    <p className="text-white font-bold text-lg">
                      {metric.value}{" "}
                      {metric.trend && (
                        <span className="text-[#D72323] text-sm">{metric.trend}</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mock table row */}
              <div className="border border-[#1E1E1E] rounded-lg overflow-hidden">
                <div className="bg-[#0F0F0F] px-4 py-2 border-b border-[#1E1E1E]">
                  <p className="text-[0.65rem] text-[#7A7A7A] uppercase tracking-wide">
                    Cotizaciones recientes
                  </p>
                </div>
                {[
                  { id: "DFG-2025-001", refs: 12, status: "Confirmada", color: "#22C55E" },
                  { id: "DFG-2025-002", refs: 5, status: "Procesando", color: "#3B82F6" },
                  { id: "DFG-2025-003", refs: 8, status: "En revisión", color: "#F59E0B" },
                ].map((quote) => (
                  <div
                    key={quote.id}
                    className="flex items-center justify-between px-4 py-2.5 border-b border-[#1A1A1A] last:border-0"
                  >
                    <span className="text-[#C4C4C4] text-xs font-mono">{quote.id}</span>
                    <span className="text-[#7A7A7A] text-xs">{quote.refs} refs</span>
                    <span
                      className="text-[0.65rem] px-2 py-0.5 rounded-full font-medium"
                      style={{
                        color: quote.color,
                        backgroundColor: quote.color + "20",
                      }}
                    >
                      {quote.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
