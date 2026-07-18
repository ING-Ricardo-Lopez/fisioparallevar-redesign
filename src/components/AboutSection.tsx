import ScrollReveal from "./ScrollReveal";

const METRICS = [
  { value: "+15.000", label: "Alumnas en todo el mundo" },
  { value: "+13", label: "Capacitaciones creadas" },
  { value: "+7", label: "Años de experiencia" },
  { value: "99%", label: "Ejercen la profesión" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-surface-alt">
      <div className="container-section">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <ScrollReveal animation="fade-up" className="relative">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-brand/5">
              <img
                src="https://fisioparallevar.com/wp-content/uploads/2026/01/fisioparallevar-Abril-Lopez-1.png"
                alt="Abril López — Fisioterapeuta y fundadora"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-2xl border border-border" />
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-ink mb-6">
              Transformamos{" "}
              <span className="text-brand">vidas y negocios</span>
            </h2>

            <div className="space-y-4 text-ink-muted leading-relaxed text-[0.9375rem] md:text-base">
              <p>
                Licenciada en fisioterapia y rehabilitación, con más de 5 másters en reducción
                de medidas con técnicas manuales y agentes físicos en Brasil, México, Colombia,
                Chile, Perú y Argentina.
              </p>
              <p>
                Infoproductora y dueña de la academia en estética reductiva más grande del
                mundo digital <strong className="text-ink">FISIOPARALLEVAR</strong>. He ayudado
                a más de 15 mil personas en más de 23 países a forjar un negocio rentable que
                les brinda libertad financiera.
              </p>
              <p>
                Mi nombre es Abril López, soy Fisioterapeuta y madre. Emprendedora, proactiva
                y apasionada por mi profesión. Desde que inicié la carrera tuve muy claro mi
                objetivo: crecer más allá de los estándares de la comunidad.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-border">
              {METRICS.map((m) => (
                <div key={m.label}>
                  <span className="block text-2xl md:text-3xl font-bold tracking-tight text-brand">
                    {m.value}
                  </span>
                  <span className="text-xs text-ink-muted uppercase tracking-wider mt-1 block">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
