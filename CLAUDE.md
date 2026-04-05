# CLAUDE.md — DFG Truck Parts · Especificación Técnica Completa
> **Documento maestro para Claude Code.** Contiene todo lo necesario para construir dfgtruckparts.com desde cero: identidad de marca, arquitectura, diseño visual, wireframes, componentes React/Next.js y reglas de implementación. No omitir ninguna sección.

---

## 0. CONTEXTO DE MARCA (El ADN de DFG)

### Quiénes somos
- **Empresa:** DFG — marca B2B de repuestos heavy-duty aftermarket
- **Sede:** Lima, Perú. Operando desde **2007**
- **Modelo:** Importación directa cross-trade desde China → distribución mayorista en Sudamérica (Perú, Ecuador, Bolivia y otros mercados)
- **Portafolio:** Sistemas periféricos de alto desgaste — clutch, crucetas/cardanes, frenos, transmisión, suspensión, filtros, sistemas de aire. **Excluye segmento motor.**
- **Marcas compatibles:** Volvo, Scania, Mercedes-Benz, Kenworth, Hino, HOWO, y otras europeas/americanas/asianas

### Posicionamiento
- **Claim:** "Ingeniería Europea" — calidad homologada, precisión, rentabilidad para flotas
- **Tagline:** *Excelencia en cada pieza.*
- **Arquetipo:** Socio Confiable (Cuidador + Sabio)
- **Propósito de marca:** "Hacer del transporte un acto de confianza hoy, para juntos recorrer el mañana."

### Personalidad de comunicación
| Atributo | Descripción |
|---|---|
| **Firme, técnica y rigurosa** | Cuidamos cada dato y cada afirmación |
| **Precisa y empática** | Hablamos claro, sin adornos innecesarios |
| **Ágil y colaborativa** | Actuamos antes de que surja el problema |
| **Humana y motivadora** | Reconocemos el esfuerzo, celebramos lo bien hecho |

### Valores de marca
1. **Relaciones Genuinas** — vínculos sólidos, comercio justo, acompañamiento real
2. **Excelencia que Inspira** — hacemos las cosas bien desde la primera vez
3. **Innovación Constante** — desarrollamos nuevos productos y soluciones
4. **Compromiso y Adaptabilidad** — nos movemos al ritmo de la industria

### Reglas de tono para todos los textos
- ✅ Lenguaje B2B corporativo y técnico
- ✅ CTAs de mayorista: "Conviértete en Distribuidor", "Solicitar Cotización", "Acceder al Portal"
- ❌ Nunca: "Comprar ahora", "Añadir al carrito", descuentos B2C por volumen
- ❌ Nunca: lenguaje emocional/aspiracional de consumo masivo

---

## 1. IDENTIDAD VISUAL

### 1.1 Paleta de colores
```css
:root {
  /* Primarios */
  --color-black:      #0A0A0A;   /* Negro profundo — fondo dominante */
  --color-red:        #D72323;   /* Rojo DFG — acento primario */
  --color-red-dark:   #B01C1C;   /* Rojo oscuro — hover states */
  --color-red-light:  #E63333;   /* Rojo claro — highlights */

  /* Neutros */
  --color-white:      #FFFFFF;
  --color-gray-100:   #F5F5F5;
  --color-gray-300:   #C4C4C4;
  --color-gray-500:   #7A7A7A;
  --color-gray-700:   #3A3A3A;
  --color-gray-900:   #1A1A1A;   /* Superficies secundarias */

  /* Superficies */
  --surface-primary:  #0A0A0A;
  --surface-secondary:#111111;
  --surface-card:     #161616;
  --surface-elevated: #1E1E1E;

  /* Semánticos */
  --color-success:    #22C55E;
  --color-warning:    #F59E0B;
  --color-info:       #3B82F6;

  /* Opacidades de rojo para overlays */
  --red-alpha-10:     rgba(215, 35, 35, 0.10);
  --red-alpha-20:     rgba(215, 35, 35, 0.20);
  --red-alpha-80:     rgba(215, 35, 35, 0.80);
}
```

### 1.2 Tipografía — Familia "Now"
> Fuente: **Now** (geometric sans-serif). OFL licensed. Self-hosted como `.woff2`. Variante NowAlt disponible.

```css
/* Declaración de fuentes — /public/fonts/ */
@font-face {
  font-family: 'Now';
  src: url('/fonts/Now-Thin.woff2') format('woff2');
  font-weight: 100; font-display: swap;
}
@font-face {
  font-family: 'Now';
  src: url('/fonts/Now-Light.woff2') format('woff2');
  font-weight: 300; font-display: swap;
}
@font-face {
  font-family: 'Now';
  src: url('/fonts/Now-Regular.woff2') format('woff2');
  font-weight: 400; font-display: swap;
}
@font-face {
  font-family: 'Now';
  src: url('/fonts/Now-Medium.woff2') format('woff2');
  font-weight: 500; font-display: swap;
}
@font-face {
  font-family: 'Now';
  src: url('/fonts/Now-Bold.woff2') format('woff2');
  font-weight: 700; font-display: swap;
}
@font-face {
  font-family: 'Now';
  src: url('/fonts/Now-Black.woff2') format('woff2');
  font-weight: 900; font-display: swap;
}
```

