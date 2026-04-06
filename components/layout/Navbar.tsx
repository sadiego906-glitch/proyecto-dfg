"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";
import Button from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/mock-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        role="banner"
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#1E1E1E]"
            : "bg-transparent"
        )}
      >
        <div className="container-dfg flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" aria-label="DFG Truck Parts — Inicio" className="flex-shrink-0">
            <Image
              src="/images/brand/dfg-logo.png"
              alt="DFG Truck Parts"
              width={120}
              height={40}
              priority
              quality={90}
              style={{ objectFit: "contain", maxHeight: "40px", width: "auto" }}
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "relative text-sm font-medium transition-colors duration-200 pb-0.5",
                    isActive
                      ? "text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#D72323] after:rounded-full"
                      : "text-[#C4C4C4] hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="sm" href="/portal">
              Ingresar al Portal
            </Button>
            <Button variant="primary" size="sm" href="/contacto">
              Conviértete en Distribuidor
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden p-2 text-white hover:text-[#D72323] transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Menú de navegación"
        aria-modal="true"
        className={clsx(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={clsx(
            "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300",
            menuOpen ? "opacity-100" : "opacity-0"
          )}
        />
        {/* Drawer */}
        <nav
          aria-label="Menú móvil"
          className={clsx(
            "absolute top-0 right-0 bottom-0 w-72 bg-[#111111] border-l border-[#1E1E1E] flex flex-col pt-20 px-6 pb-8 transition-transform duration-300",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex flex-col gap-1 flex-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "py-3 px-4 rounded-[4px] text-base font-medium transition-colors duration-200",
                    isActive
                      ? "text-white bg-[#D72323]/10 border-l-2 border-[#D72323] pl-3"
                      : "text-[#C4C4C4] hover:text-white hover:bg-[#1E1E1E]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="flex flex-col gap-3 mt-6 border-t border-[#1E1E1E] pt-6">
            <Button variant="secondary" fullWidth href="/portal">
              Ingresar al Portal
            </Button>
            <Button variant="primary" fullWidth href="/contacto">
              Conviértete en Distribuidor
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
