import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";
import DistributorForm from "@/components/sections/DistributorForm";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Habla con el equipo comercial de DFG. Solicita cotizaciones, conviértete en distribuidor o consulta sobre repuestos heavy-duty para tu flota.",
  alternates: { canonical: "https://dfgtruckparts.com/contacto" },
};

// ─── FAQ DATA ─────────────────────────────────────────────────────────────────
const FAQ = [
  {
    q: "¿DFG vende al retail?",
    a: "No. DFG opera exclusivamente como importadora directa y distribuidora mayorista B2B. Solo trabajamos con distribuidores autorizados.",
  },
  {
    q: "¿Cómo me convierto en distribuidor?",
    a: "Completa el formulario de esta página. Un ejecutivo comercial te contactará en menos de 48 horas para evaluar tu zona, volumen y portafolio.",
  },
  {
    q: "¿Tienen soporte técnico postventa?",
    a: "Sí. Contamos con un equipo técnico especializado disponible para consultas de aplicación, instalación y especificaciones de cada referencia.",
  },
  {
    q: "¿En qué países operan actualmente?",
    a: "Perú (sede), Ecuador y Bolivia con distribución activa. Colombia y Chile en expansión. Consulta nuestra red completa en /distribuidores.",
  },
  {
    q: "¿Cuánto demora el proceso de cotización?",
    a: "Una vez recibida tu solicitud, nuestro equipo comercial te envía la cotización en un máximo de 24 horas hábiles.",
  },
];