**Escala tipográfica:**
| Token | Uso | Peso | Tamaño |
|---|---|---|---|
| `--text-display` | Hero headlines | Black (900) | clamp(3rem, 7vw, 6.5rem) |
| `--text-h1` | Page titles | Bold (700) | clamp(2rem, 4vw, 3.5rem) |
| `--text-h2` | Section titles | Bold (700) | clamp(1.5rem, 3vw, 2.5rem) |
| `--text-h3` | Card titles | Medium (500) | clamp(1.1rem, 2vw, 1.5rem) |
| `--text-subhead` | Subtítulos, CTAs | Medium (500) | 1rem — 1.125rem |
| `--text-body` | Cuerpo general | Regular (400) | 0.9375rem |
| `--text-small` | Labels, meta | Light (300) | 0.8125rem |
| `--text-micro` | Notas técnicas | Light (300) | 0.6875rem |

```css
:root {
  --font-family: 'Now', 'Helvetica Neue', sans-serif;
  --letter-spacing-tight: -0.03em;
  --letter-spacing-normal: -0.01em;
  --letter-spacing-wide: 0.08em;   /* Para labels en uppercase */
  --line-height-tight: 1.1;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.7;
}
```

### 1.3 Espaciado — Sistema de 8pt
```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  --space-32: 8rem;     /* 128px */

  /* Secciones */
  --section-padding-y: clamp(4rem, 8vw, 8rem);
  --section-padding-x: clamp(1.5rem, 5vw, 6rem);

  /* Layout */
  --container-max: 1440px;
  --container-wide: 1280px;
  --container-content: 1024px;
  --container-narrow: 720px;
}
```

### 1.4 Bordes y radios
```css
:root {
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-pill: 9999px;

  /* DFG usa esquinas tight — no circular */
  --card-radius: var(--radius-lg);
  --button-radius: var(--radius-md);
  --input-radius: var(--radius-md);
}
```

### 1.5 Sombras y elevación
```css
:root {
  --shadow-sm:  0 1px 3px rgba(0,0,0,0.4);
  --shadow-md:  0 4px 16px rgba(0,0,0,0.5);
  --shadow-lg:  0 8px 32px rgba(0,0,0,0.6);
  --shadow-red: 0 4px 24px rgba(215, 35, 35, 0.3);
  --shadow-red-intense: 0 8px 40px rgba(215, 35, 35, 0.5);
}
```

### 1.6 Principios de diseño visual
- **Tema dominante:** Dark (negro profundo). Sin modo claro.
- **Acento único:** Rojo DFG. Solo un acento por composición.
- **Fotografía:** Cinematográfica, producto real, fondos neutros oscuros. Nunca stock genérico.
- **Iconografía:** Líneas finas, estilo técnico/industrial. SVG inline.
- **Diagonal signature:** El brochure usa cortes diagonales como elemento gráfico. Replicar en secciones clave (clip-path).
- **Tipografía display:** Uppercase con letter-spacing apretado para headlines de impacto.
- **Grilla:** Asimétrica cuando corresponde. No todo 12 columnas iguales.

---

## 2. ARQUITECTURA DEL SITIO

### 2.1 Stack tecnológico
```
Framework:       Next.js 14+ (App Router)
Lenguaje:        TypeScript
Estilos:         Tailwind CSS + CSS Modules para componentes complejos
Animaciones:     Framer Motion
Íconos:          Lucide React + SVGs custom
Formularios:     React Hook Form + Zod
Emails:          Resend (notificaciones de formularios)
CMS (futuro):    Sanity v3 (para catálogo de productos)
Despliegue:      Vercel
Analytics:       Vercel Analytics
```

### 2.2 Estructura de carpetas
```
dfgtruckparts/
├── app/
│   ├── layout.tsx              # RootLayout con Nav + Footer
│   ├── page.tsx                # Homepage
│   ├── nosotros/
│   │   └── page.tsx
│   ├── productos/
│   │   ├── page.tsx            # Catálogo grid
│   │   └── [slug]/
│   │       └── page.tsx        # Ficha de producto
│   ├── portal/
│   │   ├── page.tsx            # Vista pública del portal
│   │   └── dashboard/
│   │       └── page.tsx        # Dashboard (auth required)
│   └── contacto/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileMenu.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Tag.tsx
│   ├── sections/              # Bloques de página
│   │   ├── HeroSection.tsx
│   │   ├── TrustBar.tsx
│   │   ├── ProductCarousel.tsx
│   │   ├── WhyDFG.tsx
│   │   ├── PortalPreview.tsx
│   │   ├── DistributorForm.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── RescueBanner.tsx
│   │   ├── ProductSheet.tsx
│   │   ├── PresenceMap.tsx
│   │   └── PortalDashboard.tsx
│   └── shared/
│       ├── SectionLabel.tsx   # Label rojo uppercase antes de títulos
│       ├── DiagonalDivider.tsx
│       ├── AnimatedCounter.tsx
│       └── ProductCard.tsx
├── lib/
│   ├── constants.ts
│   ├── types.ts
│   └── utils.ts
├── public/
│   ├── fonts/                 # Now family .woff2
│   ├── images/
│   └── icons/
└── styles/
    ├── globals.css
    └── tokens.css
```

