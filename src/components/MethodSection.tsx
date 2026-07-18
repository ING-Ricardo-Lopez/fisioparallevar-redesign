import {
  UserPlus,
  BookOpenText,
  HandsPraying,
  Heartbeat,
} from "./Icons";

const STEPS = [
  {
    icon: UserPlus,
    title: "Inscripción",
    desc: "Acceso inmediato a la plataforma Hotmart después del pago.",
    accent: "gold",
    stepClass: "method-step-1",
    numClass: "method-num-1",
  },
  {
    icon: BookOpenText,
    title: "Teoría",
    desc: "Bases teóricas esenciales para tu aprendizaje desde el primer día.",
    accent: "brand",
    stepClass: "method-step-2",
    numClass: "method-num-2",
  },
  {
    icon: HandsPraying,
    title: "Práctica",
    desc: "Aprende cada maniobra hasta practicar con pacientes reales.",
    accent: "rose",
    stepClass: "method-step-3",
    numClass: "method-num-3",
  },
  {
    icon: Heartbeat,
    title: "Seguimiento",
    desc: "Clases en vivo y canales exclusivos para resolver todas tus dudas.",
    accent: "gold",
    stepClass: "method-step-4",
    numClass: "method-num-4",
  },
] as const;

const ACCENT_MAP = {
  gold: { icon: "text-gold", bg: "bg-gold/10", glow: "shadow-[0_0_40px_-8px_oklch(0.6_0.08_65_/_0.4)]" },
  brand: { icon: "text-brand-light", bg: "bg-brand/10", glow: "shadow-[0_0_40px_-8px_oklch(0.45_0.09_20_/_0.4)]" },
  rose: { icon: "text-rose", bg: "bg-rose/10", glow: "shadow-[0_0_40px_-8px_oklch(0.52_0.1_8_/_0.4)]" },
} as const;

export default function MethodSection() {
  return (
    <section
      className="relative bg-ink method-section-track py-20 lg:py-0"
    >
      <div className="method-sticky-inner">
        {/* Ambient light */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 30%, oklch(0.6 0.07 65) 0%, transparent 70%)",
          }}
        />

        <div className="container-section relative z-10 w-full">
          {/* Heading */}
          <div className="max-w-3xl mb-16 md:mb-24">
            <h2
              className="font-semibold tracking-[-0.04em] leading-[1] text-surface-elevated mb-6"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              Cómo es tu{" "}
              <span className="text-gold">experiencia de estudio</span>
            </h2>
            <p className="text-lg text-surface-elevated/50 leading-relaxed max-w-xl">
              Desde la inscripción hasta tu certificación, te acompañamos en cada paso.
            </p>
          </div>

          {/* Steps with progress line */}
          <div className="relative">
            {/* Progress track (background) */}
            <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-surface-elevated/10" />
            {/* Progress fill (scroll-driven) */}
            <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-gold via-brand-light to-rose method-progress-bar" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {STEPS.map((step, i) => {
                const accent = ACCENT_MAP[step.accent];
                return (
                  <div key={step.title} className="relative">
                    {/* Ghosted step number */}
                    <span
                      className={`block font-bold text-surface-elevated/[0.05] leading-[0.8] mb-4 select-none pointer-events-none ${step.numClass}`}
                      style={{ fontSize: "clamp(3rem, 6vw, 4.5rem)" }}
                    >
                      0{i + 1}
                    </span>

                    {/* Step content with scroll activation */}
                    <div className={step.stepClass}>
                      {/* Icon with glow */}
                      <div
                        className={`relative inline-flex items-center justify-center w-14 h-14 rounded-2xl ${accent.bg} ${accent.icon} mb-5 lg:mb-6 ring-1 ring-surface-elevated/10 ${accent.glow}`}
                      >
                        <step.icon size={24} />
                      </div>

                      <h3 className="text-xl font-semibold text-surface-elevated mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-surface-elevated/45 leading-relaxed max-w-[30ch]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
