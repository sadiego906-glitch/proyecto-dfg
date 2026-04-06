import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import type { ProductCard } from "@/lib/types";

// ─── NÚMERO DE WHATSAPP DFG (actualizar cuando esté confirmado) ───────────
const DFG_WA_NUMBER = "51999999999";

// ─── GENERACIÓN ESTÁTICA — prerenderiza todas las fichas en build time ─────
export function generateStaticParams() {
  return MOCK_PRODUCTS.map((p) => ({ slug: p.slug }));
}

// ─── METADATA DINÁMICA POR PRODUCTO ───────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Producto no encontrado | DFG Truck Parts" };

  return {
    title: `${product.name} | DFG Truck Parts`,
    description: `Ficha técnica: ${product.name} — Ref. ${product.partNumber}. ${product.family}. Compatible: ${product.compatibleBrands.join(", ")}. Solo distribuidores mayoristas B2B.`,
    alternates: {
      canonical: `https://dfgtruckparts.com/productos/${product.slug}`,
    },
  };
}

// ─── ESPECIFICACIONES TÉCNICAS — derivadas de los datos disponibles ────────
function getSpecs(product: ProductCard) {
  const rows = [
    { label: "Número de Parte", value: product.partNumber, mono: true },
    { label: "Categoría",       value: product.family,     mono: false },
    {
      label: "Marcas Compatibles",
      value: product.compatibleBrands.join(" · "),
      mono: false,
    },
    { label: "Tipo de Venta",   value: "Mayorista B2B — Bajo cotización", mono: false },
    { label: "Disponibilidad",  value: "Consultar con ejecutivo",          mono: false },
  ];
  if (product.isNew)      rows.push({ label: "Estado", value: "Nuevo ingreso al catálogo", mono: false });
  if (product.isFeatured) rows.push({ label: "Estado", value: "Referencia destacada",      mono: false });
  return rows;
}