### 2.3 Mapa de sitio
```
/                          → Homepage
/nosotros                  → About DFG
/productos                 → Catálogo (grid + filtros)
/productos/[slug]          → Ficha de producto individual
/portal                    → Portal de Distribuidores (vista pública)
/portal/dashboard          → Dashboard (requiere auth)
/contacto                  → Contacto
```

**Nav principal (orden):**
`Inicio` / `Nosotros` / `Productos` / `Portal de Distribuidores` / `Contacto`

**CTA destacado en nav:** `Conviértete en Distribuidor` (botón rojo, siempre visible)

---

## 3. COMPONENTES UI GLOBALES

### 3.1 Button
```tsx
// components/ui/Button.tsx
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;        // Si href → renderiza como <Link>
  type?: 'button' | 'submit';
  disabled?: boolean;
}

/* Estilos por variante:
  primary:   bg-[#D72323] text-white hover:bg-[#B01C1C] — con box-shadow rojo en hover
  secondary: bg-transparent border border-[#D72323] text-[#D72323] hover:bg-[#D72323] hover:text-white
  ghost:     bg-transparent text-white hover:text-[#D72323] — sin borde
  danger:    igual que primary pero para acciones destructivas
*/

/* Tamaños:
  sm: px-4 py-2 text-sm
  md: px-6 py-3 text-base (default)
  lg: px-8 py-4 text-lg uppercase tracking-widest font-medium
*/
```

### 3.2 SectionLabel (componente signature)
```tsx
// Aparece SIEMPRE antes de los títulos de sección
// Ejemplo: [▶ DISTRIBUIDORES] en rojo uppercase pequeño
interface SectionLabelProps {
  text: string;
  icon?: boolean;   // Incluye el ▶ de DFG
}

// Render: línea de acento rojo + texto uppercase tracking-wide text-[#D72323]
```

### 3.3 Card de Producto
```tsx
interface ProductCardProps {
  image: string;
  partNumber: string;
  name: string;
  family: string;           // Sistema al que pertenece (ej: "Clutch")
  compatibleBrands: string[];
  slug: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

/* Layout:
  - Fondo: surface-card (#161616)
  - Imagen: 4:3, fondo #111, object-contain
  - Badge "NUEVO" o "DESTACADO" en rojo — top-left
  - Part number: monospace, text-gray-500, text-xs uppercase
  - Nombre: text-white font-medium
  - Familia: tag rojo pill pequeño
  - Marcas: íconos o texto gris pequeño
  - Hover: borde rojo + shadow-red, imagen zoom suave (scale 1.05, 300ms)
  - CTA: "Ver especificaciones →" en ghost
*/
```

### 3.4 Navbar
```tsx
// Comportamiento:
// - Transparente sobre hero (top 0)
// - Solid bg-[#0A0A0A]/95 backdrop-blur con border-bottom al hacer scroll (>80px)
// - Sticky top-0 z-50
// - Mobile: hamburger → drawer desde la derecha

// Estructura desktop:
// [Logo DFG] ←→ [Nav links] ←→ [Btn: Portal] [Btn: Distribuidor — rojo]

// Logo: SVG inline, ancho máximo 120px
// Links: text-gray-300 hover:text-white, active:text-[#D72323]
// Indicador de página activa: subrayado rojo 2px animado
```

### 3.5 Footer
```tsx
// 4 columnas en desktop, 2 en tablet, 1 en mobile
// Col 1: Logo + tagline + países presentes
// Col 2: Navegación rápida
// Col 3: Familias de productos (links a /productos?familia=X)
// Col 4: Contacto + LinkedIn

// Barra inferior: © 2025 DFG | Todos los derechos reservados | Política de Privacidad
// Fondo: #0A0A0A con borde top rojo 1px
```

---

## 4. WIREFRAMES POR PÁGINA

---

### 4.1 HOMEPAGE (`/`)

**Bloque 1 — Hero**
```
Layout: Full-viewport (100vh mínimo)
Fondo: Video loop de camión/maquinaria pesada en movimiento
       O imagen cinematográfica de producto con overlay negro gradient
Overlay: linear-gradient(to right, rgba(0,0,0,0.92) 50%, rgba(0,0,0,0.4) 100%)

Contenido (columna izquierda, max-width 640px):
  [SectionLabel: "REPUESTOS HEAVY DUTY — B2B"]
  [H1 Display]: "Excelencia\nen cada\npieza." (3 líneas, salto intencional)
  [Body]: "Desde 2007 respaldamos flotas, distribuidores y operaciones
           en toda Sudamérica con repuestos de precisión y calidad europea."
  [CTA group]:
    → [Button primary lg]: "Conviértete en Distribuidor"
    → [Button ghost lg]:   "Ver Catálogo →"

Trust anchors debajo de los CTAs (inline, separados por | ):
  ✓ +18 años en el mercado  |  ✓ Presencia en 5 países  |  ✓ +500 referencias

Elemento decorativo:
  Diagonal roja cortando el fondo desde bottom-left hacia arriba
  Número grande tipográfico "2007" en transparencia baja (opacity 0.04)
  como elemento gráfico de fondo

Scroll indicator: flecha animada pulsante abajo
```

