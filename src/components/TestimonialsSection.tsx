import ScrollReveal from "./ScrollReveal";
import { Star, Quotes } from "./Icons";

const TESTIMONIALS = [
  {
    name: "Paulina Valgañón",
    country: "México",
    text: "En 2021 tomé el curso de drenaje linfático brasileño y mi viaje ha sido increíble. Resultados maravillosos: visibles, confiables, duraderos y sin dolor. Completé el curso de aparatología brasileña, una verdadera joya que ahora practico en mi clínica.",
  },
  {
    name: "Carla Pugol",
    country: "Argentina",
    handle: "@muzzit.centroorganico",
    text: "Descubrí a Abril López, una mentora totalmente diferente a cualquier otra que haya conocido, tanto a nivel humano como profesional. Lo que he logrado se debe a mi mentalidad de buscar cosas nuevas y diferentes.",
  },
  {
    name: "Deisy Terán",
    country: "Chile",
    handle: "@stetic_deisyteran",
    text: "No podía creerlo. Invertí en mi emprendimiento para que mis clientas obtuvieran resultados excelentes. Quería que la gente saliera diciendo 'wow'. Paso a paso, tal como nos enseñó el curso.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonios" className="py-20 md:py-28">
      <div className="container-section">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="max-w-2xl mb-14 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
              Lo que dicen{" "}
              <span className="text-brand">nuestras alumnas</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="relative bg-surface-elevated rounded-2xl p-6 md:p-8 border border-border hover:border-brand-lighter/20 card-hover">
              <Quotes size={28} className="text-brand/15 mb-4"  />

              <p className="text-sm md:text-base text-ink-muted leading-relaxed mb-6">
                {t.text}
              </p>

              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} className="text-gold"  />
                ))}
              </div>

              <div className="border-t border-border pt-4">
                <span className="block text-sm font-semibold text-ink">{t.name}</span>
                <div className="flex items-center gap-1 text-xs text-ink-muted">
                  <span>{t.country}</span>
                  {t.handle && (
                    <>
                      <span>·</span>
                      <span>{t.handle}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
