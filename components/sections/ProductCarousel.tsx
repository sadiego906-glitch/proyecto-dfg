"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import type { ProductCard } from "@/lib/types";

// Duplicar para loop seamless: el track se mueve -50% y el ciclo es invisible
const CAROUSEL_ITEMS: ProductCard[] = [...MOCK_PRODUCTS, ...MOCK_PRODUCTS];

export default function ProductCarousel() {
  const x = useMotionValue(0);
  const isDragging = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Auto-scroll: avanza 0.5px por frame, reinicia al llegar al 50% del track
  useAnimationFrame(() => {
    if (isDragging.current) return;
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const singleWidth = trackEl.scrollWidth / 2;
    if (singleWidth === 0) return;
    let next = x.get() - 0.5;
    if (next <= -singleWidth) next += singleWidth;
    x.set(next);
  });

  return (
    <section
      aria-label="Catálogo de productos DFG"
      className="bg-[#0A0A0A] section-padding"
    >
      {/* Header dentro del container */}
      <div className="container-dfg mb-10">
        <div className="flex items-end justify-between">
          <div>
            <SectionLabel text="Catálogo 2025" />
            <h2
              className="text-white font-bold"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", lineHeight: "1.1" }}
            >
              Soluciones para cada
              <br />
              sistema crítico
            </h2>
          </div>
          <Link
            href="/productos"
            className="hidden md:flex items-center gap-1 text-sm text-[#7A7A7A] hover:text-[#D72323] transition-colors duration-200"
          >
            Ver catálogo completo <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Track draggable — sangra hasta los bordes de la pantalla */}
      <div className="overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x }}
          drag="x"
          dragMomentum
          dragElastic={0.08}
          onDragStart={() => {
            isDragging.current = true;
          }}
          onDragEnd={() => {
            isDragging.current = false;
            // Normaliza x al rango válido tras el drag para evitar drift
            const singleWidth = (trackRef.current?.scrollWidth ?? 0) / 2;
            if (singleWidth === 0) return;
            let cur = x.get();
            cur = ((cur % singleWidth) + singleWidth) % singleWidth;
            x.set(cur === 0 ? 0 : cur - singleWidth);
          }}
          className="flex gap-5 px-6 cursor-grab active:cursor-grabbing select-none"
          aria-hidden="true"
        >
          {CAROUSEL_ITEMS.map((product, i) => (
            <ProductItem key={`${product.id}-${i}`} product={product} />
          ))}
        </motion.div>
      </div>

      {/* Hint de arrastre — solo mobile */}
      <p
        className="container-dfg mt-4 text-[0.7rem] text-[#3A3A3A] uppercase tracking-widest md:hidden"
        style={{ fontFamily: "var(--font-body)" }}
        aria-hidden="true"
      >
        ← Arrastra para explorar →
      </p>

      {/* Link móvil */}
      <div className="container-dfg mt-6 flex justify-center md:hidden">
        <Link
          href="/productos"
          className="text-sm text-[#7A7A7A] hover:text-[#D72323] transition-colors flex items-center gap-1"
        >
          Ver catálogo completo <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}

// ─── Card de producto individual ─────────────────────────────────────────
function ProductItem({ product }: { product: ProductCard }) {
  // Mostrar máximo 3 marcas compatibles, condensar el resto
  const brandsToShow = product.compatibleBrands.slice(0, 3);
  const extraBrands = product.compatibleBrands.length - 3;

  return (
    <motion.div
      whileHover={{
        borderColor: "#D72323",
        boxShadow: "0 8px 40px rgba(215, 35, 35, 0.35)",
      }}
      transition={{ duration: 0.18 }}
      className="flex-shrink-0 w-[260px] bg-[#161616] border border-[#1E1E1E] rounded-lg p-5 flex flex-col gap-3"
    >
      {/* Badges superiores */}
      <div className="flex items-center gap-2 flex-wrap">
        <span
          className="text-[0.6rem] font-medium text-[#D72323] bg-[#D72323]/10 px-2 py-0.5 rounded-sm uppercase tracking-wide"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {product.family}
        </span>
        {product.isNew && (
          <span
            className="text-[0.6rem] font-medium text-white bg-[#D72323] px-2 py-0.5 rounded-sm uppercase tracking-wide"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Nuevo
          </span>
        )}
      </div>

      {/* Part number */}
      <p className="font-mono text-[0.65rem] text-[#7A7A7A] uppercase tracking-[0.1em]">
        Ref. {product.partNumber}
      </p>

      {/* Nombre del producto */}
      <h3
        className="text-white font-medium text-sm leading-snug flex-1"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {product.name}
      </h3>

      {/* Marcas compatibles */}
      <div className="flex flex-wrap items-center gap-1">
        {brandsToShow.map((brand) => (
          <span
            key={brand}
            className="text-[0.6rem] text-[#3A3A3A] border border-[#2A2A2A] px-1.5 py-0.5 rounded-sm"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {brand}
          </span>
        ))}
        {extraBrands > 0 && (
          <span
            className="text-[0.6rem] text-[#3A3A3A]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            +{extraBrands} más
          </span>
        )}
      </div>

      {/* CTA */}
      <Link
        href={`/productos/${product.slug}`}
        className="flex items-center gap-1 text-xs text-[#D72323] font-medium hover:gap-2 transition-all duration-150 mt-1 pointer-events-auto"
        tabIndex={-1}
        aria-hidden="true"
      >
        Ver especificaciones <ArrowRight size={11} />
      </Link>
    </motion.div>
  );
}
