import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ─── IMÁGENES — conversión automática AVIF/WebP + caché de 1 año ──────────
  images: {
    // Orden de prioridad: AVIF primero (40-50% más pequeño que WebP), luego WebP
    formats: ["image/avif", "image/webp"],

    // Breakpoints de dispositivo — cubre desde móvil (375) hasta 4K (2560)
    // El navegador descarga solo el tamaño más cercano al viewport real
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920, 2560],

    // Tamaños para imágenes con width/height fijo (logos, watermarks, thumbnails)
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    // Caché de imágenes optimizadas — 1 año (Vercel Edge Network)
    minimumCacheTTL: 31536000,

    // Calidad global por defecto (80 = balance premium entre nitidez y peso)
    // Cada <Image quality={n}> puede sobreescribir este default
    dangerouslyAllowSVG: false,
    contentDispositionType: "inline",

    // ── Imágenes remotas permitidas (Google Sheets + ibb.co) ──────────────
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ibb.co",
        pathname: "/**",
      },
    ],
  },

  // ─── COMPRESIÓN GZIP/BROTLI ── ya activa por default, explícita para claridad
  compress: true,

  // ─── SEGURIDAD + CABECERAS MÍNIMAS ───────────────────────────────────────
  poweredByHeader: false, // elimina X-Powered-By: Next.js — reduce headers + oculta stack

  // ─── HEADERS DE CACHÉ Y SEGURIDAD ────────────────────────────────────────
  async headers() {
    return [
      {
        // Fuentes self-hosted — caché agresiva (1 año) + CORS abierto para preload
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        // Imágenes estáticas — caché de 1 año
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Videos — caché de 1 semana + soporte Range requests para streaming
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
          { key: "Accept-Ranges", value: "bytes" },
        ],
      },
      {
        // Todas las páginas — cabeceras de seguridad básicas
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
