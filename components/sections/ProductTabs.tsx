"use client";

import { useState } from "react";
import type { TechnicalSpec, CompatibilityEntry } from "@/lib/types";

// ─── TIPOS DE PROPS ───────────────────────────────────────────────────────────
interface ProductTabsProps {
  description?: string;
  technicalSpecs?: TechnicalSpec[];
  compatibility?: CompatibilityEntry[];
  // fallback con datos básicos si los ricos no están disponibles
  partNumber: string;
  family: string;
  compatibleBrands: string[];
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "descripcion",    label: "Descripción" },
  { id: "ficha-tecnica",  label: "Ficha Técnica" },
  { id: "aplicaciones",   label: "Aplicaciones" },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─── COMPONENTE ───────────────────────────────────────────────────────────────
export default function ProductTabs({
  description,
  technicalSpecs,
  compatibility,
  partNumber,
  family,
  compatibleBrands,
}: ProductTabsProps) {
  const [active, setActive] = useState<TabId>("descripcion");

  return (
    <div className="w-full">
      {/* ── BARRA DE TABS ──────────────────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Información del producto"
        className="flex border-b border-zinc-800"
      >
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={[
                "relative px-4 py-3 text-xs font-medium uppercase tracking-[0.08em]",
                "transition-colors duration-200 focus-visible:outline-none",
                "focus-visible:ring-2 focus-visible:ring-[#D72323] focus-visible:ring-inset",
                isActive
                  ? "text-[#D72323]"
                  : "text-zinc-500 hover:text-zinc-300",
              ].join(" ")}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {tab.label}
              {/* Línea activa — acento DFG */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D72323] rounded-t-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── PANELES DE CONTENIDO ───────────────────────────────────────────── */}

      {/* ── DESCRIPCIÓN ────────────────────────────────────────────────────── */}
      <div
        id="panel-descripcion"
        role="tabpanel"
        aria-labelledby="tab-descripcion"
        hidden={active !== "descripcion"}
        className="py-5"
      >
        {description ? (
          <p
            className="text-zinc-400 text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {description}
          </p>
        ) : (
          <div className="space-y-2">
            <p
              className="text-zinc-400 text-sm leading-relaxed"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Repuesto heavy-duty de calidad europea. Referencia{" "}
              <span className="font-mono text-zinc-300">{partNumber}</span> —
              familia <span className="text-zinc-300">{family}</span>. Fabricado
              bajo estándares OEM para garantizar intercambiabilidad total con las
              piezas originales.
            </p>
            <p
              className="text-zinc-500 text-xs leading-relaxed border-l-2 border-zinc-800 pl-3 mt-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Descripción técnica detallada disponible en la ficha PDF. Solicita
              al equipo comercial DFG para más información.
            </p>
          </div>
        )}
      </div>

      {/* ── FICHA TÉCNICA ──────────────────────────────────────────────────── */}
      <div
        id="panel-ficha-tecnica"
        role="tabpanel"
        aria-labelledby="tab-ficha-tecnica"
        hidden={active !== "ficha-tecnica"}
        className="py-5"
      >
        {technicalSpecs && technicalSpecs.length > 0 ? (
          <table
            className="w-full border-collapse text-sm"
            aria-label="Especificaciones técnicas del producto"
          >
            <thead className="sr-only">
              <tr>
                <th scope="col">Propiedad</th>
                <th scope="col">Valor</th>
              </tr>
            </thead>
            <tbody>
              {technicalSpecs.map((spec, i) => (
                <tr
                  key={spec.property}
                  className={i % 2 === 0 ? "bg-[#161616]" : "bg-[#111111]"}
                >
                  <td
                    className="px-4 py-2.5 text-zinc-500 text-xs uppercase tracking-[0.06em]
                               border-b border-zinc-800/60 w-[42%] align-top"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {spec.property}
                  </td>
                  <td
                    className="px-4 py-2.5 text-zinc-200 text-sm font-medium
                               border-b border-zinc-800/60 font-mono"
                    style={{ fontFamily: "monospace" }}
                  >
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          /* Tabla fallback con datos básicos siempre disponibles */
          <table
            className="w-full border-collapse text-sm"
            aria-label="Especificaciones básicas del producto"
          >
            <thead className="sr-only">
              <tr>
                <th scope="col">Propiedad</th>
                <th scope="col">Valor</th>
              </tr>
            </thead>
            <tbody>
              {[
                { property: "Referencia OEM",      value: partNumber },
                { property: "Familia de producto", value: family },
                { property: "Marcas compatibles",  value: compatibleBrands.join(" · ") || "—" },
                { property: "Tipo de venta",       value: "Mayorista B2B — Bajo cotización" },
                { property: "Disponibilidad",      value: "Consultar con ejecutivo DFG" },
              ].map((row, i) => (
                <tr
                  key={row.property}
                  className={i % 2 === 0 ? "bg-[#161616]" : "bg-[#111111]"}
                >
                  <td
                    className="px-4 py-2.5 text-zinc-500 text-xs uppercase tracking-[0.06em]
                               border-b border-zinc-800/60 w-[42%]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {row.property}
                  </td>
                  <td
                    className="px-4 py-2.5 text-zinc-200 text-sm font-mono
                               border-b border-zinc-800/60"
                  >
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Nota B2B */}
        <p
          className="mt-4 text-zinc-600 text-xs leading-relaxed border-l-2 border-zinc-800 pl-3"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Los precios están disponibles bajo cotización. DFG opera exclusivamente
          como distribuidor mayorista B2B. Contacta a tu ejecutivo comercial
          asignado para condiciones comerciales.
        </p>
      </div>

      {/* ── APLICACIONES ───────────────────────────────────────────────────── */}
      <div
        id="panel-aplicaciones"
        role="tabpanel"
        aria-labelledby="tab-aplicaciones"
        hidden={active !== "aplicaciones"}
        className="py-5"
      >
        {compatibility && compatibility.length > 0 ? (
          <ul
            className="flex flex-col gap-2"
            role="list"
            aria-label="Vehículos compatibles"
          >
            {compatibility.map((entry, i) => (
              <li
                key={i}
                className="flex items-start gap-3 bg-[#161616] border border-zinc-800
                           rounded-[4px] px-4 py-3 text-sm"
              >
                {/* Indicador de marca */}
                <div
                  className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#D72323] mt-[5px]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span
                    className="text-zinc-200 font-medium"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {entry.brand} {entry.model}
                  </span>
                  {entry.years && (
                    <span
                      className="ml-2 font-mono text-xs text-zinc-500"
                    >
                      {entry.years}
                    </span>
                  )}
                  {entry.notes && (
                    <span
                      className="block text-xs text-zinc-600 mt-0.5"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {entry.notes}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          /* Fallback — lista plana de marcas */
          <div>
            <p
              className="text-zinc-500 text-xs uppercase tracking-[0.08em] mb-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Marcas compatibles confirmadas
            </p>
            <ul className="flex flex-col gap-2" role="list">
              {compatibleBrands.length > 0 ? (
                compatibleBrands.map((brand) => (
                  <li
                    key={brand}
                    className="flex items-center gap-3 bg-[#161616] border border-zinc-800
                               rounded-[4px] px-4 py-2.5 text-sm text-zinc-300"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full bg-[#D72323] flex-shrink-0"
                      aria-hidden="true"
                    />
                    {brand}
                  </li>
                ))
              ) : (
                <li className="text-zinc-600 text-sm" style={{ fontFamily: "var(--font-body)" }}>
                  Consultar disponibilidad con el equipo técnico DFG.
                </li>
              )}
            </ul>
            <p
              className="mt-4 text-zinc-600 text-xs leading-relaxed border-l-2 border-zinc-800 pl-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Para tabla detallada de aplicaciones por modelo y año, solicita la
              ficha técnica completa en PDF al equipo comercial.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
