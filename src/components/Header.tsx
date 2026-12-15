"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useState } from "react";
import Letters from "./Letters";

const NAV = [
  { label: "Abril López", href: "#abril" },
  { label: "Método", href: "#metodo" },
  { label: "Cursos", href: "#cursos" },
  { label: "Alumnas", href: "#alumnas" },
  { label: "Dudas", href: "#dudas" },
];

export default function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const pulled = useTransform(scrollYProgress, (p) => `${(p - 1) * 100}%`);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));
  const light = solid || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        light ? "bg-ground text-ink" : "on-dark text-white"
      }`}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <nav aria-label="Principal" className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#inicio" className="display text-xl" onClick={() => setOpen(false)}>
          <Letters width={130}>fisio</Letters>
          <Letters width={62}>para</Letters>
          <Letters width={100}>llevar</Letters>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="py-2 font-semibold underline-offset-8 hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="-mr-3 flex min-h-11 items-center px-3 font-bold md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </nav>

      <ul id="menu" hidden={!open} className="wrap pb-6 md:hidden">
        {NAV.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={() => setOpen(false)}
              className="display block border-t border-ink/15 py-4 text-2xl"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Scroll progress: the tape being pulled out. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full h-3 overflow-hidden">
        <motion.div className="tape-x h-full border-b border-b-ink/40 w-full border-r-8 border-ink" style={{ x: pulled }} />
      </div>
    </header>
  );
}
