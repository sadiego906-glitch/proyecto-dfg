import type { Metadata } from "next";
import ProductCatalog from "@/components/sections/ProductCatalog";

export const metadata: Metadata = {
  // "absolute" omite el template "%s | DFG Truck Parts" definido en el layout raíz
  // para evitar duplicación: "Catálogo... | DFG Truck Parts | DFG Truck Parts"
  title: { absolute: "Catálogo de Repuestos HD | DFG Truck Parts" },
  description:
    "Catálogo oficial DFG 2025. 18 referencias en Sistemas de Clutch, Frenos, Suspensión, Crucetas y Sistemas de Aire para Volvo, Scania, Freightliner y más. Solo distribuidores mayoristas.",
  alternates: {
    canonical: "https://dfgtruckparts.com/productos",
  },
};

export default function ProductosPage() {
  return <ProductCatalog />;
}
