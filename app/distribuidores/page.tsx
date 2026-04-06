import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Globe, ChevronRight } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

export const metadata: Metadata = {
  title: { absolute: "Red de Distribuidores | DFG Truck Parts" },
  description:
    "Más de 20 puntos estratégicos de distribución DFG en Latinoamérica. Encuentra el distribuidor autorizado más cercano en Perú, Chile, Ecuador y Colombia.",
  alternates: { canonical: "https://dfgtruckparts.com/distribuidores" },
};

// ─── TIPOS ────────────────────────────────────────────────────────────────────
interface Distribuidor {
  nombre: string;
  ciudad: string;
  especialidad: string;
  web?: string;
  maps?: string;
}

interface Pais {
  nombre: string;
  codigo: string;          // ISO 2
  acento: string;          // color flag-inspired para el indicador
  acento2?: string;        // segundo tono para gradiente
  bandaLabel: string;      // texto descriptivo corto
  distribuidores: Distribuidor[];
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PAISES: Pais[] = [
  {
    nombre: "Perú",
    codigo: "PE",
    acento: "#D91023",
    bandaLabel: "Sede central — Lima",
    distribuidores: [
      {
        nombre: "Repuestos Inka",
        ciudad: "Lima",
        especialidad: "Clutch & Frenos Volvo / Scania",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Diesel Lima Norte",
        ciudad: "Los Olivos, Lima",
        especialidad: "Suspensión y sistemas de aire",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Distribuidora Andina HD",
        ciudad: "Arequipa",
        especialidad: "Crucetas y transmisión",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Mecánica Pesada del Sur",
        ciudad: "Cusco",
        especialidad: "Filtros y mantenimiento preventivo",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Motores Trujillo",
        ciudad: "Trujillo",
        especialidad: "Frenos y pulmones de aire",
        maps: "#",
      },
    ],
  },
  {
    nombre: "Chile",
    codigo: "CL",
    acento: "#D52B1E",
    acento2: "#0033A0",
    bandaLabel: "Distribución mayorista",
    distribuidores: [
      {
        nombre: "Diesel Santiago HD",
        ciudad: "Santiago",
        especialidad: "Repuestos pesados full línea",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Repuestos Sur Austral",
        ciudad: "Puerto Montt",
        especialidad: "Suspensión y clutch para flota forestal",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Automotriz Antofagasta",
        ciudad: "Antofagasta",
        especialidad: "Frenos y sistemas de aire — minería",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Maquinaria Valparaíso",
        ciudad: "Valparaíso",
        especialidad: "Crucetas y transmisión portuaria",
        maps: "#",
      },
      {
        nombre: "HD Concepción",
        ciudad: "Concepción",
        especialidad: "Filtros y mantenimiento preventivo",
        web: "#",
        maps: "#",
      },
    ],
  },
  {
    nombre: "Ecuador",
    codigo: "EC",
    acento: "#FFD100",
    acento2: "#0072C6",
    bandaLabel: "Distribución mayorista",
    distribuidores: [
      {
        nombre: "Motores Guayas",
        ciudad: "Guayaquil",
        especialidad: "Clutch y frenos Volvo / Freightliner",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Repuestos Quito Centro",
        ciudad: "Quito Norte",
        especialidad: "Suspensión neumática y barras V",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Diesel Cuenca",
        ciudad: "Cuenca",
        especialidad: "Filtros y sistemas de lubricación",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Distribuidora Austro",
        ciudad: "Azogues",
        especialidad: "Crucetas y cardanes",
        maps: "#",
      },
      {
        nombre: "Mecánica Pichincha",
        ciudad: "Quito Sur",
        especialidad: "Frenos Z-Cam y pulmones",
        web: "#",
        maps: "#",
      },
    ],
  },
  {
    nombre: "Colombia",
    codigo: "CO",
    acento: "#FCD116",
    acento2: "#003087",
    bandaLabel: "En expansión",
    distribuidores: [
      {
        nombre: "Repuestos Bogotá HD",
        ciudad: "Bogotá",
        especialidad: "Clutch y transmisión Scania / Kenworth",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Diesel Medellín Norte",
        ciudad: "Medellín",
        especialidad: "Suspensión y amortiguadores",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Distribuidora Caribe",
        ciudad: "Barranquilla",
        especialidad: "Frenos y sistemas de aire portuario",
        web: "#",
        maps: "#",
      },
      {
        nombre: "Motores Cali",
        ciudad: "Cali",
        especialidad: "Filtros y mantenimiento HD",
        maps: "#",
      },
      {
        nombre: "Repuestos del Valle",
        ciudad: "Palmira",
        especialidad: "Crucetas, cardanes y transmisión",
        web: "#",
        maps: "#",
      },
    ],
  },
];

// ─── STAT CHIPS ───────────────────────────────────────────────────────────────
const STATS = [
  { value: "20+", label: "Puntos de distribución" },
  { value: "4",   label: "Países activos" },
  { value: "18+", label: "Años de red" },
  { value: "500+", label: "Referencias disponibles" },
];

// ─── PÁGINA ───────────────────────────────────────────────────────────────────
export default function DistribuidoresPage() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">

