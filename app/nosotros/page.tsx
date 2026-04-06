import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Desde 2007, DFG respalda flotas y distribuidores en toda Sudamérica con repuestos heavy-duty de precisión europea. Conoce nuestra historia, valores y presencia regional.",
  alternates: { canonical: "https://dfgtruckparts.com/nosotros" },
};

// ─── HITOS CRONOLÓGICOS ───────────────────────────────────────────────────
const TIMELINE = [
  {
    year: "2007",
    title: "Fundación en Lima",
    body: "DFG nace como importadora directa de repuestos heavy-duty aftermarket, con foco en calidad homologada y precisión europea para el mercado peruano.",
  },
  {
    year: "2011",
    title: "Expansión a Ecuador",
    body: "Consolidado el mercado peruano, DFG extiende su red de distribución mayorista al Ecuador, duplicando su capacidad logística.",
  },
  {
    year: "2015",
    title: "Incorporación de Bolivia",
    body: "La tercera plaza sudamericana se suma al portafolio regional. DFG opera ya en tres países con catálogo unificado y soporte técnico centralizado.",
  },
  {
    year: "2020",
    title: "Desarrollos Exclusivos",
    body: "Primera línea de referencias DFG sin equivalente en el mercado aftermarket latinoamericano. Ingeniería propia para aplicaciones críticas en flotas de minería.",
  },
  {
    year: "2024",
    title: "Portal Digital B2B",
    body: "Lanzamiento del portal de distribuidores: catálogo técnico digital, cotizaciones en línea y seguimiento de pedidos en tiempo real.",
  },
];

// ─── VALORES ─────────────────────────────────────────────────────────────
const VALUES = [
  {
    number: "01",
    title: "Relaciones Genuinas",
    body: "Vínculos sólidos, comercio justo y acompañamiento real a cada distribuidor. No somos proveedores — somos socios estratégicos.",
  },
  {
    number: "02",
    title: "Excelencia que Inspira",
    body: "Hacemos las cosas bien desde la primera vez. Cada pieza que sale de nuestro portafolio ha pasado por estándares europeos de homologación.",
  },
  {
    number: "03",
    title: "Innovación Constante",
    body: "Desarrollamos nuevos productos y soluciones. La línea de referencias exclusivas DFG es evidencia de que el aftermarket puede ser mejor.",
  },
  {
    number: "04",
    title: "Compromiso y Adaptabilidad",
    body: "Nos movemos al ritmo de la industria. Si tu flota necesita una referencia especial, nuestro equipo técnico la encuentra o la desarrolla.",
  },
];

// ─── PRESENCIA REGIONAL ───────────────────────────────────────────────────
const COUNTRIES = [
  { name: "Perú", role: "Sede central — Lima", status: "Activo" },
  { name: "Ecuador", role: "Distribución mayorista", status: "Activo" },
  { name: "Bolivia", role: "Distribución mayorista", status: "Activo" },
  { name: "Colombia", role: "Próximamente", status: "En expansión" },
];