// ─── PÁGINA PRINCIPAL ─────────────────────────────────────────────────────
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  // Productos relacionados: misma familia, excluir actual, máximo 4
  const related = MOCK_PRODUCTS.filter(
    (p) => p.familyId === product.familyId && p.id !== product.id
  ).slice(0, 4);

  // URL de WhatsApp con mensaje automático
  const waMessage = encodeURIComponent(
    `Hola DFG, me interesa cotizar el repuesto: ${product.name} (Ref: ${product.partNumber})`
  );
  const waUrl = `https://wa.me/${DFG_WA_NUMBER}?text=${waMessage}`;

  const specs = getSpecs(product);

  return (
    <div className="bg-[#0A0A0A] min-h-screen">

      {/* ── BREADCRUMB ──────────────────────────────────────────────────── */}
      <div className="container-dfg pt-28 pb-6">
        <Link
          href="/productos"
          className="inline-flex items-center gap-2 text-[#7A7A7A] text-xs
                     uppercase tracking-[0.08em] hover:text-[#D72323]
                     transition-colors duration-200"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <ArrowLeft size={12} aria-hidden="true" />
          Catálogo de Repuestos
        </Link>
      </div>

      {/* ── LAYOUT SPLIT — IMAGEN / INFO ───────────────────────────────── */}
      <div className="container-dfg pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* ── COLUMNA IZQUIERDA: Visual ────────────────────────────── */}
          <div className="lg:sticky lg:top-24">
            <div className="aspect-square bg-[#0F0F0F] rounded-lg overflow-hidden relative border border-[#1E1E1E]">

              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8"
                />
              ) : (
                /* Blueprint técnico — mismo estilo que el catálogo, escalado */
                <>
                  {/* Grid de fondo */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: [
                        "linear-gradient(#1A1A1A 1px, transparent 1px)",
                        "linear-gradient(90deg, #1A1A1A 1px, transparent 1px)",
                      ].join(", "),
                      backgroundSize: "32px 32px",
                    }}
                    aria-hidden="true"
                  />

                  {/* Watermark DFG */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Image
                      src="/images/brand/dfg-logo.png"
                      alt=""
                      width={180}
                      height={60}
                      loading="lazy"
                      quality={60}
                      className="opacity-[0.05] select-none pointer-events-none"
                      style={{ objectFit: "contain" }}
                    />
                  </div>

                  {/* Blueprint SVG — más detallado para la ficha */}
                  <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 400 400"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    {/* Anillo exterior */}
                    <circle cx="200" cy="200" r="160" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
                    {/* Anillo medio */}
                    <circle cx="200" cy="200" r="110" stroke="rgba(215,35,35,0.06)" strokeWidth="1" />
                    {/* Anillo interior */}
                    <circle cx="200" cy="200" r="60"  stroke="rgba(215,35,35,0.10)" strokeWidth="1" strokeDasharray="4 4" />
                    {/* Centro */}
                    <circle cx="200" cy="200" r="5"   fill="rgba(215,35,35,0.20)" />
                    <circle cx="200" cy="200" r="2"   fill="rgba(215,35,35,0.40)" />
                    {/* Crosshair horizontal */}
                    <line x1="30"  y1="200" x2="145" y2="200" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
                    <line x1="255" y1="200" x2="370" y2="200" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
                    {/* Crosshair vertical */}
                    <line x1="200" y1="30"  x2="200" y2="145" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
                    <line x1="200" y1="255" x2="200" y2="370" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
                    {/* Ticks de cuadrante */}
                    <line x1="310" y1="194" x2="310" y2="206" stroke="rgba(215,35,35,0.06)" strokeWidth="1" />
                    <line x1="90"  y1="194" x2="90"  y2="206" stroke="rgba(215,35,35,0.06)" strokeWidth="1" />
                    <line x1="194" y1="310" x2="206" y2="310" stroke="rgba(215,35,35,0.06)" strokeWidth="1" />
                    <line x1="194" y1="90"  x2="206" y2="90"  stroke="rgba(215,35,35,0.06)" strokeWidth="1" />
                    {/* Diagonales sutiles */}
                    <line x1="87"  y1="87"  x2="140" y2="140" stroke="rgba(215,35,35,0.04)" strokeWidth="1" />
                    <line x1="313" y1="87"  x2="260" y2="140" stroke="rgba(215,35,35,0.04)" strokeWidth="1" />
                    <line x1="87"  y1="313" x2="140" y2="260" stroke="rgba(215,35,35,0.04)" strokeWidth="1" />
                    <line x1="313" y1="313" x2="260" y2="260" stroke="rgba(215,35,35,0.04)" strokeWidth="1" />
                    {/* Etiqueta técnica dentro del blueprint */}
                    <text
                      x="200" y="232"
                      textAnchor="middle"
                      fill="rgba(215,35,35,0.18)"
                      fontSize="9"
                      fontFamily="monospace"
                      letterSpacing="3"
                    >
                      REF. {product.partNumber}
                    </text>
                  </svg>
                </>
              )}

              {/* Badges sobre la imagen */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span
                    className="bg-[#D72323] text-white text-[0.65rem] font-medium
                               uppercase tracking-[0.1em] px-2.5 py-1 rounded-[2px]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Nuevo
                  </span>
                )}
                {!product.isNew && product.isFeatured && (
                  <span
                    className="bg-transparent text-[#D72323] border border-[#D72323]
                               text-[0.65rem] font-medium uppercase tracking-[0.1em]
                               px-2.5 py-1 rounded-[2px]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Destacado
                  </span>
                )}
              </div>
            </div>

            {/* Número de parte prominente bajo la imagen */}
            <p
              className="mt-4 text-center font-mono text-xs text-[#3A3A3A] uppercase tracking-[0.15em]"
            >
              © DFG Truck Parts · Uso exclusivo distribuidores B2B
            </p>
          </div>

          {/* ── COLUMNA DERECHA: Información técnica ─────────────────── */}
          <div className="flex flex-col gap-8">

            {/* Encabezado */}
            <div>
              <SectionLabel text={product.family} />
              <h1
                className="text-white font-bold mb-4 leading-tight"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                {product.name}
              </h1>

              {/* SKU destacado */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 bg-[#161616] border border-[#1E1E1E] rounded-[4px] px-3 py-2">
                  <span
                    className="text-[#7A7A7A] text-[0.65rem] uppercase tracking-[0.08em]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    SKU
                  </span>
                  <span className="font-mono text-white text-sm font-medium">
                    {product.partNumber}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-[#D72323]/10 border border-[#D72323]/20 rounded-[4px] px-3 py-2">
                  <span
                    className="text-[#D72323] text-[0.65rem] uppercase tracking-[0.08em]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {product.familyId.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* ── TABLA DE ESPECIFICACIONES ─────────────────────────── */}
            <div>
              <h2
                className="text-[#7A7A7A] text-[0.65rem] uppercase tracking-[0.12em] mb-3"
                style={{ fontFamily: "var(--font-body)" }}
              >
                ▶ Especificaciones técnicas
              </h2>
              <table className="w-full border-collapse" aria-label="Especificaciones del producto">
                <tbody>
                  {specs.map((row, i) => (
                    <tr
                      key={row.label}
                      className={i % 2 === 0 ? "bg-[#161616]" : "bg-[#111111]"}
                    >
                      <td
                        className="px-4 py-3 text-[#7A7A7A] text-xs uppercase tracking-[0.06em] border-b border-[#1E1E1E] w-[40%]"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {row.label}
                      </td>
                      <td
                        className={[
                          "px-4 py-3 text-white text-sm border-b border-[#1E1E1E]",
                          row.mono ? "font-mono tracking-wide" : "font-medium",
                        ].join(" ")}
                        style={{
                          fontFamily: row.mono
                            ? "monospace"
                            : "var(--font-body)",
                        }}
                      >
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ── AVISO B2B ─────────────────────────────────────────── */}
            <p
              className="text-[#3A3A3A] text-xs leading-relaxed border-l-2 border-[#3A3A3A] pl-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              DFG opera exclusivamente como distribuidor mayorista B2B. Los
              precios están disponibles bajo cotización. Contacta a tu
              ejecutivo comercial asignado para condiciones comerciales.
            </p>

            {/* ── CTAs DE CONVERSIÓN ────────────────────────────────── */}
            <div className="flex flex-col gap-3">
              {/* WhatsApp — botón principal de conversión */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full
                           bg-[#D72323] hover:bg-[#B01C1C] active:bg-[#9a1818]
                           text-white font-medium rounded-[4px] px-6 py-4
                           transition-colors duration-200
                           hover:shadow-[0_4px_24px_rgba(215,35,35,0.4)]"
                style={{ fontFamily: "var(--font-body)" }}
                aria-label={`Cotizar ${product.name} por WhatsApp`}
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span className="text-sm uppercase tracking-[0.08em]">
                  Cotizar por WhatsApp
                </span>
              </a>

              {/* Ejecutivo comercial */}
              <Link
                href={`/contacto?producto=${encodeURIComponent(product.name)}&sku=${product.partNumber}`}
                className="flex items-center justify-center gap-2 w-full
                           bg-transparent border border-[#D72323] text-[#D72323]
                           hover:bg-[#D72323] hover:text-white font-medium
                           rounded-[4px] px-6 py-3.5 transition-all duration-200
                           text-sm uppercase tracking-[0.08em]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Hablar con un ejecutivo
                <ArrowRight size={14} aria-hidden="true" />
              </Link>

              {/* Volver al catálogo */}
              <Link
                href="/productos"
                className="flex items-center justify-center gap-2 w-full
                           text-[#7A7A7A] hover:text-white font-medium
                           py-3 transition-colors duration-200
                           text-sm"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Ver catálogo completo
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── PRODUCTOS RELACIONADOS ──────────────────────────────────────── */}
      {related.length > 0 && (
        <section
          className="bg-[#111111] border-t border-[#1A1A1A]"
          aria-label="Productos relacionados"
        >
          <div className="container-dfg py-14">
            {/* Header */}
            <div className="flex items-end justify-between mb-8">
              <div>
                <SectionLabel text="Misma familia" />
                <h2
                  className="text-white font-bold"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.2rem, 2.5vw, 1.75rem)",
                  }}
                >
                  Productos Relacionados
                </h2>
              </div>
              <Link
                href={`/productos?familia=${product.familyId}`}
                className="hidden md:flex items-center gap-1 text-xs text-[#7A7A7A]
                           hover:text-[#D72323] transition-colors"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Ver todos en {product.family}
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>

            {/* Grid 4 columnas — 2 en mobile */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((rel) => (
                <RelatedCard key={rel.id} product={rel} />
              ))}
              {/* Relleno: si hay menos de 4 relacionados, mostrar CTA de catálogo */}
              {related.length < 4 && (
                <Link
                  href={`/productos?familia=${product.familyId}`}
                  className="flex flex-col items-center justify-center gap-2
                             bg-[#161616] border border-dashed border-[#3A3A3A]
                             rounded-lg p-6 text-center
                             hover:border-[#D72323] hover:bg-[#161616]
                             transition-all duration-300 group"
                >
                  <span
                    className="text-[#3A3A3A] text-2xl font-black group-hover:text-[#D72323] transition-colors"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    +
                  </span>
                  <span
                    className="text-[#3A3A3A] text-xs uppercase tracking-wide group-hover:text-[#7A7A7A] transition-colors"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Ver más en {product.family}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// ─── RELATED CARD (componente privado) ────────────────────────────────────
function RelatedCard({ product }: { product: ProductCard }) {
  return (
    <Link
      href={`/productos/${product.slug}`}
      aria-label={`Ver ${product.name}`}
      className="group block bg-[#161616] border border-[#1E1E1E] rounded-lg
                 overflow-hidden hover:border-[#D72323]
                 hover:shadow-[0_4px_24px_rgba(215,35,35,0.25)]
                 transition-all duration-300"
    >
      {/* Imagen / Placeholder compacto */}
      <div className="aspect-square bg-[#0F0F0F] overflow-hidden relative">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            quality={80}
            loading="lazy"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: [
                  "linear-gradient(#1A1A1A 1px, transparent 1px)",
                  "linear-gradient(90deg, #1A1A1A 1px, transparent 1px)",
                ].join(", "),
                backgroundSize: "20px 20px",
              }}
              aria-hidden="true"
            />
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 160 160"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="80" cy="80" r="55" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
              <circle cx="80" cy="80" r="30" stroke="rgba(215,35,35,0.06)" strokeWidth="1" />
              <circle cx="80" cy="80" r="3"  fill="rgba(215,35,35,0.15)" />
              <line x1="15" y1="80" x2="55" y2="80" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
              <line x1="105" y1="80" x2="145" y2="80" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
              <line x1="80" y1="15" x2="80" y2="55" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
              <line x1="80" y1="105" x2="80" y2="145" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
            </svg>
          </>
        )}
        {product.isNew && (
          <span
            className="absolute top-2 left-2 bg-[#D72323] text-white
                       text-[0.55rem] font-medium uppercase tracking-[0.08em]
                       px-1.5 py-0.5 rounded-[2px]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Nuevo
          </span>
        )}
      </div>

      {/* Info mínima */}
      <div className="p-3">
        <p className="font-mono text-[0.6rem] text-[#7A7A7A] mb-1 uppercase tracking-[0.08em]">
          {product.partNumber}
        </p>
        <p
          className="text-white text-xs font-medium leading-snug line-clamp-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {product.name}
        </p>
      </div>
    </Link>
  );
}