// ─── PÁGINA ───────────────────────────────────────────────────────────────────
export default function ContactoPage() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">

      {/* ── HERO HEADER ──────────────────────────────────────────────────── */}
      <section
        className="pt-32 pb-14 bg-[#0A0A0A]"
        aria-label="Header — Contacto"
      >
        <div className="container-dfg">
          <SectionLabel text="Contacto" />
          <h1
            className="text-white font-bold mb-3"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: "1.05",
              letterSpacing: "-0.03em",
            }}
          >
            Hablemos de
            <br />
            <span className="text-[#D72323]">tu operación.</span>
          </h1>
          <p
            className="text-[#7A7A7A] text-base leading-relaxed max-w-[480px]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Nuestro equipo comercial está listo para atenderte. Cuéntanos qué
            necesitas y te respondemos en menos de 48 horas.
          </p>
        </div>
      </section>

      {/* ── SPLIT: INFO DE CONTACTO ───────────────────────────────────────── */}
      <section
        className="bg-[#0A0A0A]"
        style={{ paddingBottom: "clamp(3rem, 6vw, 5rem)" }}
        aria-label="Información de contacto"
      >
        <div className="container-dfg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

            {/* Card: Email */}
            <ContactCard
              icon={<Mail size={18} className="text-[#D72323]" aria-hidden="true" />}
              titulo="Email comercial"
            >
              <a
                href="mailto:comercial@dfgtruckparts.com"
                className="text-[#C4C4C4] hover:text-[#D72323] transition-colors duration-200 text-sm"
                style={{ fontFamily: "var(--font-body)" }}
              >
                comercial@dfgtruckparts.com
              </a>
              <p className="text-[#7A7A7A] text-xs mt-1" style={{ fontFamily: "var(--font-body)" }}>
                Cotizaciones · Distribución · Soporte
              </p>
            </ContactCard>

            {/* Card: WhatsApp */}
            <ContactCard
              icon={<Phone size={18} className="text-[#D72323]" aria-hidden="true" />}
              titulo="WhatsApp directo"
            >
              <a
                href="https://wa.me/51999000000?text=Hola%20DFG%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C4C4C4] hover:text-[#D72323] transition-colors duration-200 text-sm"
                style={{ fontFamily: "var(--font-body)" }}
              >
                +51 999 000 000
              </a>
              <p className="text-[#7A7A7A] text-xs mt-1" style={{ fontFamily: "var(--font-body)" }}>
                Respuesta rápida · Lun–Vie 8:00–18:00
              </p>
            </ContactCard>

            {/* Card: Horario y sede */}
            <ContactCard
              icon={<Clock size={18} className="text-[#D72323]" aria-hidden="true" />}
              titulo="Horario de atención"
            >
              <p className="text-[#C4C4C4] text-sm" style={{ fontFamily: "var(--font-body)" }}>
                Lun–Vie · 8:00 – 18:00 (PET)
              </p>
              <p className="text-[#7A7A7A] text-xs mt-1 flex items-center gap-1" style={{ fontFamily: "var(--font-body)" }}>
                <MapPin size={10} aria-hidden="true" />
                Lima, Perú — Sede central
              </p>
            </ContactCard>

          </div>
        </div>
      </section>

      {/* ── FORMULARIO PRINCIPAL ──────────────────────────────────────────── */}
      <DistributorForm />

      {/* ── FAQ ACCORDION ────────────────────────────────────────────────── */}
      <section
        className="bg-[#0A0A0A]"
        style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)" }}
        aria-label="Preguntas frecuentes"
      >
        <div className="container-dfg max-w-[720px]">
          <div className="mb-10">
            <SectionLabel text="FAQ" />
            <h2
              className="text-white font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.4rem, 3vw, 2rem)",
              }}
            >
              Preguntas frecuentes
            </h2>
          </div>

          <dl className="flex flex-col gap-3">
            {FAQ.map((item, i) => (
              <div
                key={i}
                className="bg-[#161616] border border-[#1E1E1E] rounded-lg px-5 py-4
                           hover:border-[#D72323]/30 transition-colors duration-300"
              >
                <dt
                  className="text-white font-medium text-sm mb-2 flex items-start gap-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <span
                    className="text-[#D72323] text-xs font-black mt-0.5 flex-shrink-0"
                    style={{ fontFamily: "var(--font-heading)" }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.q}
                </dt>
                <dd
                  className="text-[#7A7A7A] text-sm leading-relaxed pl-6"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── CTA FINAL — Ver red de distribuidores ────────────────────────── */}
      <section
        className="bg-[#111111] border-t border-[#1E1E1E]"
        style={{ paddingBlock: "clamp(2.5rem, 5vw, 4rem)" }}
        aria-label="Ver red de distribuidores"
      >
        <div className="container-dfg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p
              className="text-white font-medium text-base mb-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ¿Buscas un distribuidor autorizado cerca de ti?
            </p>
            <p
              className="text-[#7A7A7A] text-sm"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Consulta nuestra red de más de 20 puntos en Latinoamérica.
            </p>
          </div>
          <a
            href="/distribuidores"
            className="flex-shrink-0 inline-flex items-center gap-2 border border-[#D72323] text-[#D72323]
                       font-medium text-sm uppercase tracking-[0.08em] px-6 py-3 rounded-[4px]
                       hover:bg-[#D72323] hover:text-white transition-colors duration-200"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Ver red regional
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ── FOOTER SOCIAL STRIP ──────────────────────────────────────────── */}
      <section
        className="bg-[#0A0A0A] border-t border-[#1E1E1E]"
        style={{ paddingBlock: "clamp(2rem, 4vw, 3rem)" }}
        aria-label="Redes sociales"
      >
        <div className="container-dfg flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-[#7A7A7A] text-sm"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Síguenos para novedades del catálogo, desarrollos exclusivos y más.
          </p>
          <a
            href="https://linkedin.com/company/dfgtruckparts"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#7A7A7A] hover:text-white transition-colors duration-200 text-sm"
            style={{ fontFamily: "var(--font-body)" }}
            aria-label="DFG Truck Parts en LinkedIn (abre en nueva pestaña)"
          >
            {/* LinkedIn SVG — lucide-react v1 usa "Link2" en lugar de "Linkedin" */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn DFG Truck Parts
          </a>
        </div>
      </section>

    </div>
  );
}

// ─── COMPONENTE AUXILIAR ──────────────────────────────────────────────────────
function ContactCard({
  icon,
  titulo,
  children,
}: {
  icon: React.ReactNode;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#161616] border border-[#1E1E1E] rounded-lg p-5 hover:border-[#D72323]/30 transition-colors duration-300">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h3
          className="text-white font-medium text-sm"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {titulo}
        </h3>
      </div>
      {children}
    </div>
  );
}
