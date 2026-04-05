import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import ProductCarousel from "@/components/sections/ProductCarousel";
import WhyDFG from "@/components/sections/WhyDFG";
import PortalPreview from "@/components/sections/PortalPreview";
import DistributorForm from "@/components/sections/DistributorForm";

export const metadata: Metadata = {
  title: "DFG | Repuestos Heavy Duty — Excelencia en Cada Pieza",
  description:
    "Distribuidor mayorista B2B de repuestos heavy-duty para transporte pesado, minería y maquinaria. Calidad europea desde 2007. Presencia en Perú, Ecuador y Bolivia.",
  alternates: {
    canonical: "https://dfgtruckparts.com",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ProductCarousel />
      <WhyDFG />
      <PortalPreview />
      <DistributorForm />
    </>
  );
}
