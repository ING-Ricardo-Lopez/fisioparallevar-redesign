"use client";

import { ArrowRight, Certificate, Clock, ShieldCheck } from "./Icons";
import ScrollReveal from "./ScrollReveal";

const COURSES = [
  {
    title: "Fórmula Brasileña con Aparatología",
    desc: "Lipoláser, cavitación, radiofrecuencia y drenaje brasileño. La fórmula definitiva para eliminar grasas y reducir medidas.",
    image: "https://fisioparallevar.com/wp-content/uploads/2026/01/FORMULA-BRASILENA-CON-APARATOLOGIA.png",
    href: "https://go.hotmart.com/U80688242O",
    tags: ["Aparatología", "Brasileño"],
  },
  {
    title: "Drenaje Linfático Brasileño",
    desc: "Moldea la silueta hasta 2 tallas menos desde la primera sesión, solo con tus manos. Experta en menos de 10 días.",
    image: "https://fisioparallevar.com/wp-content/uploads/2026/01/DRENAJE-LINFATICO-BRASILENO-scaled.png",
    href: "https://go.hotmart.com/K74540500I",
    tags: ["Manual", "Brasileño"],
  },
  {
    title: "Marcaje Abdominal Colombiano",
    desc: "Logra una silueta reloj de arena 360. Reduce, desinflama y marca el abdomen sin cansancio desde la primera sesión.",
    image: "https://fisioparallevar.com/wp-content/uploads/2026/01/marcaje-abdominal-colombiano.png",
    href: "https://go.hotmart.com/Y74574053L",
    tags: ["Colombiano", "Maderoterapia"],
  },
  {
    title: "Micropuntura Brasileña 3 en 1",
    desc: "Técnica 100% brasileña que trabaja cicatrices, alopecia, estrías, manchas y flacidez. Regeneración orgánica desde la primera sesión.",
    image: "https://fisioparallevar.com/wp-content/uploads/2026/01/MICROPUNTURA-BRASILENA-3-en-1.png",
    href: "https://go.hotmart.com/S95593158J",
    tags: ["Avanzada", "Brasileño"],
  },
  {
    title: "Colombian Wood Therapy",
    desc: "Versión en inglés del marcaje abdominal colombiano. Maderoterapia sin dolor para el mercado internacional.",
    image: "https://fisioparallevar.com/wp-content/uploads/2026/01/COLOMBIAN-WOOD-THERAPY.jpg",
    href: "https://go.hotmart.com/O103841647T",
    tags: ["English", "Wood Therapy"],
  },
];

const PILLARS = [
  {
    icon: Clock,
    label: "100% Online",
    desc: "Acceso de por vida en Hotmart desde web o app.",
  },
  {
    icon: Certificate,
    label: "Certificado",
    desc: "Diploma Hotmart a tu nombre al completar el curso.",
  },
  {
    icon: ShieldCheck,
    label: "Garantía total",
    desc: "Satisfacción garantizada. Actualizamos el curso siempre.",
  },
];

function CourseCard({
  course,
}: {
  course: (typeof COURSES)[0];
}) {
  return (
    <article className="group relative bg-surface-elevated rounded-2xl overflow-hidden border border-border hover:border-brand-lighter/30 card-hover">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-spring"
            loading="lazy"
          />
          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-[background-color] duration-500" />
        </div>

        <div className="p-5 md:p-6">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {course.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand/10 text-brand-light"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-base md:text-lg font-semibold tracking-tight text-ink mb-2">
            {course.title}
          </h3>

          <p className="text-sm text-ink-muted leading-relaxed mb-4">
            {course.desc}
          </p>

          <a
            href={course.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-light hover:text-brand transition-colors group/link"
          >
            Ver curso
            <ArrowRight
              size={14}
              
              className="group-hover/link:translate-x-0.5 transition-transform"
            />
          </a>
        </div>
      </article>
  );
}

export default function CoursesSection() {
  return (
    <section id="cursos" className="py-20 md:py-28">
      <div className="container-section">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="max-w-2xl mb-14 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-ink mb-4">
              Capacitaciones{" "}
              <span className="text-brand">Fisioparallevar</span>
            </h2>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed">
              Conviértete en experta en técnicas estéticas brasileñas y colombianas en menos de 10 días.
            </p>
          </div>
        </ScrollReveal>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 md:mb-16">
          {PILLARS.map((p) => (
            <div key={p.label} className="flex items-start gap-3 p-4 rounded-xl bg-surface-alt">
              <p.icon size={20} className="text-gold shrink-0 mt-0.5"  />
              <div>
                <span className="text-sm font-semibold text-ink">{p.label}</span>
                <p className="text-xs text-ink-muted mt-0.5">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {COURSES.slice(0, 3).map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>

        {/* Bottom row: 2 courses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 mt-5 md:mt-6">
          {COURSES.slice(3).map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://drenajelinfaticobrasileno-academyonline.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand text-surface-elevated font-semibold text-sm hover:brightness-110 transition-[filter,transform] duration-200 ease-spring active:scale-[0.97]"
          >
            Ver todos los cursos
            <ArrowRight size={16}  />
          </a>
        </div>
      </div>
    </section>
  );
}
