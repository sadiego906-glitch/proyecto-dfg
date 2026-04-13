export interface ProductFamily {
  id: string;
  name: string;
  count: number;
  icon: string;
  description: string;
  image?: string;
}

export interface TrustMetric {
  value: number;
  suffix: string;
  label: string;
}

// ─── FICHA TÉCNICA — fila de especificación ──────────────────────────────────
export interface TechnicalSpec {
  property: string;
  value: string;
}

// ─── APLICACIÓN / COMPATIBILIDAD ─────────────────────────────────────────────
export interface CompatibilityEntry {
  brand: string;
  model: string;
  years?: string;         // ej: "2000–2014"
  notes?: string;         // ej: "Solo versión 4×2"
}

export interface ProductCard {
  id: string;
  slug: string;
  partNumber: string;
  name: string;
  family: string;
  familyId: string;
  compatibleBrands: string[];
  image?: string;
  isNew?: boolean;
  isFeatured?: boolean;

  // ── Campos enriquecidos para ficha técnica ─────────────────────────────────
  description?: string;
  technicalSpecs?: TechnicalSpec[];
  compatibility?: CompatibilityEntry[];
  fichaUrl?: string;      // URL o ruta local del PDF de ficha técnica
}

export interface Quote {
  id: string;
  date: string;
  refs: number;
  status: "review" | "processing" | "confirmed" | "delivered" | "cancelled";
  executive: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
