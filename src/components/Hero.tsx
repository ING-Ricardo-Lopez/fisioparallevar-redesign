"use client";

import { ArrowRight, PlayCircle } from "./Icons";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] bg-ink overflow-hidden flex items-center pt-24 pb-16"
    >
      {/* Ambient gradient background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 70% 30%, oklch(0.6 0.07 65) 0%, transparent 60%),
              radial-gradient(ellipse 60% 50% at 20% 70%, oklch(0.52 0.09 10 / 0.8) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <div className="container-section relative z-10 w-full">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-20 items-center">
          {/* Left: Editorial copy */}
          <div className="animate-fade-up">
            <h1
              className="font-semibold tracking-[-0.04em] leading-[0.95] text-surface-elevated mb-8"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
            >
              Transforma tu carrera.
              <br />
              <span className="text-gold">Cambia cuerpos</span>
              <br className="hidden sm:block" /> en 10 días.
            </h1>

            <p className="text-lg md:text-xl text-surface-elevated/60 leading-relaxed mb-10 max-w-[42ch]">
              Certifícate con <strong className="text-surface-elevated font-semibold">Fisioparallevar</strong> y domina
              las técnicas más avanzadas de reducción de medidas y modelado corporal.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#cursos"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gold text-ink font-semibold text-sm hover:brightness-110 transition-[filter,transform] duration-200 ease-spring active:scale-[0.97]"
              >
                Ver cursos
                <ArrowRight size={16} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-surface-elevated/20 text-surface-elevated/80 font-medium text-sm hover:bg-surface-elevated/[0.06] hover:border-surface-elevated/30 transition-[background-color,border-color,transform] duration-200 ease-spring active:scale-[0.97]"
              >
                <PlayCircle size={16} />
                Conoce el método
              </a>
            </div>
          </div>

          {/* Right: Image with editorial treatment */}
          <div
            className="relative animate-scale-in"
            style={{ animationDelay: "0.15s" }}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-surface-elevated/[0.02] ring-1 ring-surface-elevated/10 grain-overlay">
              <img
                src="https://fisioparallevar.com/wp-content/uploads/2026/01/fisioparallevar-Abril-Lopez-1.png"
                alt="Abril López — Fundadora de Fisioparallevar"
                className="w-full h-full object-cover"
                loading="eager"
              />
              {/* Bottom gradient for depth */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/40 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
