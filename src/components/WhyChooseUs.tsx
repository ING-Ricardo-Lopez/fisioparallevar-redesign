import ScrollReveal from "./ScrollReveal";
import {
  Globe,
  SealCheck,
  ChartLineUp,
  GraduationCap,
  UsersThree,
  Laptop,
} from "./Icons";

const REASONS = [
  {
    icon: Globe,
    title: "Expertos Internacionales",
    desc: "Experiencia adquirida en más de 6 másters a nivel mundial.",
  },
  {
    icon: SealCheck,
    title: "Método Comprobado",
    desc: "Técnicas innovadoras con resultados excepcionales garantizados.",
  },
  {
    icon: ChartLineUp,
    title: "Único en su clase",
    desc: "Capacitaciones exclusivas que no encontrarás en otras academias.",
  },
  {
    icon: GraduationCap,
    title: "Certificación AMMCO",
    desc: "Aval oficial para validar tu formación profesional.",
  },
  {
    icon: UsersThree,
    title: "Acompañamiento de por vida",
    desc: "Soporte continuo en nuestros cursos online para tu éxito.",
  },
  {
    icon: Laptop,
    title: "Aprendizaje flexible",
    desc: "Estudia a tu ritmo, desde cualquier lugar, sin horarios fijos.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-section">
        <ScrollReveal animation="fade-up">
          <div className="max-w-2xl mb-14 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-ink mb-4">
              Tu éxito es{" "}
              <span className="text-brand">nuestra prioridad</span>
            </h2>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed">
              Más de 15.000 alumnas confiaron en nosotras. Estas son las razones.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {REASONS.map((r) => (
            <div key={r.title} className="flex gap-4 p-5 rounded-xl bg-surface-alt border border-border hover:border-brand-lighter/20 card-hover">
              <r.icon
                size={22}
                className="text-gold shrink-0 mt-0.5"
                
              />
              <div>
                <h3 className="text-sm font-semibold text-ink mb-1">{r.title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