**Bloque 2 — Trust Bar (Estadísticas)**
```
Layout: Full-width, bg-[#111111], border-y border-[#D72323]
Altura: ~120px desktop

4 métricas centradas con separadores verticales rojos:
  [+18] Años de experiencia
  [5]   Países de distribución
  [500+] Referencias en catálogo
  [2]   Décadas respaldando flotas

Implementar con <AnimatedCounter> (countup al entrar en viewport — IntersectionObserver)
Números: font-black text-[#D72323] text-4xl
Labels: text-gray-400 text-sm uppercase tracking-wide
```

**Bloque 3 — Familias de Producto (Carousel)**
```
Layout: Section con fondo #0A0A0A
Header:
  [SectionLabel: "PORTAFOLIO"]
  [H2]: "Soluciones para cada\nsistema crítico"
  [Link]: "Ver catálogo completo →"  (alineado derecha)

Carousel (auto-scroll, pausa on hover/interaction):
  Cards horizontales — 3.5 visible en desktop, 1.2 en mobile
  Cada card = <ProductFamilyCard>:
    - Imagen del sistema (clutch, frenos, transmisión, etc.)
    - Nombre familia
    - Subtítulo breve (ej: "Para Volvo, Scania, Mercedes-Benz")
    - Número de referencias disponibles
    - Hover → borde rojo, CTA "Explorar →"

Familias a incluir:
  1. Sistemas de Clutch
  2. Crucetas y Cardanes
  3. Sistemas de Frenos
  4. Transmisión
  5. Suspensión
  6. Filtros
  7. Sistemas de Aire
  8. Desarrollos Exclusivos ← DESTACAR (diferenciador estratégico)

Controles: flechas custom (no navegador nativo), dots de posición
Notas: auto-scroll cada 4s, pausar si el usuario interactúa
```

**Bloque 4 — Por qué DFG (Bloque Rojo)**
```
Layout: Full-width bg-[#D72323], texto blanco
Diagonal superior e inferior (clip-path) para romper la horizontalidad

Contenido split (50/50 en desktop):
  Izquierda:
    [H2 blanco]: "Más que un proveedor.\nSomos tu socio estratégico."
    [Body blanco]: Párrafo sobre respaldo, calidad, servicio
    [Button secondary blanco]: "Conocer nuestra historia"

  Derecha: Grid 2x2 de ventajas:
    ┌─────────────────┬─────────────────┐
    │ Calidad          │ Respaldo        │
    │ homologada      │ postventa       │
    ├─────────────────┼─────────────────┤
    │ Desarrollos     │ Soporte         │
    │ Exclusivos      │ técnico         │
    └─────────────────┴─────────────────┘
  Cada celda: ícono blanco + título + descripción corta
```

**Bloque 5 — Preview del Portal**
```
Layout: bg-[#0F0F0F], con imagen/mockup del dashboard a la derecha

Izquierda:
  [SectionLabel: "PORTAL DE DISTRIBUIDORES"]
  [H2]: "Tu operación, organizada\nen un solo lugar."
  Lista de features (con checkmarks rojos):
    ✓ Catálogo técnico digital con fichas descargables
    ✓ Solicitud de cotizaciones en línea
    ✓ Seguimiento de pedidos en tiempo real
    ✓ Materiales de marketing exclusivos
    ✓ Acceso a tu ejecutivo comercial asignado
  [Button primary]: "Solicitar Acceso al Portal"
  [Button ghost]:   "Ya tengo cuenta — Ingresar →"

Derecha: Mockup del dashboard (screenshot o ilustración)
  Mostrar métricas, tabla de cotizaciones con badges de estado
  Usar --shadow-red-intense para efecto "glow" en el mockup
```

**Bloque 6 — Formulario de Captación de Distribuidores**
```
Layout: bg-[#111111] centrado, max-width 800px

[SectionLabel: "SER DISTRIBUIDOR"]
[H2]: "¿Distribuyes repuestos\nheavy-duty en tu región?"
[Subtítulo]: "Únete a la red de distribuidores DFG y accede a condiciones
              comerciales exclusivas, soporte técnico y respaldo de marca."

Formulario (React Hook Form + Zod):
  Row 1: [Nombre completo] [Empresa / Razón social]
  Row 2: [País] [Ciudad]
  Row 3: [Teléfono + código país] [Email corporativo]
  Row 4: [Marcas que manejas — multiselect]
  Row 5: [Mensaje / ¿Qué necesitas? — textarea]
  [Checkbox]: Acepto la política de privacidad
  [Button primary full-width lg]: "Enviar solicitud"

Validaciones:
  - Email: debe ser corporativo (advertencia si es gmail/hotmail)
  - Teléfono: formato internacional
  - Todos los campos obligatorios excepto Mensaje

Post-submit: mensaje de confirmación inline (no redirect)
  "Tu solicitud fue recibida. Un ejecutivo te contactará en menos de 48 horas."
```

