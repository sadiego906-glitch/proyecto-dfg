import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://dfgtruckparts.com"),
  title: {
    default: "DFG | Repuestos Heavy Duty — Excelencia en Cada Pieza",
    template: "%s | DFG Truck Parts",
  },
  description:
    "Distribuidor mayorista B2B de repuestos heavy-duty para transporte pesado, minería y maquinaria. Calidad europea desde 2007. Presencia en Perú, Ecuador y Bolivia.",
  keywords: [
    "repuestos heavy duty",
    "aftermarket",
    "clutch",
    "frenos",
    "transmisión",
    "Volvo",
    "Scania",
    "Kenworth",
    "distribuidores",
    "Perú",
    "Sudamérica",
  ],
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "DFG Truck Parts",
    title: "DFG | Repuestos Heavy Duty — Excelencia en Cada Pieza",
    description:
      "Distribuidor mayorista B2B de repuestos heavy-duty. Calidad europea desde 2007.",
    images: [
      {
        url: "/images/brand/u-joint-premium.jpg",
        width: 1200,
        height: 630,
        alt: "Cruceta de cardán DFG — Repuestos Heavy Duty de precisión europea",
      },
    ],
  },
  robots: { index: true, follow: true },
};

// ─── VIEWPORT + THEME-COLOR ─────────────────────────────────────────────────
// Separado de metadata (Next.js 14+). Controla la barra de estado en móvil
// y previene zoom accidental en inputs (no lo bloqueamos, solo ajustamos).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0A",       // barra de estado del navegador móvil = negro DFG
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DFG Truck Parts",
  foundingDate: "2007",
  description:
    "Distribuidor mayorista B2B de repuestos heavy-duty aftermarket para transporte pesado.",
  areaServed: ["PE", "EC", "BO"],
  knowsAbout: [
    "Repuestos heavy-duty",
    "Clutch",
    "Frenos",
    "Transmisión",
    "Suspensión",
    "Filtros",
  ],
  url: "https://dfgtruckparts.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <head>
        {/* ── PRELOAD de fuentes críticas (above-the-fold) ──────────────
            Now-Bold y Now-Black son los pesos del H1 del Hero.
            Montserrat-Regular es el cuerpo. Cargar antes del CSS evita FOUT.
            crossOrigin="anonymous" es requerido por la spec de font preload.
        ─────────────────────────────────────────────────────────────── */}
        <link
          rel="preload"
          href="/fonts/now/Now-Bold.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/now/Now-Black.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/montserrat/Montserrat-Regular.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-white antialiased">
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
