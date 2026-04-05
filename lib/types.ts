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