**Bloque 7 — Footer**
```
Ver especificaciones en componente Footer (sección 3.5)
```

---

### 4.2 PÁGINA NOSOTROS (`/nosotros`)

**Estructura de bloques:**
```
Bloque 1 — Hero Nosotros
  Imagen: Equipo o instalaciones DFG (fondo oscuro, cinematic)
  [SectionLabel: "NUESTRA HISTORIA"]
  [H1 Display]: "19 años\nmanteniendo\nla industria\nen movimiento."
  Texto: Fundación 2007, trayectoria breve

Bloque 2 — Propósito
  Full-width rojo (misma diagonal signature)
  Quote grande: "Hacer del transporte un acto de confianza hoy,
                 para juntos recorrer el mañana."
  Atribución: — Propósito DFG

Bloque 3 — Nuestra Historia (Timeline)
  Línea de tiempo vertical con hitos:
  2007 → Fundación en Lima
  20XX → Expansión a Ecuador
  20XX → Incorporación de Bolivia
  20XX → Lanzamiento del portal digital
  [Ajustar años reales cuando se provean]
  Diseño: línea roja vertical, nodos circulares, texto alternado L/R

Bloque 4 — Valores (Grid 2x2)
  Relaciones Genuinas / Excelencia que Inspira /
  Innovación Constante / Compromiso y Adaptabilidad
  Cada valor: ícono SVG custom + título + descripción del brochure

Bloque 5 — Personalidad de Marca
  4 atributos (del brochure):
  Exigentes y Cuidadosos / Cercanos y Confiables /
  Adaptables y Proactivos / Inspiradores y Comprometidos
  Layout: cards horizontales numeradas (1,2,3,4)

Bloque 6 — Voz de la Marca
  [H2]: "Así hablamos en DFG"
  4 columnas con los atributos de comunicación
  (Firme/Técnica, Precisa/Empática, Ágil/Colaborativa, Humana/Motivadora)

Bloque 7 — Mapa de Presencia
  SVG o componente de mapa de Sudamérica
  Países destacados: Perú (HQ), Ecuador, Bolivia
  Tooltip por país: nombre + estado (distribución activa / próximamente)

Bloque 8 — CTA Final
  bg-[#D72323]
  [H2]: "Seamos socios estratégicos."
  [Button white]: "Contactar al equipo comercial"
```

---

### 4.3 PÁGINA PRODUCTOS (`/productos`)

**Nivel 1 — Catálogo Grid**
```
Layout: 2 columnas (sidebar filtros + grid principal)

Sidebar (280px fijo desktop, drawer en mobile):
  [Buscador OEM]:
    Placeholder: "Buscar por número OEM, marca o referencia..."
    Búsqueda en tiempo real (debounce 300ms)
    Estado vacío si no hay resultados
  [Filtros por Familia]:
    Checkboxes estilizados: Clutch / Crucetas / Frenos /
    Transmisión / Suspensión / Filtros / Aire / Desarrollos Exclusivos
  [Filtros por Marca de Vehículo]:
    Checkboxes: Volvo / Scania / Mercedes-Benz / Kenworth / Hino / HOWO / Otras
  [Filtros por Aplicación]:
    Camiones / Buses / Maquinaria Pesada / Minería
  [Limpiar filtros] link rojo

Grid principal:
  Header: "[X] resultados" + selector de vista (grid/lista) + ordenar por
  Grid: 3 col desktop, 2 tablet, 1 mobile
  Componente: <ProductCard> (ver sección 3.3)
  Paginación o infinite scroll (preferir paginación para SEO)

Banner Rescate — "¿No encuentras lo que buscas?":
  Posición: sticky al final del grid O banner rojo fijo al fondo en mobile
  Contenido:
    [Ícono búsqueda]
    "¿No encuentras lo que buscas?"
    "Consulta con nuestro equipo técnico. Tenemos acceso a referencias
     especiales y desarrollos exclusivos."
    [Button white]: "Consultar disponibilidad"
  → Abre modal con formulario de consulta rápida (nombre, email, referencia buscada)
```

