import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { PRODUCT_FAMILIES } from "@/lib/mock-data";

const quickLinks = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Productos", href: "/productos" },
  { label: "Distribuidores", href: "/distribuidores" },
  { label: "Contacto", href: "/contacto" },
];

const countries = ["Perú", "Ecuador", "Bolivia"];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="bg-[#0A0A0A] border-t border-[#D72323]"
    >
      <div className="container-dfg py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 — Marca */}
          <div>
            <Link href="/" aria-label="DFG — Inicio" className="inline-block mb-4">
              <Image
                src="/images/brand/dfg-logo.png"
                alt="DFG Truck Parts"
                width={100}
                height={33}
                loading="lazy"
                quality={85}
                style={{ objectFit: "contain", width: "auto", maxHeight: "33px" }}
              />
            </Link>
            <p className="text-[#7A7A7A] text-sm leading-relaxed mb-4">
              Excelencia en cada pieza.
              <br />
              Importación directa y distribución mayorista de repuestos
              heavy-duty desde 2007.
            </p>
            <div className="flex flex-wrap gap-2">
              {countries.map((c) => (
                <span
                  key={c}
                  className="text-[0.6875rem] text-[#7A7A7A] uppercase tracking-wide border border-[#3A3A3A] rounded-sm px-2 py-1"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2 — Navegación */}
          <div>
            <h3 className="text-white text-sm font-medium uppercase tracking-[0.08em] mb-4">
              Navegación
            </h3>
            <ul className="flex flex-col gap-2" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#7A7A7A] text-sm hover:text-[#D72323] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Familias de producto */}
          <div>
            <h3 className="text-white text-sm font-medium uppercase tracking-[0.08em] mb-4">
              Portafolio
            </h3>
            <ul className="flex flex-col gap-2" role="list">
              {PRODUCT_FAMILIES.map((f) => (
                <li key={f.id}>
                  <Link
                    href={`/productos?familia=${f.id}`}
                    className="text-[#7A7A7A] text-sm hover:text-[#D72323] transition-colors duration-200"
                  >
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contacto */}
          <div>
            <h3 className="text-white text-sm font-medium uppercase tracking-[0.08em] mb-4">
              Contacto
            </h3>
            <ul className="flex flex-col gap-3" role="list">
              <li>
                <a
                  href="mailto:comercial@dfgtruckparts.com"
                  className="flex items-center gap-2 text-[#7A7A7A] text-sm hover:text-[#D72323] transition-colors duration-200"
                >
                  <Mail size={14} aria-hidden="true" />
                  comercial@dfgtruckparts.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/51999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#7A7A7A] text-sm hover:text-[#D72323] transition-colors duration-200"
                >
                  <Phone size={14} aria-hidden="true" />
                  +51 999 999 999
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Seguir DFG en LinkedIn"
                  className="flex items-center gap-2 text-[#7A7A7A] text-sm hover:text-[#D72323] transition-colors duration-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  LinkedIn DFG
                </a>
              </li>
            </ul>
            <p className="text-[#3A3A3A] text-xs mt-4">
              Lun–Vie 8:00–18:00 (PET)
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1A1A1A]">
        <div className="container-dfg py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[#3A3A3A] text-xs">
            © 2025 DFG Truck Parts. Todos los derechos reservados.
          </p>
          <Link
            href="/privacidad"
            className="text-[#3A3A3A] text-xs hover:text-[#7A7A7A] transition-colors"
          >
            Política de Privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
