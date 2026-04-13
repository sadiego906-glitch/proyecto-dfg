import type { Metadata } from "next";
import ProductCatalog from "@/components/sections/ProductCatalog";
import { fetchProductsFromSheets } from "@/lib/sheets";

// force-dynamic: SSR en cada request. cache:'no-store' en el fetch hace
// lo mismo pero esto lo declara explícitamente para Next.js en build time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  // "absolute" omite el template "%s | DFG Truck Parts" definido en el layout raíz
  // para evitar duplicación: "Catálogo... | DFG Truck Parts | DFG Truck Parts"
  title: { absolute: "Catálogo de Repuestos HD | DFG Truck Parts" },
  description:
    "Catálogo oficial DFG 2025. Referencias en Sistemas de Clutch, Frenos, Suspensión, Crucetas y Sistemas de Aire para Volvo, Scania, Freightliner y más. Solo distribuidores mayoristas.",
  alternates: {
    canonical: "https://dfgtruckparts.com/productos",
  },
};

export default async function ProductosPage() {
  // Fetches Sheets CSV; graceful fallback to MOCK_PRODUCTS if Sheets is unreachable
  const products = await fetchProductsFromSheets();

  return <ProductCatalog products={products} />;
}