**Nivel 2 — Ficha de Producto (`/productos/[slug]`)**
```
Layout: 2 columnas (imagen + datos)

Izquierda — Galería:
  Imagen principal grande (aspect-ratio 1:1 o 4:3)
  Thumbnails secundarios debajo
  Badge de familia (pill rojo)
  Badge "NUEVO" si aplica

Derecha — Información:
  [Part number]: monospace, gris, pequeño
  [H1]: Nombre del producto
  [Familia]: Tag + link a familia en catálogo

  Tabs de información (Framer Motion para transición):
    Tab 1 — ESPECIFICACIONES:
      Tabla técnica: dimensiones, materiales, normas, tolerancias
    Tab 2 — REFERENCIAS CRUZADAS:
      Tabla: Referencia OEM | Marca | Observaciones
    Tab 3 — APLICACIONES:
      Lista de vehículos/modelos compatibles con íconos de marca
    Tab 4 — INSTALACIÓN (si disponible):
      Notas técnicas o link a PDF de hoja técnica

  [Separator]
  [CTA primario]: "Solicitar Cotización" → Abre modal / redirige a formulario
  [CTA secundario]: "Descargar ficha técnica (PDF)"
  [CTA ghost]: "Consultar con un ejecutivo →"

  Alerta legal (pequeña, gris):
    "Los precios son bajo consulta. DFG opera exclusivamente como
     mayorista B2B. Contacta a tu ejecutivo asignado."

Sección inferior — Productos Relacionados:
  Carousel horizontal de <ProductCard> de la misma familia
```

---

### 4.4 PORTAL DE DISTRIBUIDORES (`/portal`)

**Estado Público (no autenticado)**
```
Hero del Portal:
  bg-[#0F0F0F] con elemento gráfico del dashboard en blur/fade
  [SectionLabel: "PORTAL EXCLUSIVO"]
  [H1]: "Tu hub de gestión\ncon DFG."
  [Body]: "Accede a catálogos técnicos, solicita cotizaciones,
           consulta el estado de tus pedidos y conecta con tu
           ejecutivo comercial desde un solo lugar."
  [Button primary lg]: "Solicitar Acceso"
  [Button ghost lg]:   "Ingresar a mi cuenta →"

Features Preview (grid 2x3):
  ┌─────────────────┬─────────────────┐
  │ 📋 Catálogo     │ 💬 Cotizaciones │
  │ técnico digital │ en línea        │
  ├─────────────────┼─────────────────┤
  │ 📦 Seguimiento  │ 🎯 Materiales   │
  │ de pedidos      │ de marketing    │
  ├─────────────────┼─────────────────┤
  │ 👤 Ejecutivo    │ 📊 Dashboard    │
  │ asignado        │ de métricas     │
  └─────────────────┴─────────────────┘
  Cada feature: ícono + título + descripción 2 líneas
  Cards: bg-surface-card, hover: borde rojo

Nota de acceso:
  "El acceso al Portal es exclusivo para distribuidores mayoristas autorizados.
   Para solicitar tu acceso, completa el formulario de inscripción."
  [Button secondary]: "Solicitar ser distribuidor"
```

**Estado Autenticado — Dashboard (`/portal/dashboard`)**
```
Layout: Sidebar nav izquierda (240px) + área de contenido

Sidebar:
  [Logo DFG pequeño]
  Nombre del distribuidor + empresa
  País | Ciudad
  Separador rojo
  Nav:
    → Dashboard (inicio)
    → Catálogo Técnico
    → Cotizaciones
    → Mis Pedidos
    → Materiales de Marketing
    → Soporte Técnico
    → Mi Ejecutivo
  [Cerrar sesión] — al fondo

Dashboard principal:
  Fila 1 — Métricas (4 tarjetas):
    [Cotizaciones activas] [Pedidos en tránsito] [Referencias favoritas] [Ejecutivo asignado]
    Cada métrica: número grande rojo + label + tendencia (↑↓)

  Fila 2 — Accesos rápidos (shortcuts):
    ┌──────────────┬──────────────┬──────────────┐
    │ Nueva        │ Buscar en    │ Descargar    │
    │ Cotización   │ Catálogo     │ Materials    │
    └──────────────┴──────────────┴──────────────┘

  Fila 3 — Seguimiento de cotizaciones:
    Tabla con columnas: N° Cotización | Fecha | Referencias | Estado | Ejecutivo | Acción
    Estados con badges color-coded:
      🟡 "En revisión"   → badge amarillo
      🔵 "Procesando"    → badge azul
      🟢 "Confirmada"    → badge verde
      ⚪ "Entregada"     → badge gris
      🔴 "Cancelada"     → badge rojo

  Fila 4 — Feed de novedades:
    Cards de noticias/actualizaciones DFG
    Nuevas referencias, actualizaciones de catálogo, comunicados
```

---

### 4.5 PÁGINA CONTACTO (`/contacto`)

**Estructura de bloques:**
```
Bloque 1 — Header
  bg-[#0A0A0A]
  [SectionLabel: "CONTACTO"]
  [H1]: "Hablemos de\ntu operación."
  Subtítulo: "Nuestro equipo comercial está listo para atenderte."

Bloque 2 — Split: Formulario + Info de contacto
  Izquierda (formulario):
    Para: [Selector — Ser distribuidor / Cotización / Soporte técnico / Otro]
    Nombre completo *
    Empresa *
    País + Ciudad *
    Email corporativo *
    Teléfono *
    Mensaje *
    [Button primary full]: "Enviar mensaje"

  Derecha (info directa):
    [H3]: "Contacto directo"
    Email: comercial@dfgtruckparts.com
    WhatsApp: +51 XXX XXX XXX (con link wa.me)
    Horario: Lun–Vie 8:00–18:00 (PET)

    [H3]: "Encuéntranos"
    Dirección Lima (sede)

    [H3]: "Presencia regional"
    Lista: Perú / Ecuador / Bolivia
    [Link]: "Ver mapa de distribuidores →"

    [H3]: "Síguenos"
    LinkedIn DFG (único canal confirmado)

Bloque 3 — FAQ rápido (Accordion)
  ¿DFG vende al retail? → No. Solo distribuidores mayoristas autorizados.
  ¿Cómo me convierto en distribuidor? → ...
  ¿Tienen soporte técnico? → ...
  ¿En qué países operan? → ...
  ¿Cuánto demora el proceso de cotización? → ...
```

