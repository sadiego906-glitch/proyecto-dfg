"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";
import Button from "@/components/ui/Button";
import type { ProductCard } from "@/lib/types";

// ─── FILTRO FIJO "TODOS" ──────────────────────────────────────────────────
const ALL_FILTER = { label: "Todos", id: "todos" };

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

// ─── PROPS ────────────────────────────────────────────────────────────────
interface ProductCatalogProps {
  products: ProductCard[];
}

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────
export default function ProductCatalog({ products }: ProductCatalogProps) {
  const [searchInput,  setSearchInput]  = useState("");
  const [searchQuery,  setSearchQuery]  = useState("");
  const [activeFilter, setActiveFilter] = useState("todos");

  // Debounce: actualiza searchQuery 300 ms después de que el usuario deja de tipear
  useEffect(() => {
    const t = setTimeout(
      () => setSearchQuery(searchInput.trim().toLowerCase()),
      300
    );
    return () => clearTimeout(t);
  }, [searchInput]);

  // Filtros dinámicos derivados de los datos reales
  const filterTabs = useMemo(() => {
    const seen = new Set<string>();
    const cats: { label: string; id: string }[] = [];
    for (const p of products) {
      if (!seen.has(p.familyId)) {
        seen.add(p.familyId);
        cats.push({ label: p.family, id: p.familyId });
      }
    }
    return [ALL_FILTER, ...cats];
  }, [products]);

  // Filtrado combinado: categoría AND búsqueda
  const filteredProducts = useMemo(
    () =>
      products.filter((p) => {
        const matchCat =
          activeFilter === "todos" || p.familyId === activeFilter;
        const matchSearch =
          !searchQuery ||
          p.partNumber.toLowerCase().includes(searchQuery) ||
          p.name.toLowerCase().includes(searchQuery) ||
          p.compatibleBrands.some((b) => b.toLowerCase().includes(searchQuery));
        return matchCat && matchSearch;
      }),
    [products, searchQuery, activeFilter]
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
          {products.length} referencias disponibles ·{" "}
          {filterTabs.length - 1} familias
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
          {filterTabs.map((tab) => {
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
      className="block group bg-[#111111] border border-zinc-800 rounded-lg
                 overflow-hidden
                 hover:-translate-y-1 hover:border-[#D72323]
                 hover:shadow-[0_8px_40px_rgba(215,35,35,0.25)]
                 transition-all duration-300"
    >
      {/* ── ÁREA DE IMAGEN ────────────────────────────────────────────── */}
      <div className="aspect-square bg-[#0A0A0A] overflow-hidden relative">

        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={80}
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
                backgroundSize: "24px 24px",
              }}
              aria-hidden="true"
            />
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
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="72"  stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              <circle cx="100" cy="100" r="42"  stroke="rgba(215,35,35,0.07)" strokeWidth="1" />
              <circle cx="100" cy="100" r="3"   fill="rgba(215,35,35,0.18)" />
              <line x1="18"  y1="100" x2="78"  y2="100" stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              <line x1="122" y1="100" x2="182" y2="100" stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              <line x1="100" y1="18"  x2="100" y2="78"  stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
              <line x1="100" y1="122" x2="100" y2="182" stroke="rgba(215,35,35,0.10)" strokeWidth="1" />
            </svg>
          </>
        )}

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {product.isNew && (
            <span
              className="bg-[#D72323] text-white text-[0.55rem] font-medium
                         uppercase tracking-[0.1em] px-1.5 py-0.5 rounded-[2px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Nuevo
            </span>
          )}
          {!product.isNew && product.isFeatured && (
            <span
              className="bg-transparent text-[#D72323] border border-[#D72323]
                         text-[0.55rem] font-medium uppercase tracking-[0.1em]
                         px-1.5 py-0.5 rounded-[2px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Destacado
            </span>
          )}
        </div>
      </div>

      {/* ── CUERPO TÉCNICO ─────────────────────────────────────────────── */}
      <div className="p-4 flex flex-col gap-2 border-t border-zinc-800">

        {/* SKU — monoespaciado, prominente, identificador técnico */}
        <div className="flex items-center gap-1.5">
          <span
            className="font-mono text-[0.6rem] text-zinc-500 uppercase tracking-[0.12em]"
          >
            SKU
          </span>
          <span
            className="font-mono text-[0.6rem] text-zinc-400 tracking-[0.08em]"
          >
            {product.partNumber}
          </span>
        </div>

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
                     text-[0.58rem] px-2 py-0.5 rounded-[2px]
                     uppercase tracking-[0.06em]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {product.family}
        </span>

        {/* Compatibilidad rápida con icono de camión */}
        {brandsToShow.length > 0 && (
          <div
            className="flex items-center gap-1.5 pt-1 border-t border-zinc-800/60"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {/* Icono camión — SVG inline minimalista */}
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-zinc-600 flex-shrink-0"
              aria-hidden="true"
            >
              <path d="M1 3h15v13H1z" />
              <path d="M16 8h4l3 3v5h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <span className="text-[0.6rem] text-zinc-500 leading-tight">
              {brandsToShow.join(" / ")}
              {extraBrands > 0 && (
                <span className="text-zinc-700"> +{extraBrands}</span>
              )}
            </span>
          </div>
        )}

        {/* CTA decorativo */}
        <span
          className="inline-flex items-center gap-1 text-[0.65rem] text-zinc-600
                     group-hover:text-[#D72323] transition-colors duration-200
                     mt-0.5 font-medium"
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
