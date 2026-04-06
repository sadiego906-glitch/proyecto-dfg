"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";
import Button from "@/components/ui/Button";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import type { ProductCard } from "@/lib/types";

// ─── FILTROS DE CATEGORÍA ──────────────────────────────────────────────────
const FILTER_TABS = [
  { label: "Todos",      id: "todos"      },
  { label: "Suspensión", id: "suspension" },
  { label: "Frenos",     id: "frenos"     },
  { label: "Embragues",  id: "clutch"     },
] as const;

type FilterId = (typeof FILTER_TABS)[number]["id"];

// ─── FRAMER MOTION VARIANTS ───────────────────────────────────────────────
const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const emptyVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit:   { opacity: 0,        transition: { duration: 0.2 } },
};

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────
export default function ProductCatalog() {
  const [searchInput,  setSearchInput]  = useState("");
  const [searchQuery,  setSearchQuery]  = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterId>("todos");

  // Debounce: actualiza searchQuery 300 ms después de que el usuario deja de tipear
  useEffect(() => {
    const t = setTimeout(
      () => setSearchQuery(searchInput.trim().toLowerCase()),
      300
    );
    return () => clearTimeout(t);
  }, [searchInput]);

  // Filtrado combinado: categoría AND búsqueda
  const filteredProducts = useMemo(
    () =>
      MOCK_PRODUCTS.filter((p) => {
        const matchCat =
          activeFilter === "todos" || p.familyId === activeFilter;
        const matchSearch =
          !searchQuery ||
          p.partNumber.toLowerCase().includes(searchQuery) ||
          p.name.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
      }),
    [searchQuery, activeFilter]
  );

  // Clave única para re-disparar la animación del grid en cada cambio
  const gridKey = `${activeFilter}__${searchQuery}`;

  const clearFilters = () => {
    setSearchInput("");
    setActiveFilter("todos");
  };

  return (
    <section
      className="bg-[#0A0A0A] min-h-screen"
      aria-label="Catálogo de Repuestos DFG"
    >
      {/* ── HERO HEADER ─────────────────────────────────────────────────── */}
      <div className="container-dfg pt-32 pb-10">
        <SectionLabel text="Catálogo 2025" />
        <h1
          className="text-display uppercase text-white mb-4"
          style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em", lineHeight: "1.05" }}
        >
          Catálogo de{" "}
          <span className="text-[#D72323]">Repuestos HD</span>
        </h1>
        <p
          className="text-[#7A7A7A] text-sm"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {MOCK_PRODUCTS.length} referencias disponibles · 5 familias
        </p>
      </div>

      {/* ── CONTROLES: BÚSQUEDA + FILTROS ───────────────────────────────── */}
      <div className="container-dfg pb-8">
        {/* Barra de búsqueda */}
        <div className="relative mb-5">
          <Search
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A] pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Buscar por número de parte o nombre del producto..."
            className="w-full bg-[#161616] border border-[#3A3A3A] rounded-[4px]
                       pl-11 pr-4 py-3 text-white text-sm
                       placeholder-[#7A7A7A] focus:outline-none
                       focus:border-[#D72323] transition-colors duration-200"
            style={{ fontFamily: "var(--font-body)" }}
            aria-label="Buscar productos por número de parte o nombre"
          />
        </div>

        {/* Botones de filtro por familia */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por familia de producto"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                aria-pressed={isActive}
                className={[
                  "px-4 py-2 text-xs font-medium rounded-[4px] border",
                  "transition-all duration-200 uppercase tracking-[0.08em]",
                  isActive
                    ? "bg-[#D72323] text-white border-[#D72323]"
                    : "bg-transparent border-[#3A3A3A] text-[#7A7A7A] hover:border-[#D72323] hover:text-[#D72323]",
                ].join(" ")}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── GRID / EMPTY STATE ──────────────────────────────────────────── */}
      <div className="container-dfg pb-16">
        {/* Contador de resultados — accesible con aria-live */}
        <p
          className="text-[#D72323] text-xs mb-6 uppercase tracking-[0.08em]"
          style={{ fontFamily: "var(--font-body)" }}
          aria-live="polite"
          aria-atomic="true"
        >
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "pieza encontrada" : "piezas encontradas"}
        </p>

        <AnimatePresence mode="wait">
          {filteredProducts.length === 0 ? (
            /* ── Estado vacío ─────────────────────────────────────────── */
            <motion.div
              key="empty"
              variants={emptyVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#161616] border border-[#1E1E1E] flex items-center justify-center mb-6">
                <Search size={24} className="text-[#3A3A3A]" aria-hidden="true" />
              </div>
              <p
                className="text-white font-bold text-lg mb-2 max-w-[400px]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                No se encontraron piezas con esos criterios en el búnker
              </p>
              <p
                className="text-[#7A7A7A] text-sm mb-8 max-w-[340px] leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Prueba con un número de parte diferente, cambia la categoría o
                consulta directamente con nuestro equipo técnico.
              </p>
              <Button variant="secondary" size="sm" onClick={clearFilters}>
                Limpiar filtros
              </Button>
            </motion.div>
          ) : (
            /* ── Grid de productos ────────────────────────────────────── */
            <motion.ul
              key={gridKey}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 list-none p-0 m-0"
              role="list"
              aria-label="Productos del catálogo"
            >
              {filteredProducts.map((product) => (
                <motion.li key={product.id} variants={cardVariants}>
                  <ProductCardItem product={product} />
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* ── BANNER DE RESCATE ─────────────────────────────────────────────── */}
      <div className="bg-[#111111] border-t border-[#1A1A1A]">
        <div className="container-dfg py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p
              className="text-[#D72323] text-[0.6875rem] uppercase tracking-[0.12em] mb-1"
              style={{ fontFamily: "var(--font-body)" }}
            >
              ¿Necesitas una referencia específica?
            </p>
            <h2
              className="text-white font-bold text-xl md:text-2xl mb-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ¿No encuentras lo que buscas?
            </h2>
            <p
              className="text-[#7A7A7A] text-sm max-w-[480px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Nuestro equipo técnico tiene acceso a referencias fuera del
              catálogo visible, desarrollos exclusivos y piezas especiales.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button variant="primary" size="lg" href="/contacto">
              Consultar disponibilidad
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRODUCT CARD ITEM (componente privado) ───────────────────────────────
function ProductCardItem({ product }: { product: ProductCard }) {
  const brandsToShow = product.compatibleBrands.slice(0, 3);
  const extraBrands  = product.compatibleBrands.length - 3;

  return (
    <Link
      href={`/productos/${product.slug}`}
      aria-label={`Ver ficha técnica: ${product.name}`}
      className="block group bg-[#161616] border border-[#1E1E1E] rounded-lg
                 overflow-hidden
                 hover:-translate-y-1 hover:border-[#D72323]
                 hover:shadow-[0_8px_40px_rgba(215,35,35,0.3)]
                 transition-all duration-300"
    >
      {/* ── ÁREA DE IMAGEN ────────────────────────────────────────────── */}
      <div className="aspect-square bg-[#0F0F0F] overflow-hidden relative">

        {product.image ? (
          /* Imagen real del producto */
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={80}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          /* Placeholder Blueprint DFG */
          <>
            {/* Grid técnico de fondo */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: [
                  "linear-gradient(#1A1A1A 1px, transparent 1px)",
                  "linear-gradient(90deg, #1A1A1A 1px, transparent 1px)",
                ].join(", "),
                backgroundSize: "24px 24px",
              }}
              aria-hidden="true"
            />

            {/* Watermark: logo DFG centrado */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <Image
                src="/images/brand/dfg-logo.png"
                alt=""
                width={110}
                height={37}
                loading="lazy"
                quality={60}
                className="opacity-[0.06] select-none pointer-events-none"
                style={{ objectFit: "contain" }}
                aria-hidden="true"
              />
            </div>

            {/* Blueprint: círculos concéntricos + crosshair */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Círculo exterior */}
              <circle
                cx="100" cy="100" r="72"
                stroke="rgba(215,35,35,0.10)" strokeWidth="1"
              />
              {/* Círculo interior */}
              <circle
                cx="100" cy="100" r="42"
                stroke="rgba(215,35,35,0.07)" strokeWidth="1"
              />
              {/* Punto central */}
              <circle
                cx="100" cy="100" r="3"
                fill="rgba(215,35,35,0.18)"
              />
              {/* Crosshair — izquierda y derecha */}
              <line x1="18"  y1="100" x2="78"  y2="100" stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              <line x1="122" y1="100" x2="182" y2="100" stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              {/* Crosshair — arriba y abajo */}
              <line x1="100" y1="18"  x2="100" y2="78"  stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              <line x1="100" y1="122" x2="100" y2="182" stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              {/* Marcas de cuadrante (pequeños ticks) */}
              <line x1="155" y1="97"  x2="155" y2="103" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
              <line x1="45"  y1="97"  x2="45"  y2="103" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
              <line x1="97"  y1="155" x2="103" y2="155" stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
              <line x1="97"  y1="45"  x2="103" y2="45"  stroke="rgba(215,35,35,0.08)" strokeWidth="1" />
            </svg>
          </>
        )}

        {/* Badges de estado — top-left absoluto */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span
              className="bg-[#D72323] text-white text-[0.6rem] font-medium
                         uppercase tracking-[0.08em] px-2 py-0.5 rounded-[2px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Nuevo
            </span>
          )}
          {!product.isNew && product.isFeatured && (
            <span
              className="bg-transparent text-[#D72323] border border-[#D72323]
                         text-[0.6rem] font-medium uppercase tracking-[0.08em]
                         px-2 py-0.5 rounded-[2px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Destacado
            </span>
          )}
        </div>
      </div>

      {/* ── CUERPO DE LA CARD ─────────────────────────────────────────── */}
      <div className="p-4 flex flex-col gap-2.5">
        {/* Número de parte — estilo ficha técnica */}
        <p className="font-mono text-[0.65rem] text-[#7A7A7A] uppercase tracking-[0.1em]">
          Ref. {product.partNumber}
        </p>

        {/* Nombre del producto */}
        <h3
          className="text-white font-bold text-sm leading-snug"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {product.name}
        </h3>

        {/* Tag de familia */}
        <span
          className="self-start bg-[#D72323]/10 text-[#D72323]
                     text-[0.6rem] px-2 py-0.5 rounded-[2px]
                     uppercase tracking-[0.06em]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {product.family}
        </span>

        {/* Marcas compatibles */}
        {product.compatibleBrands.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-x-2 gap-y-1"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {brandsToShow.map((brand, i) => (
              <span key={brand} className="text-[0.6rem] text-[#3A3A3A]">
                {brand}
                {i < brandsToShow.length - 1 && (
                  <span className="ml-2 text-[#2A2A2A]">·</span>
                )}
              </span>
            ))}
            {extraBrands > 0 && (
              <span className="text-[0.6rem] text-[#2A2A2A]">
                +{extraBrands} más
              </span>
            )}
          </div>
        )}

        {/* CTA visual — la card entera es el enlace, este es solo decorativo */}
        <span
          className="inline-flex items-center gap-1 text-xs text-[#7A7A7A]
                     group-hover:text-[#D72323] transition-colors duration-200
                     mt-1 font-medium"
          aria-hidden="true"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Ver ficha técnica
          <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </Link>
  );
}