---

## 5. ANIMACIONES Y TRANSICIONES

### 5.1 Principios
- Animaciones con propósito, no decorativas
- Duración base: **200–400ms**
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (spring-like) para entradas
- Easing: `ease-out` para salidas
- Respetar `prefers-reduced-motion`

### 5.2 Animaciones clave (Framer Motion)
```tsx
// Entrada de sección (scroll-triggered)
const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

// Stagger para grids de cards
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

// Hover en ProductCard
const cardHover = {
  scale: 1.02,
  boxShadow: '0 8px 40px rgba(215, 35, 35, 0.5)',
  transition: { duration: 0.2 }
};

// Navbar: bg aparece al scroll
// Usar useScroll + useMotionValueEvent

// AnimatedCounter: countup con spring
// useSpring({ from: 0, to: value, config: { tension: 60, friction: 20 } })
```

### 5.3 Transiciones de página
```tsx
// app/template.tsx (Next.js App Router)
// Fade + slide leve entre páginas
const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3 }
};
```

---

## 6. RESPONSIVIDAD

### 6.1 Breakpoints (Tailwind config)
```js
// tailwind.config.ts
screens: {
  'xs': '375px',
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1440px',
}
```

### 6.2 Reglas móvil-first
- Layout mobile primero, ampliar con `md:` y `lg:`
- Nav: hamburger en mobile → drawer desde derecha
- Sidebar de filtros: oculto en mobile → activar con botón "Filtrar"
- Portal dashboard: sidebar colapsa a bottom nav en mobile
- Tablas: scroll horizontal en mobile (no romper layout)
- Hero: texto centrado en mobile, left-aligned en desktop
- Trust bar: scroll horizontal en mobile (4 métricas en fila)
- Formularios: 1 columna en mobile, 2 en desktop
- CTAs: full-width en mobile

---

## 7. ACCESIBILIDAD

```
- Contraste mínimo: 4.5:1 para texto normal, 3:1 para texto grande
- Verificar: rojo #D72323 sobre negro #0A0A0A → SUPERA AA ✓
- Focus visible: outline 2px solid #D72323 en todos los elementos interactivos
- Skip to main content link (oculto hasta focus)
- Imágenes: alt text siempre descriptivo y técnico
- Formularios: labels explícitos (no solo placeholder)
- Modales: focus trap + Escape para cerrar
- ARIA roles en navbar, main, aside, footer
- lang="es" en <html>
```

---

## 8. PERFORMANCE

```
- Next.js Image component para TODAS las imágenes (WebP/AVIF auto)
- Fonts: next/font con subsetting + display:swap → en /public/fonts como woff2
- Lazy loading de secciones below-the-fold (dynamic imports)
- Carousel: virtualización si >20 items
- Bundle splitting por ruta (App Router lo hace automáticamente)
- Critical CSS inline (Next.js default)
- Preload hero image como <link rel="preload">
- Objetivos Core Web Vitals:
    LCP < 2.5s
    CLS < 0.1
    INP < 200ms
```

---

## 9. SEO Y METADATA

```tsx
// app/layout.tsx — Metadata base
export const metadata: Metadata = {
  metadataBase: new URL('https://dfgtruckparts.com'),
  title: {
    default: 'DFG | Repuestos Heavy Duty — Excelencia en Cada Pieza',
    template: '%s | DFG Truck Parts'
  },
  description: 'Distribuidor mayorista B2B de repuestos heavy-duty para transporte pesado, minería y maquinaria. Calidad europea desde 2007. Presencia en Perú, Ecuador y Bolivia.',
  keywords: ['repuestos heavy duty', 'aftermarket', 'clutch', 'frenos', 'transmisión', 'Volvo', 'Scania', 'Kenworth', 'distribuidores', 'Perú', 'Sudamérica'],
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'DFG Truck Parts',
  },
  robots: { index: true, follow: true },
};

// Structured Data (JSON-LD en layout o por página):
// Organization schema con foundingDate, areaServed, knowsAbout
```

---

## 10. VARIABLES DE ENTORNO

```bash
# .env.local
RESEND_API_KEY=                    # Para envío de formularios
NEXTAUTH_SECRET=                   # Auth del portal (si se implementa)
NEXTAUTH_URL=https://dfgtruckparts.com
NEXT_PUBLIC_SITE_URL=https://dfgtruckparts.com
SANITY_PROJECT_ID=                 # CMS futuro
SANITY_DATASET=production
```

