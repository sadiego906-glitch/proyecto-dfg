import type { ProductFamily, TrustMetric, ProductCard, Quote, NavLink } from "./types";

// ─── FAMILIAS DE PRODUCTO — basadas en Catálogo DFG 2025 (359 págs.) ──────
export const PRODUCT_FAMILIES: ProductFamily[] = [
  {
    id: "clutch",
    name: "Sistemas de Clutch",
    count: 87,
    icon: "clutch",
    description: "Discos 14\", 15\" y 17\", platos, collarines y kits completos — Volvo, Scania, Mercedes-Benz",
  },
  {
    id: "crucetas",
    name: "Crucetas y Cardanes",
    count: 64,
    icon: "universal-joint",
    description: "Crucetas BB y standard en medidas 44–65 mm — Volvo FH/FM/NL, Scania, MAN, Freightliner",
  },
  {
    id: "frenos",
    name: "Sistemas de Frenos",
    count: 112,
    icon: "brake",
    description: "Pulmones, rachets, válvulas de aire, frenos Z-Cam y kits de caliper — todas las marcas",
  },
  {
    id: "transmision",
    name: "Transmisión",
    count: 43,
    icon: "gearbox",
    description: "Válvulas, manubrios de palanca, soportes de caja y kits de sincronización",
  },
  {
    id: "suspension",
    name: "Suspensión",
    count: 78,
    icon: "suspension",
    description: "Barras V y templadoras, bolsas de aire Contitech/Firestone, amortiguadores y paquetes de muelle — Volvo FH/FM/FMX",
  },
  {
    id: "filtros",
    name: "Filtros",
    count: 95,
    icon: "filter",
    description: "Filtros de aceite, petróleo, agua, aire y Racor — Volvo, Scania, Cummins, Freightliner y más",
  },
  {
    id: "aire",
    name: "Sistemas de Aire",
    count: 56,
    icon: "air",
    description: "Pulmones de freno, válvulas de aire, abrazaderas y tubos flexibles para todo tipo de carreta",
  },
  {
    id: "exclusivos",
    name: "Desarrollos Exclusivos",
    count: 28,
    icon: "star",
    description: "Referencias desarrolladas por DFG sin equivalente en el mercado aftermarket latinoamericano",
  },
];

// ─── MÉTRICAS DE CONFIANZA ────────────────────────────────────────────────
export const TRUST_METRICS: TrustMetric[] = [
  { value: 18, suffix: "+", label: "Años de experiencia" },
  { value: 5,  suffix: "",  label: "Países de distribución" },
  { value: 500, suffix: "+", label: "Referencias en catálogo" },
  { value: 2,  suffix: "",  label: "Décadas respaldando flotas" },
];

// ─── MARCAS COMPATIBLES — según Catálogo DFG 2025 ────────────────────────
export const COMPATIBLE_BRANDS = [
  "Volvo",
  "Scania",
  "Mercedes-Benz",
  "Kenworth",
  "Hino",
  "HOWO / Sinotruk",
  "Freightliner",
  "MAN",
  "DAF",
  "Iveco",
  "Cummins",
  "International",
];

