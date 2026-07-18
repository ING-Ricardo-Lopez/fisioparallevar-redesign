import ScrollReveal from "./ScrollReveal";
import { ArrowRight, WhatsappLogo } from "./Icons";

export default function CtaSection() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-ink overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 20%, oklch(0.62 0.07 65) 0%, transparent 40%),
              radial-gradient(circle at 70% 80%, oklch(0.55 0.09 10) 0%, transparent 40%)`,
          }}
        />
      </div>

      <div className="container-section relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-surface-elevated mb-6">
              ¿Lista para{" "}
              <span className="text-gold">transformar tu futuro</span>?
            </h2>

            <p className="text-surface-elevated/60 text-base md:text-lg leading-relaxed mb-10 mx-auto max-w-lg">
              Únete a más de 15.000 alumnas que ya cambiaron su carrera y multiplicaron
              sus ingresos de la mano de Fisioparallevar.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://drenajelinfaticobrasileno-academyonline.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-ink font-semibold text-sm hover:brightness-110 transition-[filter,transform] duration-200 ease-spring active:scale-[0.97]"
              >
                Quiero inscribirme
                <ArrowRight size={16}  />
              </a>
              <a
                href="https://bit.ly/AQUÍ_MÁS_INFORMACIÓN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-surface-elevated/20 text-surface-elevated/80 font-medium text-sm hover:bg-surface-elevated/[0.06] hover:border-surface-elevated/30 transition-[background-color,border-color,transform] duration-200 ease-spring active:scale-[0.97]"
              >
                <WhatsappLogo size={16}  />
                Hablar con asesora
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