---

## 11. DATOS MOCK PARA DESARROLLO

```ts
// lib/mock-data.ts

export const PRODUCT_FAMILIES = [
  { id: 'clutch',       name: 'Sistemas de Clutch',      count: 87, icon: 'clutch' },
  { id: 'crucetas',     name: 'Crucetas y Cardanes',      count: 64, icon: 'universal-joint' },
  { id: 'frenos',       name: 'Sistemas de Frenos',       count: 112, icon: 'brake' },
  { id: 'transmision',  name: 'Transmisión',              count: 43, icon: 'gearbox' },
  { id: 'suspension',   name: 'Suspensión',               count: 78, icon: 'suspension' },
  { id: 'filtros',      name: 'Filtros',                  count: 95, icon: 'filter' },
  { id: 'aire',         name: 'Sistemas de Aire',         count: 56, icon: 'air' },
  { id: 'exclusivos',   name: 'Desarrollos Exclusivos',   count: 28, icon: 'star' },
];

export const COMPATIBLE_BRANDS = [
  'Volvo', 'Scania', 'Mercedes-Benz', 'Kenworth', 'Hino', 'HOWO',
  'MAN', 'DAF', 'Iveco', 'Dongfeng'
];

export const TRUST_METRICS = [
  { value: 18,   suffix: '+', label: 'Años de experiencia' },
  { value: 5,    suffix: '',  label: 'Países de distribución' },
  { value: 500,  suffix: '+', label: 'Referencias en catálogo' },
  { value: 2,    suffix: '',  label: 'Décadas respaldando flotas' },
];

export const MOCK_QUOTES = [
  { id: 'DFG-2025-001', date: '2025-03-15', refs: 12, status: 'confirmed', executive: 'Carlos M.' },
  { id: 'DFG-2025-002', date: '2025-03-20', refs: 5,  status: 'processing', executive: 'Ana R.' },
  { id: 'DFG-2025-003', date: '2025-04-01', refs: 8,  status: 'review',    executive: 'Carlos M.' },
];
```

---

## 12. CHECKLIST DE IMPLEMENTACIÓN

### Fase 1 — Fundación
- [ ] Setup Next.js 14 + TypeScript + Tailwind
- [ ] Instalar y configurar Framer Motion
- [ ] Cargar fonts Now (.woff2) + configurar en globals.css
- [ ] Definir tokens CSS en globals.css (colores, espaciado, tipografía)
- [ ] tailwind.config.ts con colores DFG y breakpoints custom
- [ ] Componentes UI base: Button, Badge, Card, Input, SectionLabel
- [ ] Navbar con scroll behavior + mobile drawer
- [ ] Footer completo
- [ ] Layout principal (app/layout.tsx)

### Fase 2 — Homepage
- [ ] HeroSection con overlay + CTAs
- [ ] TrustBar con AnimatedCounter
- [ ] ProductCarousel con auto-scroll y pausa on interaction
- [ ] WhyDFG (bloque rojo con diagonal)
- [ ] PortalPreview con mockup
- [ ] DistributorForm con validación completa
- [ ] Footer

### Fase 3 — Páginas secundarias
- [ ] /nosotros (timeline + valores + mapa)
- [ ] /productos (catálogo + filtros + búsqueda OEM)
- [ ] /productos/[slug] (ficha técnica con tabs)
- [ ] /contacto (formulario + FAQ accordion)

### Fase 4 — Portal
- [ ] /portal (vista pública)
- [ ] /portal/dashboard (layout con sidebar + métricas + tabla)
- [ ] Sistema de autenticación básico

### Fase 5 — Pulido y producción
- [ ] SEO metadata por página
- [ ] Structured data (JSON-LD)
- [ ] Optimización de imágenes
- [ ] Accesibilidad (contraste, focus, ARIA)
- [ ] Performance audit (Core Web Vitals)
- [ ] Deploy en Vercel

---

## 13. RESTRICCIONES Y REGLAS ABSOLUTAS

```
1. NUNCA usar CTAs de e-commerce: "Comprar", "Añadir al carrito", "Precio: $XX"
2. NUNCA mostrar precios en ninguna página pública
3. NUNCA sugerir descuentos por volumen en UI
4. SIEMPRE incluir nota aclaratoria B2B en páginas de producto
5. SIEMPRE dirigir al contacto con ejecutivo, no a compra directa
6. El segmento de motor NO está en el portafolio — no incluir en filtros
7. El Portal es solo informacional (Nivel 1) — no procesamiento de órdenes
8. No usar imágenes de stock genéricas — solo producto real DFG o placeholders temáticos
9. Mantener tema oscuro consistente — sin modo claro
10. Toda comunicación de marca en español (es-PE como locale base)
```

---

*Documento generado: Abril 2025*
*Proyecto: dfgtruckparts.com — Rediseño Web B2B*
*Versión: 1.0 — Spec completa pre-build*
*Para uso exclusivo de Claude Code*