// ─── PRODUCTOS MOCK — referencias reales del Catálogo DFG 2025 ────────────
export const MOCK_PRODUCTS: ProductCard[] = [
  // EMBRAGUES
  {
    id: "1",
    slug: "disco-embrague-volvo-fh12-fm12-15-24d",
    partNumber: "20366591",
    name: "Disco de Embrague Exterior 15¾\" 24 Dientes",
    family: "Sistemas de Clutch",
    familyId: "clutch",
    compatibleBrands: ["Volvo"],
    isNew: true,
  },
  {
    id: "2",
    slug: "kit-embrague-completo-15-volvo-nl10-12",
    partNumber: "1672940",
    name: "Kit de Embrague Completo 15\" (2 Discos)",
    family: "Sistemas de Clutch",
    familyId: "clutch",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
  },
  {
    id: "3",
    slug: "collarin-embrague-volvo-fh12-fm12",
    partNumber: "3192220",
    name: "Collarín de Embrague VT2014/2514",
    family: "Sistemas de Clutch",
    familyId: "clutch",
    compatibleBrands: ["Volvo"],
  },
  {
    id: "4",
    slug: "plato-embrague-17-diafragma-volvo-fh12",
    partNumber: "1668616",
    name: "Plato de Embrague 17\" Diafragma c/ Collarín",
    family: "Sistemas de Clutch",
    familyId: "clutch",
    compatibleBrands: ["Volvo"],
  },
  // CRUCETAS
  {
    id: "5",
    slug: "cruceta-cardan-bb-52x147-volvo-fh12-fm-fl",
    partNumber: "1068247",
    name: "Cruceta de Cardán BB 52×147.2 mm",
    family: "Crucetas y Cardanes",
    familyId: "crucetas",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
    image: "/images/brand/u-joint-premium.jpg",
  },
  {
    id: "6",
    slug: "cruceta-cardan-60x163-volvo-fh-fm-nh",
    partNumber: "8127182",
    name: "Cruceta de Cardán 60×163 mm",
    family: "Crucetas y Cardanes",
    familyId: "crucetas",
    compatibleBrands: ["Volvo"],
    image: "/images/brand/u-joint-premium.jpg",
  },
  {
    id: "7",
    slug: "cruceta-cardan-bb-59x167-volvo-fh12-16",
    partNumber: "1068253",
    name: "Cruceta de Cardán BB 59×167 mm",
    family: "Crucetas y Cardanes",
    familyId: "crucetas",
    compatibleBrands: ["Volvo"],
    image: "/images/brand/u-joint-premium.jpg",
  },
  {
    id: "8",
    slug: "cruceta-cardan-65x172-volvo-scania",
    partNumber: "20366348",
    name: "Cruceta de Cardán 65×172 mm",
    family: "Crucetas y Cardanes",
    familyId: "crucetas",
    compatibleBrands: ["Volvo", "Scania"],
    isNew: true,
    image: "/images/brand/u-joint-premium.jpg",
  },
  // FRENOS
  {
    id: "9",
    slug: "pulmon-posterior-t27-75-volvo-fm-fh",
    partNumber: "3985253",
    name: "Pulmón Posterior T27 7.5\" (Freno)",
    family: "Sistemas de Frenos",
    familyId: "frenos",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
  },
  {
    id: "10",
    slug: "pulmon-freno-delantero-izquierdo-volvo-fh-fm",
    partNumber: "21403468",
    name: "Pulmón Freno Delantero Izquierdo (Disco)",
    family: "Sistemas de Frenos",
    familyId: "frenos",
    compatibleBrands: ["Volvo"],
  },
  {
    id: "11",
    slug: "pulmon-freno-delantero-scania",
    partNumber: "2165899",
    name: "Pulmón Freno Delantero P16 — Scania",
    family: "Sistemas de Frenos",
    familyId: "frenos",
    compatibleBrands: ["Scania"],
  },
  {
    id: "12",
    slug: "pulmon-freno-delantero-freightliner-cascadia",
    partNumber: "4231050110",
    name: "Pulmón Freno Delantero T20 — Freightliner Cascadia",
    family: "Sistemas de Frenos",
    familyId: "frenos",
    compatibleBrands: ["Freightliner"],
    isNew: true,
  },
  // SUSPENSIÓN
  {
    id: "13",
    slug: "barra-v-suspension-neumatica-662mm-volvo-fh-fm",
    partNumber: "1607079",
    name: "Barra V Suspensión Neumática 662 mm",
    family: "Suspensión",
    familyId: "suspension",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
  },
  {
    id: "14",
    slug: "amortiguador-delantero-ojo-ojo-volvo-fh-fm",
    partNumber: "20374545",
    name: "Amortiguador Delantero OJO/OJO — FH12/FM",
    family: "Suspensión",
    familyId: "suspension",
    compatibleBrands: ["Volvo"],
  },
  {
    id: "15",
    slug: "amortiguador-posterior-ojo-punta-volvo-fh12-16",
    partNumber: "1629405",
    name: "Amortiguador Posterior OJO/PUNTA — FH12/16",
    family: "Suspensión",
    familyId: "suspension",
    compatibleBrands: ["Volvo"],
  },
  {
    id: "16",
    slug: "kit-goma-barra-templadora-95mm-h21x130",
    partNumber: "20702095",
    name: "Kit de Goma Barra Templadora 95 mm H21×130",
    family: "Suspensión",
    familyId: "suspension",
    compatibleBrands: ["Volvo"],
    isNew: true,
  },
  // AIRE
  {
    id: "17",
    slug: "bolsa-aire-posterior-base-volvo-fh12-fm12",
    partNumber: "20582212",
    name: "Bolsa de Aire Posterior con Base — FH12/FM12/FL16",
    family: "Sistemas de Aire",
    familyId: "aire",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
  },
  {
    id: "18",
    slug: "bolsa-aire-delantero-base-volvo-fh12-fm",
    partNumber: "20554756",
    name: "Bolsa de Aire Delantero con Base — FH12/FM",
    family: "Sistemas de Aire",
    familyId: "aire",
    compatibleBrands: ["Volvo"],
  },
];

// ─── COTIZACIONES MOCK ────────────────────────────────────────────────────
export const MOCK_QUOTES: Quote[] = [
  {
    id: "DFG-2025-001",
    date: "2025-03-15",
    refs: 12,
    status: "confirmed",
    executive: "Carlos M.",
  },
  {
    id: "DFG-2025-002",
    date: "2025-03-20",
    refs: 5,
    status: "processing",
    executive: "Ana R.",
  },
  {
    id: "DFG-2025-003",
    date: "2025-04-01",
    refs: 8,
    status: "review",
    executive: "Carlos M.",
  },
];

// ─── NAVEGACIÓN ───────────────────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Productos", href: "/productos" },
  { label: "Portal de Distribuidores", href: "/portal" },
  { label: "Contacto", href: "/contacto" },
];

// ─── PORTAL FEATURES ─────────────────────────────────────────────────────
export const PORTAL_FEATURES = [
  {
    icon: "FileText",
    title: "Catálogo técnico digital",
    description: "Fichas descargables en PDF con especificaciones completas",
  },
  {
    icon: "MessageSquare",
    title: "Cotizaciones en línea",
    description: "Solicita y gestiona cotizaciones desde el portal",
  },
  {
    icon: "Package",
    title: "Seguimiento de pedidos",
    description: "Estado en tiempo real de tus órdenes activas",
  },
  {
    icon: "Layers",
    title: "Materiales de marketing",
    description: "Recursos exclusivos para distribuidores autorizados",
  },
  {
    icon: "User",
    title: "Ejecutivo asignado",
    description: "Contacto directo con tu representante comercial",
  },
  {
    icon: "BarChart2",
    title: "Dashboard de métricas",
    description: "Visibilidad completa de tu operación con DFG",
  },
];
