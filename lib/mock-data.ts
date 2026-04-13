import type { ProductFamily, TrustMetric, ProductCard, Quote, NavLink } from "./types";
// NOTE: TechnicalSpec and CompatibilityEntry are used inline via ProductCard fields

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
  // ── EMBRAGUES ─────────────────────────────────────────────────────────────
  {
    id: "1",
    slug: "disco-embrague-volvo-fh12-fm12-15-24d",
    partNumber: "20366591",
    name: "Disco de Embrague Exterior 15¾\" 24 Dientes",
    family: "Sistemas de Clutch",
    familyId: "clutch",
    compatibleBrands: ["Volvo"],
    isNew: true,
    description:
      "Disco de embrague exterior de 15¾\" con 24 dientes de acoplamiento. Fabricado en material de fricción de alta temperatura con núcleo de acero estampado. Diseñado para transmisiones Volvo pesadas con servicio de larga distancia.",
    technicalSpecs: [
      { property: "Diámetro exterior", value: "400 mm (15¾\")" },
      { property: "Número de dientes", value: "24" },
      { property: "Material fricción", value: "Orgánico cerámico HD" },
      { property: "Espesor nominal", value: "10.5 mm" },
      { property: "Espesor mínimo", value: "8.0 mm" },
      { property: "Referencia OEM Volvo", value: "20366591" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12", years: "1993–2002" },
      { brand: "Volvo", model: "FH16", years: "1993–2002" },
      { brand: "Volvo", model: "FM12", years: "1998–2005" },
      { brand: "Volvo", model: "NL10 / NL12", years: "1991–1999" },
    ],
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
    description:
      "Kit de embrague completo de 15\" que incluye 2 discos de fricción, plato presor y collarín hidráulico. Solución integral para revisión total del sistema de embrague en vehículos Volvo de series NL10 y NL12.",
    technicalSpecs: [
      { property: "Diámetro", value: "380 mm (15\")" },
      { property: "Contenido del kit", value: "2 discos + plato presor + collarín" },
      { property: "Tipo de accionamiento", value: "Hidráulico" },
      { property: "Par máximo admisible", value: "2800 Nm" },
      { property: "Referencia OEM Volvo", value: "1672940" },
    ],
    compatibility: [
      { brand: "Volvo", model: "NL10", years: "1991–1999" },
      { brand: "Volvo", model: "NL12", years: "1991–1999" },
      { brand: "Volvo", model: "FH12 primera gen.", years: "1993–1998" },
    ],
  },
  {
    id: "3",
    slug: "collarin-embrague-volvo-fh12-fm12",
    partNumber: "3192220",
    name: "Collarín de Embrague VT2014/2514",
    family: "Sistemas de Clutch",
    familyId: "clutch",
    compatibleBrands: ["Volvo"],
    description:
      "Collarín de desembrague para transmisiones Volvo VT2014B y VT2514B. Rodamiento de empuje de alta carga axial con sello de doble labio para ambientes con polvo e ingreso de agua.",
    technicalSpecs: [
      { property: "Aplicación", value: "Transmisión VT2014B / VT2514B" },
      { property: "Tipo de rodamiento", value: "Empuje de bolas" },
      { property: "Sello", value: "Doble labio — IP54" },
      { property: "Carga axial máx.", value: "28 kN" },
      { property: "Referencia OEM Volvo", value: "3192220" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 / FH16", years: "1993–2012" },
      { brand: "Volvo", model: "FM12", years: "1998–2010" },
      { brand: "Volvo", model: "FM9", years: "2001–2010" },
    ],
  },
  {
    id: "4",
    slug: "plato-embrague-17-diafragma-volvo-fh12",
    partNumber: "1668616",
    name: "Plato de Embrague 17\" Diafragma c/ Collarín",
    family: "Sistemas de Clutch",
    familyId: "clutch",
    compatibleBrands: ["Volvo"],
    description:
      "Plato presor de 17\" con muelle de diafragma y collarín integrado. Permite reducir la fuerza de pedal hasta un 30% respecto a diseños de palancas convencionales, mejorando el confort del conductor en rutas largas.",
    technicalSpecs: [
      { property: "Diámetro", value: "432 mm (17\")" },
      { property: "Tipo de muelle", value: "Diafragma Belleville" },
      { property: "Fuerza de plato (nuevo)", value: "18.5 kN" },
      { property: "Fuerza de plato (mín.)", value: "14.0 kN" },
      { property: "Referencia OEM Volvo", value: "1668616" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 / FH16 fase II", years: "2002–2008" },
      { brand: "Volvo", model: "FM12 / FM13", years: "2005–2012" },
    ],
  },

  // ── CRUCETAS ──────────────────────────────────────────────────────────────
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
    description:
      "Cruceta de cardán tipo BB (Bolas Cargadas) con copa de 52 mm y longitud entre centros de 147.2 mm. Fabricada en acero 20CrMnTi con cementación profunda y fosfatizado anticorrosivo. Engrasador tipo Alemán (M6) incluido.",
    technicalSpecs: [
      { property: "Tipo", value: "BB — Bolas Cargadas" },
      { property: "Diámetro de copa", value: "52 mm" },
      { property: "Longitud entre centros", value: "147.2 mm" },
      { property: "Material", value: "Acero 20CrMnTi cementado" },
      { property: "Acabado superficial", value: "Zinc fosfatizado" },
      { property: "Engrasador", value: "M6 tipo alemán" },
      { property: "Referencia OEM Volvo", value: "1068247" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12", years: "1993–2002" },
      { brand: "Volvo", model: "FM7 / FM10 / FM12", years: "1998–2005" },
      { brand: "Volvo", model: "FL6 / FL7 / FL10", years: "1985–2000" },
      { brand: "Volvo", model: "FLC / FLH", years: "1990–2000" },
    ],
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
    description:
      "Cruceta estándar de copa 60 mm para cardanes de mayor par en ejes traseros de tracción. Copa cementada al vacío para resistencia a la fatiga superior. Compatible con series FH y NH de alto tonelaje.",
    technicalSpecs: [
      { property: "Tipo", value: "Estándar (rodillos) " },
      { property: "Diámetro de copa", value: "60 mm" },
      { property: "Longitud entre centros", value: "163 mm" },
      { property: "Tratamiento térmico", value: "Cementado al vacío" },
      { property: "Engrasador", value: "M8 tipo nipple" },
      { property: "Referencia OEM Volvo", value: "8127182" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 / FH16 segunda gen.", years: "2002–2012" },
      { brand: "Volvo", model: "FM9 / FM12 / FM13", years: "2001–2010" },
      { brand: "Volvo", model: "NH12", years: "1998–2006" },
    ],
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
    description:
      "Cruceta BB de alta capacidad para cardanes de eje propulsor en unidades FH12 y FH16 de generación 2002–2012. Par máximo transmisible: 6800 Nm. Rodillos endurecidos por inducción con pista rectificada.",
    technicalSpecs: [
      { property: "Tipo", value: "BB — Bolas Cargadas" },
      { property: "Diámetro de copa", value: "59 mm" },
      { property: "Longitud entre centros", value: "167 mm" },
      { property: "Par máximo", value: "6800 Nm" },
      { property: "Tratamiento", value: "Inducción + rectificado de pista" },
      { property: "Referencia OEM Volvo", value: "1068253" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 segunda gen.", years: "2002–2012" },
      { brand: "Volvo", model: "FH16 segunda gen.", years: "2002–2012" },
      { brand: "Volvo", model: "FM13", years: "2005–2012" },
    ],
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
    description:
      "Cruceta de gran diámetro para cardanes de eje tandem en vehículos 8×4 y 6×4. La copa de 65 mm permite mayor superficie de contacto y vida útil extendida en aplicaciones de minería y construcción.",
    technicalSpecs: [
      { property: "Tipo", value: "Estándar (rodillos de alta carga)" },
      { property: "Diámetro de copa", value: "65 mm" },
      { property: "Longitud entre centros", value: "172 mm" },
      { property: "Carga radial dinámica (Cr)", value: "142 kN" },
      { property: "Aplicación típica", value: "Ejes tandem / minería" },
      { property: "Ref. OEM Volvo", value: "20366348" },
      { property: "Ref. OEM Scania", value: "1440440" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FMX 8×4 / 6×4", years: "2010–actualidad" },
      { brand: "Volvo", model: "FM 6×4 / 8×4", years: "2010–actualidad" },
      { brand: "Scania", model: "R / S series 6×4", years: "2009–actualidad", notes: "Eje tandem" },
      { brand: "Scania", model: "G series 6×4", years: "2009–actualidad", notes: "Eje tandem" },
    ],
  },

  // ── FRENOS ────────────────────────────────────────────────────────────────
  {
    id: "9",
    slug: "pulmon-posterior-t27-75-volvo-fm-fh",
    partNumber: "3985253",
    name: "Pulmón Posterior T27 7.5\" (Freno)",
    family: "Sistemas de Frenos",
    familyId: "frenos",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
    description:
      "Pulmón de freno de servicio y estacionamiento tipo 27/30 (combinado). Cuerpo de aluminio fundido con membrana de EPDM de alta durabilidad. Palanca y vástago con tratamiento anticorrosivo. Certificado ECE R13.",
    technicalSpecs: [
      { property: "Tipo", value: "Pulmón combinado T27/30" },
      { property: "Diámetro efectivo", value: "7.5\" (190 mm)" },
      { property: "Carrera máxima", value: "65 mm" },
      { property: "Presión de trabajo", value: "6.5 – 8.5 bar" },
      { property: "Material cuerpo", value: "Aluminio fundido A356" },
      { property: "Membrana", value: "EPDM reforzado" },
      { property: "Certificación", value: "ECE R13 / ISO 3911" },
      { property: "Referencia OEM Volvo", value: "3985253" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FM7 / FM10 / FM12", years: "1998–2012", notes: "Eje trasero" },
      { brand: "Volvo", model: "FH12 / FH16", years: "1993–2012", notes: "Eje trasero" },
      { brand: "Volvo", model: "NH12", years: "1998–2006" },
    ],
  },
  {
    id: "10",
    slug: "pulmon-freno-delantero-izquierdo-volvo-fh-fm",
    partNumber: "21403468",
    name: "Pulmón Freno Delantero Izquierdo (Disco)",
    family: "Sistemas de Frenos",
    familyId: "frenos",
    compatibleBrands: ["Volvo"],
    description:
      "Pulmón de freno de servicio para eje delantero con frenos de disco. Lado izquierdo. Membrana de nitrilo resistente a aceites y fluidos hidráulicos. Puerto de presión M16×1.5.",
    technicalSpecs: [
      { property: "Tipo", value: "Servicio — eje delantero disco" },
      { property: "Lado", value: "Izquierdo (conductor)" },
      { property: "Puerto de presión", value: "M16 × 1.5 mm" },
      { property: "Presión de trabajo", value: "6.5 – 8.5 bar" },
      { property: "Material membrana", value: "Nitrilo (NBR)" },
      { property: "Referencia OEM Volvo", value: "21403468" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH / FM gen. 3", years: "2013–actualidad", notes: "Frenos de disco" },
      { brand: "Volvo", model: "FMX gen. 3", years: "2013–actualidad", notes: "Frenos de disco" },
    ],
  },
  {
    id: "11",
    slug: "pulmon-freno-delantero-scania",
    partNumber: "2165899",
    name: "Pulmón Freno Delantero P16 — Scania",
    family: "Sistemas de Frenos",
    familyId: "frenos",
    compatibleBrands: ["Scania"],
    description:
      "Pulmón de freno Tipo 16 para eje delantero en vehículos Scania series P, G y R. Certificado OEM Scania. Sellado con O-Ring de silicona para temperatura ampliada (–40 °C a +120 °C).",
    technicalSpecs: [
      { property: "Tipo SAE", value: "T16 (servicio)" },
      { property: "Diámetro efectivo", value: "5\" (127 mm)" },
      { property: "Carrera máxima", value: "50 mm" },
      { property: "Rango temperatura", value: "–40 °C a +120 °C" },
      { property: "Sellado O-Ring", value: "Silicona — grado automotriz" },
      { property: "Referencia OEM Scania", value: "2165899" },
    ],
    compatibility: [
      { brand: "Scania", model: "P series", years: "2004–actualidad", notes: "Eje delantero" },
      { brand: "Scania", model: "G series", years: "2009–actualidad", notes: "Eje delantero" },
      { brand: "Scania", model: "R series", years: "2004–actualidad", notes: "Eje delantero" },
    ],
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
    description:
      "Pulmón T20 para eje delantero del Freightliner Cascadia 113 y 125. Diseñado para operar en altitudes >3500 m (Andes). Probado a 1.5 millones de ciclos. Nueva incorporación al catálogo DFG 2025.",
    technicalSpecs: [
      { property: "Tipo SAE", value: "T20 (servicio)" },
      { property: "Diámetro efectivo", value: "6\" (152 mm)" },
      { property: "Carrera máxima", value: "57 mm" },
      { property: "Ciclos de fatiga", value: "1,500,000 certificados" },
      { property: "Altitud operacional", value: "Hasta 4500 m.s.n.m." },
      { property: "Ref. OEM Freightliner", value: "4231050110" },
    ],
    compatibility: [
      { brand: "Freightliner", model: "Cascadia 113", years: "2007–actualidad" },
      { brand: "Freightliner", model: "Cascadia 125", years: "2007–actualidad" },
      { brand: "Freightliner", model: "Columbia", years: "2002–2011" },
    ],
  },

  // ── SUSPENSIÓN ────────────────────────────────────────────────────────────
  {
    id: "13",
    slug: "barra-v-suspension-neumatica-662mm-volvo-fh-fm",
    partNumber: "1607079",
    name: "Barra V Suspensión Neumática 662 mm",
    family: "Suspensión",
    familyId: "suspension",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
    description:
      "Barra de reacción tipo V para suspensión neumática posterior. Longitud centro a centro de 662 mm con buje de poliuretano de alta dureza (Shore 90A). Absorbe esfuerzos laterales y de torque en arranques cargados.",
    technicalSpecs: [
      { property: "Tipo", value: "Barra V — suspensión neumática" },
      { property: "Longitud c/c", value: "662 mm" },
      { property: "Diámetro tubo", value: "50 mm" },
      { property: "Material bujes", value: "Poliuretano Shore 90A" },
      { property: "Material barra", value: "Acero de alta resistencia S460" },
      { property: "Referencia OEM Volvo", value: "1607079" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH / FM gen. 2", years: "2002–2012", notes: "Eje posterior" },
      { brand: "Volvo", model: "FMX gen. 2", years: "2010–2012", notes: "Eje posterior" },
      { brand: "Volvo", model: "FH / FM gen. 3", years: "2013–actualidad", notes: "Verificar medidas" },
    ],
  },
  {
    id: "14",
    slug: "amortiguador-delantero-ojo-ojo-volvo-fh-fm",
    partNumber: "20374545",
    name: "Amortiguador Delantero OJO/OJO — FH12/FM",
    family: "Suspensión",
    familyId: "suspension",
    compatibleBrands: ["Volvo"],
    description:
      "Amortiguador hidro-neumático de doble tubo para eje delantero. Configuración OJO/OJO (ambos extremos con casquillo articulado). Válvula de deflexión de velocidad progresiva para absorción óptima en pavimento deteriorado.",
    technicalSpecs: [
      { property: "Tipo", value: "Doble tubo — hidro-neumático" },
      { property: "Conexiones", value: "OJO / OJO" },
      { property: "Longitud extendida", value: "610 mm" },
      { property: "Longitud comprimida", value: "385 mm" },
      { property: "Carrera útil", value: "225 mm" },
      { property: "Gas carga", value: "Nitrógeno 8 bar" },
      { property: "Referencia OEM Volvo", value: "20374545" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 gen. 1 y 2", years: "1993–2012", notes: "Eje delantero" },
      { brand: "Volvo", model: "FM7 / FM10 / FM12", years: "1998–2012", notes: "Eje delantero" },
    ],
  },
  {
    id: "15",
    slug: "amortiguador-posterior-ojo-punta-volvo-fh12-16",
    partNumber: "1629405",
    name: "Amortiguador Posterior OJO/PUNTA — FH12/16",
    family: "Suspensión",
    familyId: "suspension",
    compatibleBrands: ["Volvo"],
    description:
      "Amortiguador de gas para eje trasero con anclaje superior tipo punta (pasador M20) e inferior tipo ojo. Presión de gas de carga: 12 bar. Especial para condiciones andinas con alto gradiente de temperatura.",
    technicalSpecs: [
      { property: "Tipo", value: "Monotubo de gas presurizado" },
      { property: "Conexión superior", value: "Punta / pasador M20" },
      { property: "Conexión inferior", value: "Ojo Ø28 mm" },
      { property: "Longitud extendida", value: "700 mm" },
      { property: "Longitud comprimida", value: "460 mm" },
      { property: "Gas carga", value: "Nitrógeno 12 bar" },
      { property: "Referencia OEM Volvo", value: "1629405" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 / FH16", years: "1993–2012", notes: "Eje trasero" },
      { brand: "Volvo", model: "FL10 / FL12", years: "1985–2000", notes: "Eje trasero" },
    ],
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
    description:
      "Kit de 2 unidades de buje de caucho para barra templadora. Dureza Shore 60A para absorción de vibración en traíler vacío. Diámetro exterior 95 mm, altura 21 mm, longitud de barra 130 mm. Incluye grapa de fijación.",
    technicalSpecs: [
      { property: "Contenido kit", value: "2 bujes + 2 grapas" },
      { property: "Diámetro exterior", value: "95 mm" },
      { property: "Altura", value: "H = 21 mm" },
      { property: "Longitud de barra", value: "130 mm" },
      { property: "Material", value: "Caucho natural SBR Shore 60A" },
      { property: "Referencia OEM Volvo", value: "20702095" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH / FM gen. 2 y 3", years: "2002–actualidad" },
      { brand: "Volvo", model: "FMX gen. 2 y 3", years: "2010–actualidad" },
    ],
  },

  // ── AIRE ──────────────────────────────────────────────────────────────────
  {
    id: "17",
    slug: "bolsa-aire-posterior-base-volvo-fh12-fm12",
    partNumber: "20582212",
    name: "Bolsa de Aire Posterior con Base — FH12/FM12/FL16",
    family: "Sistemas de Aire",
    familyId: "aire",
    compatibleBrands: ["Volvo"],
    isFeatured: true,
    description:
      "Fuelle neumático de suspensión posterior con placa base metálica soldada. Cordaje de nylon de alta tenacidad para resistencia a reventón. Aprobado Contitech/Dunlop. Presión de trabajo: 3 – 8 bar.",
    technicalSpecs: [
      { property: "Tipo", value: "Fuelle simple convolucion + base" },
      { property: "Presión de trabajo", value: "3 – 8 bar" },
      { property: "Presión de prueba", value: "12 bar" },
      { property: "Temperatura", value: "–40 °C a +80 °C" },
      { property: "Cordaje interior", value: "Nylon alta tenacidad" },
      { property: "Homologación", value: "Contitech Dunlop" },
      { property: "Referencia OEM Volvo", value: "20582212" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 / FH16", years: "1993–2012", notes: "Eje posterior suspensión aire" },
      { brand: "Volvo", model: "FM12", years: "1998–2012", notes: "Eje posterior" },
      { brand: "Volvo", model: "FL16", years: "1987–1998", notes: "Eje posterior" },
    ],
  },
  {
    id: "18",
    slug: "bolsa-aire-delantero-base-volvo-fh12-fm",
    partNumber: "20554756",
    name: "Bolsa de Aire Delantero con Base — FH12/FM",
    family: "Sistemas de Aire",
    familyId: "aire",
    compatibleBrands: ["Volvo"],
    description:
      "Fuelle neumático delantero de perfil bajo para suspensión de cabina y eje delantero. Con placa base perforada para fijación directa al bastidor. Caucho EPDM resistente al ozono y envejecimiento.",
    technicalSpecs: [
      { property: "Tipo", value: "Fuelle perfil bajo + base perforada" },
      { property: "Presión de trabajo", value: "2 – 7 bar" },
      { property: "Material", value: "EPDM resistente ozono" },
      { property: "Temperatura", value: "–40 °C a +80 °C" },
      { property: "Orificios base", value: "4 × M10" },
      { property: "Referencia OEM Volvo", value: "20554756" },
    ],
    compatibility: [
      { brand: "Volvo", model: "FH12 gen. 1 y 2", years: "1993–2012", notes: "Eje delantero / cabina" },
      { brand: "Volvo", model: "FM7 / FM10 / FM12", years: "1998–2012", notes: "Eje delantero" },
    ],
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
  { label: "Distribuidores", href: "/distribuidores" },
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