export default function NosotrosPage() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">

      {/* ── HERO SPLIT — imagen real / texto ────────────────────────────── */}
      <section
        className="grid grid-cols-1 lg:grid-cols-2 min-h-screen"
        aria-label="Hero — DFG Nosotros"
      >
        {/* Columna imagen — cruceta premium */}
        <div className="relative lg:sticky lg:top-0 lg:h-screen overflow-hidden bg-[#0F0F0F]">
          <Image
            src="/images/brand/u-joint-premium.jpg"
            alt="Cruceta de cardán DFG — ingeniería de precisión europea"
            fill
            priority
            quality={85}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {/* Overlay gradiente — protege legibilidad y acuerda con el tema oscuro */}
          <div
            className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r
                       from-[#0A0A0A]/20 via-transparent to-[#0A0A0A]/60"
            aria-hidden="true"
          />
          {/* Número decorativo */}
          <div
            className="absolute bottom-6 right-6 text-white/[0.06] font-black
                       text-[8rem] leading-none select-none pointer-events-none"
            style={{ fontFamily: "'Now', sans-serif" }}
            aria-hidden="true"
          >
            2007
          </div>
        </div>

        {/* Columna texto */}
        <div className="flex flex-col justify-center px-8 lg:px-16 pt-32 lg:pt-0 pb-20 lg:pb-0">
          <SectionLabel text="Nuestra Historia" />
          <h1
            className="text-white font-bold mb-6 uppercase"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: "1.05",
              letterSpacing: "-0.03em",
            }}
          >
            Nuestro
            <br />
            <span className="text-[#D72323]">Respaldo.</span>
          </h1>
          <p
            className="text-[#C4C4C4] text-base leading-relaxed mb-6 max-w-[480px]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Desde 2007, DFG opera como importadora directa y distribuidora
            mayorista de repuestos heavy-duty aftermarket en Sudamérica. No
            fabricamos ilusiones: entregamos piezas de precisión europea que
            mantienen las flotas en movimiento.
          </p>
          <p
            className="text-[#7A7A7A] text-sm leading-relaxed mb-10 max-w-[460px]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Nuestro modelo es simple: importación directa cross-trade desde
            China, homologación bajo estándares europeos, y distribución
            mayorista en Perú, Ecuador y Bolivia. Sin intermediarios
            innecesarios. Sin compromiso en la calidad.
          </p>
          {/* Métricas inline */}
          <div
            className="flex flex-wrap gap-x-8 gap-y-4 mb-10"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {[
              { value: "+18", label: "Años en el mercado" },
              { value: "3",   label: "Países de distribución" },
              { value: "+500", label: "Referencias en catálogo" },
            ].map((m) => (
              <div key={m.label}>
                <p
                  className="text-[#D72323] font-black text-3xl leading-none"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {m.value}
                </p>
                <p className="text-[#7A7A7A] text-xs uppercase tracking-wide mt-1">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 text-sm font-medium
                       text-[#D72323] hover:gap-3 transition-all duration-200"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Hablar con el equipo comercial
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── PROPÓSITO ─────────────────────────────────────────────────────── */}
      <section
        className="bg-[#D72323] diagonal-both"
        style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)" }}
        aria-label="Propósito DFG"
      >
        <div className="container-dfg text-center">
          <p
            className="text-white/60 text-xs uppercase tracking-[0.2em] mb-6"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Propósito de Marca
          </p>
          <blockquote
            className="text-white font-bold max-w-[800px] mx-auto"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.4rem, 3.5vw, 2.5rem)",
              lineHeight: "1.2",
              letterSpacing: "-0.02em",
            }}
          >
            "Hacer del transporte un acto de confianza hoy,
            <br className="hidden md:block" />
            para juntos recorrer el mañana."
          </blockquote>
          <p
            className="text-white/60 text-sm mt-6"
            style={{ fontFamily: "var(--font-body)" }}
          >
            — Propósito DFG
          </p>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────────────────────── */}
      <section
        className="bg-[#0A0A0A]"
        style={{ paddingBlock: "clamp(4rem, 8vw, 7rem)" }}
        aria-label="Historia DFG"
      >
        <div className="container-dfg">
          <div className="mb-12">
            <SectionLabel text="Trayectoria" />
            <h2
              className="text-white font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              }}
            >
              Dos décadas construyendo confianza
            </h2>
          </div>

          {/* Timeline vertical */}
          <div className="relative">
            {/* Línea vertical */}
            <div
              className="absolute left-[19px] top-0 bottom-0 w-[1px] bg-[#1E1E1E]"
              aria-hidden="true"
            />

            <ol className="flex flex-col gap-10 list-none">
              {TIMELINE.map((item, i) => (
                <li key={item.year} className="relative flex gap-8">
                  {/* Nodo */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-10 h-10 rounded-full bg-[#0A0A0A] border-2
                                 border-[#D72323] flex items-center justify-center z-10 relative"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#D72323]" />
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="pb-2">
                    <span
                      className="text-[#D72323] text-xs font-medium uppercase
                                 tracking-[0.12em] mb-1 block"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {item.year}
                    </span>
                    <h3
                      className="text-white font-bold text-base mb-2"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-[#7A7A7A] text-sm leading-relaxed max-w-[560px]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── VALORES ──────────────────────────────────────────────────────── */}
      <section
        className="bg-[#111111]"
        style={{ paddingBlock: "clamp(4rem, 8vw, 7rem)" }}
        aria-label="Valores DFG"
      >
        <div className="container-dfg">
          <div className="mb-12">
            <SectionLabel text="Valores" />
            <h2
              className="text-white font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              }}
            >
              Lo que nos define
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.number}
                className="bg-[#161616] border border-[#1E1E1E] rounded-lg p-6
                           hover:border-[#D72323]/30 transition-colors duration-300"
              >
                <span
                  className="text-[#D72323]/30 font-black text-4xl leading-none block mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}
                  aria-hidden="true"
                >
                  {v.number}
                </span>
                <h3
                  className="text-white font-bold text-base mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-[#7A7A7A] text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRESENCIA REGIONAL ───────────────────────────────────────────── */}
      <section
        className="bg-[#0A0A0A]"
        style={{ paddingBlock: "clamp(4rem, 8vw, 7rem)" }}
        aria-label="Presencia regional DFG"
      >
        <div className="container-dfg">
          <div className="mb-10">
            <SectionLabel text="Presencia Regional" />
            <h2
              className="text-white font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              }}
            >
              Sudamérica es nuestro territorio
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {COUNTRIES.map((c) => (
              <div
                key={c.name}
                className="bg-[#161616] border border-[#1E1E1E] rounded-lg p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      c.status === "Activo"
                        ? "bg-[#22C55E]"
                        : "bg-[#F59E0B]"
                    }`}
                  />
                  <span
                    className={`text-[0.6rem] uppercase tracking-wide font-medium ${
                      c.status === "Activo"
                        ? "text-[#22C55E]"
                        : "text-[#F59E0B]"
                    }`}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {c.status}
                  </span>
                </div>
                <h3
                  className="text-white font-bold text-base mb-1"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {c.name}
                </h3>
                <p
                  className="text-[#7A7A7A] text-xs"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {c.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────────────────── */}
      <section
        className="bg-[#D72323]"
        style={{ paddingBlock: "clamp(4rem, 8vw, 6rem)" }}
        aria-label="Contactar DFG"
      >
        <div className="container-dfg text-center">
          <h2
            className="text-white font-bold mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            }}
          >
            Seamos socios estratégicos.
          </h2>
          <p
            className="text-white/80 text-sm mb-8 max-w-[400px] mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Nuestro equipo comercial está listo para atenderte y definir las
            condiciones de distribución para tu mercado.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-white text-[#D72323]
                       font-medium text-sm uppercase tracking-[0.08em]
                       px-8 py-4 rounded-[4px]
                       hover:bg-[#0A0A0A] hover:text-white
                       transition-colors duration-200"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Contactar al equipo comercial
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
