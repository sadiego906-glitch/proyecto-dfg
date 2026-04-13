/**
 * lib/sheets.ts
 * Conecta el catálogo DFG directamente con la Google Sheets API v4.
 *
 * Columnas del rango 'Hoja 1!A:I' (índices 0-8):
 *   0 SKU | 1 Nombre | 2 Categoria | 3 Marcas | 4 Tag
 *   5 Especificaciones | 6 Modelos_Compatibles | 7 Imagen_URL | 8 Ficha_URL
 *
 * cache: 'no-store' → cada petición al servidor va directamente a la API.
 * Agrega una fila en Sheets, refresca el navegador → el cambio aparece al instante.
 */

import type { ProductCard, TechnicalSpec, CompatibilityEntry } from "./types";
import { MOCK_PRODUCTS } from "./mock-data";

// ─── CREDENCIALES (server-only — nunca van al navegador) ──────────────────
const API_KEY  = process.env.GOOGLE_SHEETS_API_KEY!;
const SHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
const RANGE    = process.env.GOOGLE_SHEETS_RANGE ?? "Hoja 1!A:I";

// URL base de la Sheets API v4
const SHEETS_API_URL = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(RANGE)}?key=${API_KEY}`;

// ─── TIPOS INTERNOS ────────────────────────────────────────────────────────
// Respuesta cruda de la API: array de arrays de strings
interface SheetsApiResponse {
  values?: string[][];
  error?: { code: number; message: string };
}

// Fila ya mapeada con los nombres de columna
interface SheetRow {
  SKU:                 string;
  Nombre:              string;
  Categoria:           string;
  Marcas:              string;
  Tag:                 string;
  Especificaciones:    string;
  Modelos_Compatibles: string;
  Imagen_URL:          string;
  Ficha_URL:           string;
}

// ─── PARSE: "Rosca: M14 | Long. Máx: 379mm" → TechnicalSpec[] ─────────────
export function parseSpecs(raw: string): TechnicalSpec[] {
  if (!raw?.trim()) return [];

  return raw
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((segment) => {
      const colonIdx = segment.indexOf(":");
      if (colonIdx === -1) return null;
      const property = segment.slice(0, colonIdx).trim();
      const value    = segment.slice(colonIdx + 1).trim();
      if (!property || !value) return null;
      return { property, value } satisfies TechnicalSpec;
    })
    .filter((s): s is TechnicalSpec => s !== null);
}

// ─── PARSE: "Volvo FH12, FH16 (2002-2015), Scania R-Series" → CompatibilityEntry[] ──
// • Extrae rango de años del paréntesis al final de cada segmento.
// • Propaga la marca entre modelos del mismo fabricante.
export function parseCompatibility(raw: string): CompatibilityEntry[] {
  if (!raw?.trim()) return [];

  const entries: CompatibilityEntry[] = [];
  let currentBrand = "";

  // Dividir por coma, pero respetar las comas dentro de paréntesis
  const segments = raw
    .split(/,(?![^(]*\))/)
    .map((s) => s.trim())
    .filter(Boolean);

  const brandPattern =
    /^(Volvo|Scania|Mercedes-Benz|Kenworth|Hino|HOWO|MAN|DAF|Iveco|Dongfeng|Freightliner|International|Mack)\s+/i;

  for (const segment of segments) {
    const yearsMatch = segment.match(/\((\d{4}[-–]\d{4})\)\s*$/);
    const years      = yearsMatch ? yearsMatch[1] : undefined;
    const cleanSeg   = segment.replace(/\s*\(\d{4}[-–]\d{4}\)\s*$/, "").trim();

    const brandMatch = cleanSeg.match(brandPattern);
    if (brandMatch) {
      currentBrand = brandMatch[1];
      entries.push({ brand: currentBrand, model: cleanSeg.slice(brandMatch[0].length).trim(), years });
    } else if (currentBrand) {
      entries.push({ brand: currentBrand, model: cleanSeg, years });
    } else {
      entries.push({ brand: "—", model: cleanSeg, years });
    }
  }

  return entries;
}

// ─── MAPEAR FILA → ProductCard ─────────────────────────────────────────────
function rowToProduct(row: SheetRow): ProductCard {
  const sku  = row.SKU?.trim() ?? "";
  const tag  = row.Tag?.trim().toUpperCase() ?? "";
  const cat  = row.Categoria?.trim() || "General";

  const familyId = cat
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")  // quitar tildes
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const compatibleBrands = (row.Marcas ?? "")
    .split(/[,;]/)
    .map((b) => b.trim())
    .filter(Boolean);

  return {
    id:             sku,
    slug:           sku.toLowerCase().replace(/[^a-z0-9]/g, "-"),
    partNumber:     sku,
    name:           row.Nombre?.trim() ?? "",
    family:         cat,
    familyId,
    compatibleBrands,
    image:          row.Imagen_URL?.trim() || undefined,
    isNew:          tag === "NUEVO",
    isFeatured:     tag === "DESTACADO",
    technicalSpecs: parseSpecs(row.Especificaciones),
    compatibility:  parseCompatibility(row.Modelos_Compatibles),
    fichaUrl:       row.Ficha_URL?.trim() || undefined,
  };
}

// ─── CONVIERTE array[][] de la API en SheetRow[] ───────────────────────────
function parseApiValues(values: string[][]): SheetRow[] {
  if (values.length < 2) return [];

  // La primera fila son los encabezados
  const headers = values[0].map((h) => h.trim());

  return values
    .slice(1)
    .filter((row) => row.some((cell) => cell.trim()))   // ignorar filas vacías
    .map((row) => {
      const obj: Record<string, string> = {};
      headers.forEach((header, i) => {
        obj[header] = row[i] ?? "";
      });
      return obj as unknown as SheetRow;
    })
    .filter((row) => row.SKU?.trim());  // ignorar filas sin SKU
}

// ─── FETCH PRINCIPAL — sin caché, actualización instantánea ───────────────
/**
 * Llama a la Sheets API v4 con cache: 'no-store'.
 * Agrega una fila en el Google Sheet → refresca el navegador → el producto aparece.
 * Fallback automático a MOCK_PRODUCTS si la API no responde.
 */
export async function fetchProductsFromSheets(): Promise<ProductCard[]> {
  // Guardia: si las variables de entorno no están configuradas, usar mock
  if (!API_KEY || !SHEET_ID) {
    console.warn("[sheets] Variables de entorno no configuradas — usando datos mock");
    return MOCK_PRODUCTS;
  }

  try {
    const res = await fetch(SHEETS_API_URL, {
      cache: "no-store",   // ← actualización instantánea: sin caché en servidor ni cliente
    });

    const json: SheetsApiResponse = await res.json();

    if (!res.ok || json.error) {
      console.error(`[sheets] API error ${json.error?.code}: ${json.error?.message}`);
      return MOCK_PRODUCTS;
    }

    if (!json.values || json.values.length < 2) {
      console.warn("[sheets] Hoja vacía o sin filas de datos — usando datos mock");
      return MOCK_PRODUCTS;
    }

    const products = parseApiValues(json.values).map(rowToProduct);

    if (products.length === 0) {
      console.warn("[sheets] Sin productos válidos — usando datos mock");
      return MOCK_PRODUCTS;
    }

    return products;

  } catch (err) {
    console.error("[sheets] Error de red:", err);
    return MOCK_PRODUCTS;
  }
}

/**
 * Busca un producto por su slug.
 * Fallback: MOCK_PRODUCTS si el slug no existe en Sheets.
 */
export async function fetchProductBySlug(
  slug: string
): Promise<ProductCard | undefined> {
  const all = await fetchProductsFromSheets();
  return all.find((p) => p.slug === slug);
}
