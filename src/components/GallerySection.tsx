import ScrollReveal from "./ScrollReveal";

const IMAGES = [
  "https://fisioparallevar.com/wp-content/uploads/2026/01/Aluna-1.jpg",
  "https://fisioparallevar.com/wp-content/uploads/2026/01/Aluna-7.jpg",
  "https://fisioparallevar.com/wp-content/uploads/2026/01/Aluna-5.png",
  "https://fisioparallevar.com/wp-content/uploads/2026/01/Aluna-6-768x1024.jpg",
  "https://fisioparallevar.com/wp-content/uploads/2026/01/Aluna-3.png",
  "https://fisioparallevar.com/wp-content/uploads/2026/01/Aluna-4.png",
];

export default function GallerySection() {
  return (
    <section className="py-20 md:py-28 overflow-hidden">
      <div className="container-section mb-12">
        <ScrollReveal animation="fade-up">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-ink mb-4">
              +15.000 alumnas{" "}
              <span className="text-brand">ya lo lograron</span>
            </h2>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed">
              Mujeres de todas partes del mundo transformaron su carrera en la estética reductiva.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex gap-4 px-4 animate-marquee" style={{ width: "fit-content" }}>
          {[...IMAGES, ...IMAGES].map((src, i) => (
            <div
              key={i}
              className="shrink-0 w-48 md:w-56 aspect-[3/4] rounded-xl overflow-hidden bg-surface-alt"
            >
              <img
                src={src}
                alt="Alumna certificada Fisioparallevar"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-surface to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-surface to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