      {/* ── HERO HEADER ──────────────────────────────────────────────────── */}
      <section
        className="pt-32 pb-16 bg-[#0A0A0A] relative overflow-hidden"
        aria-label="Header — Red de Distribuidores"
      >
        {/* Grid pattern decorativo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.35,
          }}
        />
        {/* Gradiente de fade bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-32"
          style={{ background: "linear-gradient(to bottom, transparent, #0A0A0A)" }}
        />

        <div className="relative z-10 container-dfg">
          <SectionLabel text="Red Regional" />
          <h1
            className="text-white font-black uppercase mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              lineHeight: "1.0",
              letterSpacing: "-0.03em",
            }}
          >
            Nuestra Red
            <br />
            <span className="text-[#D72323]">Regional</span>
          </h1>
          <p
            className="text-[#7A7A7A] text-base leading-relaxed max-w-[520px] mb-10"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Más de <strong className="text-[#C4C4C4]">20 puntos estratégicos</strong> en
            Latinoamérica. Cada distribuidor autorizado DFG opera bajo los mismos
            estándares de calidad y soporte técnico.
          </p>

          {/* Stats inline */}
          <div className="flex flex-wrap gap-6" role="list" aria-label="Estadísticas de la red">
            {STATS.map((s) => (
              <div key={s.label} role="listitem" className="flex flex-col">
                <span
                  className="text-[#D72323] font-black text-2xl leading-none"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {s.value}
                </span>
                <span
                  className="text-[#7A7A7A] text-[0.65rem] uppercase tracking-[0.1em] mt-0.5"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GRID POR PAÍS ─────────────────────────────────────────────────── */}
      <section
        className="bg-[#0A0A0A]"
        style={{ paddingBlock: "clamp(2rem, 5vw, 4rem)" }}
        aria-label="Distribuidores por país"
      >
        <div className="container-dfg flex flex-col gap-16">
          {PAISES.map((pais) => (
            <PaisSection key={pais.codigo} pais={pais} />
          ))}
        </div>
      </section>

      {/* ── BANNER "ÚNETE AL EQUIPO" ──────────────────────────────────────── */}
      <section
        className="bg-[#0A0A0A]"
        style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)" }}
        aria-label="Únete a la red de distribuidores DFG"
      >
        <div className="container-dfg">
          <div
            className="relative overflow-hidden rounded-xl border border-[#D72323]/40
                       bg-[#111111] px-8 py-12 md:px-14 md:py-16"
          >
            {/* Esquinas decorativas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-[#D72323]/60 rounded-tl-xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-[#D72323]/60 rounded-br-xl"
            />
            {/* Glow rojo de fondo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(215,35,35,0.12) 0%, transparent 70%)" }}
            />

            <div className="relative z-10 max-w-[680px]">
              <p
                className="text-[#D72323] text-xs uppercase tracking-[0.2em] font-medium mb-3"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Oportunidad de negocio
              </p>
              <h2
                className="text-white font-black uppercase mb-4"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.4rem, 3.5vw, 2.5rem)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                }}
              >
                ¿Quieres que tu empresa sea
                <br />
                <span className="text-[#D72323]">el próximo punto DFG?</span>
              </h2>
              <p
                className="text-[#7A7A7A] text-sm leading-relaxed mb-8 max-w-[520px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Únete a la red de repuestos HD más sólida de Latinoamérica. Accede a
                condiciones comerciales exclusivas, soporte técnico real y respaldo de
                una marca con{" "}
                <strong className="text-[#C4C4C4]">más de 18 años en el mercado</strong>.
              </p>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 bg-[#D72323] text-white
                           font-medium text-sm uppercase tracking-[0.08em]
                           px-8 py-4 rounded-[4px]
                           hover:bg-[#B01C1C] hover:shadow-[0_4px_24px_rgba(215,35,35,0.4)]
                           transition-all duration-200"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Aplicar ahora
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// ─── SECCIÓN POR PAÍS ─────────────────────────────────────────────────────────
function PaisSection({ pais }: { pais: Pais }) {
  return (
    <div>
      {/* Header del país */}
      <div className="flex items-center gap-4 mb-6">
        {/* Indicador de color (bandera simplificada) */}
        <div
          className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-xs font-black"
          style={{
            background: `linear-gradient(135deg, ${pais.acento} 0%, ${pais.acento2 ?? pais.acento} 100%)`,
            color: "#fff",
            fontFamily: "var(--font-heading)",
            letterSpacing: "0.05em",
            textShadow: "0 1px 2px rgba(0,0,0,0.4)",
          }}
          aria-hidden="true"
        >
          {pais.codigo}
        </div>

        <div>
          <div className="flex items-center gap-3">
            <h2
              className="text-white font-bold text-xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {pais.nombre}
            </h2>
            <span
              className="text-[0.6rem] uppercase tracking-[0.1em] text-[#7A7A7A] border border-[#3A3A3A] rounded-full px-2 py-0.5"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {pais.bandaLabel}
            </span>
          </div>
          <p
            className="text-[#7A7A7A] text-xs mt-0.5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {pais.distribuidores.length} distribuidores autorizados
          </p>
        </div>
      </div>

      {/* Grid de tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
        {pais.distribuidores.map((d) => (
          <DistribuidorCard key={d.nombre} distribuidor={d} acento={pais.acento} />
        ))}
      </div>
    </div>
  );
}

// ─── TARJETA DE DISTRIBUIDOR ──────────────────────────────────────────────────
function DistribuidorCard({
  distribuidor: d,
  acento,
}: {
  distribuidor: Distribuidor;
  acento: string;
}) {
  return (
    <article
      className="group bg-[#161616] border border-[#1E1E1E] rounded-lg p-4
                 hover:border-[#D72323]/50 hover:-translate-y-0.5
                 hover:shadow-[0_4px_24px_rgba(215,35,35,0.15)]
                 transition-all duration-300 flex flex-col gap-3"
    >
      {/* Indicador de color country + nombre */}
      <div className="flex items-start gap-2">
        <div
          className="flex-shrink-0 mt-0.5 w-2 h-2 rounded-full"
          style={{ backgroundColor: acento }}
          aria-hidden="true"
        />
        <h3
          className="text-white font-medium text-sm leading-snug"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {d.nombre}
        </h3>
      </div>

      {/* Ciudad */}
      <div className="flex items-center gap-1.5 text-[#7A7A7A]">
        <MapPin size={11} aria-hidden="true" className="flex-shrink-0" />
        <span
          className="text-[0.7rem]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {d.ciudad}
        </span>
      </div>

      {/* Especialidad */}
      <p
        className="text-[#3A3A3A] group-hover:text-[#7A7A7A] text-[0.65rem] leading-snug transition-colors duration-300 flex-1"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {d.especialidad}
      </p>

      {/* Acciones */}
      <div className="flex gap-2 pt-1 border-t border-[#1E1E1E]">
        {d.web && (
          <a
            href={d.web}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[0.65rem] text-[#7A7A7A]
                       hover:text-[#D72323] transition-colors duration-200"
            style={{ fontFamily: "var(--font-body)" }}
            aria-label={`Visitar web de ${d.nombre}`}
          >
            <Globe size={10} aria-hidden="true" />
            Visitar web
          </a>
        )}
        {d.web && d.maps && (
          <span className="text-[#3A3A3A] text-[0.65rem]" aria-hidden="true">·</span>
        )}
        {d.maps && (
          <a
            href={d.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[0.65rem] text-[#7A7A7A]
                       hover:text-[#D72323] transition-colors duration-200"
            style={{ fontFamily: "var(--font-body)" }}
            aria-label={`Ver ubicación de ${d.nombre} en el mapa`}
          >
            <MapPin size={10} aria-hidden="true" />
            Ver ubicación
          </a>
        )}
        {!d.web && !d.maps && (
          <span
            className="text-[0.65rem] text-[#3A3A3A] flex items-center gap-1"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <ChevronRight size={10} aria-hidden="true" />
            Consultar disponibilidad
          </span>
        )}
      </div>
    </article>
  );
}
