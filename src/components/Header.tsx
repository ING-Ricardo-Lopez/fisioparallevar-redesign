"use client";

import { useState, useEffect } from "react";
import { List, X } from "./Icons";

const NAV_LINKS = [
  { label: "Inicio", href: "#hero" },
  { label: "Cursos", href: "#cursos" },
  { label: "Sobre Abril", href: "#about" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 will-change-transform transition-[background-color,box-shadow] duration-150 ${
        scrolled
          ? "bg-surface border-b border-border shadow-sm"
          : "bg-ink"
      }`}
    >
      <nav className="container-section flex items-center justify-between h-16 md:h-20">
        <a
          href="#hero"
          className={`text-sm font-semibold tracking-tight transition-colors duration-300 ${
            scrolled ? "text-ink" : "text-surface-elevated/90 hover:text-surface-elevated"
          }`}
        >
          FISIOPARALLEVAR
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 ${
                  scrolled
                    ? "text-ink-muted hover:text-ink"
                      : "text-surface-elevated/70 hover:text-surface-elevated"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden transition-colors duration-300 ${
            scrolled ? "text-ink hover:text-ink/70" : "text-surface-elevated/90 hover:text-surface-elevated"
          }`}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={20} /> : <List size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className={`md:hidden animate-fade-in border-b ${
            scrolled
              ? "bg-surface border-border"
              : "bg-ink border-white/10"
          }`}
          style={{ animationDuration: "0.2s" }}
        >
          <ul className="container-section py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block py-2 text-sm font-medium transition-colors ${
                    scrolled
                      ? "text-ink-muted hover:text-ink"
                    : "text-surface-elevated/70 hover:text-surface-elevated"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
