"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { upload } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Wording as published on the academy's site. […] marks what was left out.
const LEAD_QUOTE =
  "No podía creerlo al principio. Le dije a mi hermana: Necesito practicar contigo, necesito ver que esto sea real. […] Pero lo hice, paso a paso, tal como usted nos indicó en el curso. ¡Y wow, me quedé sorprendida!";

const QUOTES = [
  {
    text: "En 2021, decidí tomar el curso de drenaje linfático brasileño, y desde entonces, mi viaje ha sido increíble. […] Recientemente, completé el curso de aparatología brasileña, una verdadera joya que ahora practico en mi clínica.",
    name: "Paulina Valgañon",
    place: "México",
  },
  {
    text: "[…] Fue en este proceso que descubrí a Abril López, una mentora que ha demostrado ser totalmente diferente a cualquier otra que haya conocido, tanto a nivel humano como profesional.",
    name: "Carla Pugol",
    place: "Argentina, @muzzit.centroorganico",
  },
];

const PHOTOS = [
  { file: "Aluna-7.jpg", width: 500, height: 667, drift: -30, className: "w-[58vw] max-w-72" },
  { file: "Aluna-3.png", width: 200, height: 200, drift: 40, className: "w-[40vw] max-w-48 mt-24" },
  { file: "Aluna-5.png", width: 577, height: 652, drift: -10, className: "w-[58vw] max-w-72 mt-8" },
  { file: "Aluna-6-768x1024.jpg", width: 768, height: 1024, drift: 30, className: "w-[58vw] max-w-72" },
  { file: "Aluna-4.png", width: 200, height: 200, drift: -40, className: "w-[40vw] max-w-48 mt-32" },
  { file: "Aluna-1.jpg", width: 640, height: 480, drift: 15, className: "w-[58vw] max-w-72 mt-10" },
];

function Word({ text, range, progress }: { text: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.3, 1]);
  return <motion.span data-scrub style={{ opacity }}>{text} </motion.span>;
}

function Photo({ photo, progress }: { photo: (typeof PHOTOS)[number]; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [photo.drift, -photo.drift]);
  const reduced = useReducedMotion();
  return (
    <motion.li style={{ y: reduced ? 0 : y }} className={`shrink-0 snap-center ${photo.className}`}>
      <Image
        src={upload(photo.file)}
        alt="Alumna de Fisioparallevar mostrando su certificado"
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 768px) 18rem, 58vw"
        className="aspect-[4/5] w-full rounded-lg bg-lilac object-cover"
      />
    </motion.li>
  );
}

export default function Students() {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const photosRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: reading } = useScroll({ target: quoteRef, offset: ["start 85%", "end 45%"] });
  const { scrollYProgress: passing } = useScroll({ target: photosRef, offset: ["start end", "end start"] });
  const words = LEAD_QUOTE.split(" ");

  return (
    <section id="alumnas" aria-labelledby="alumnas-titulo" className="bg-lilac py-20 md:py-32">
      <div className="wrap">
        <h2 id="alumnas-titulo" className="display text-[clamp(2.5rem,10vw,5.5rem)]">
          Lo que cuentan las alumnas
        </h2>

        <figure className="mt-10 md:mt-14">
          <blockquote
            ref={quoteRef}
            className="max-w-[58rem] text-[clamp(1.55rem,6.2vw,2.9rem)] leading-[1.22] font-semibold"
          >
            {reduced
              ? LEAD_QUOTE
              : words.map((word, i) => (
                  <Word
                    key={i}
                    text={word}
                    progress={reading}
                    range={[i / words.length, Math.min(1, (i + 4) / words.length)]}
                  />
                ))}
          </blockquote>
          <figcaption className="mt-5">
            <strong>Deisy Terán</strong>, Chile, @stetic_deisyteran
          </figcaption>
        </figure>

        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
          {QUOTES.map((quote) => (
            <figure key={quote.name} className="border-t border-ink/20 pt-6">
              <blockquote className="text-lg leading-relaxed">{quote.text}</blockquote>
              <figcaption className="mt-4">
                <strong>{quote.name}</strong>, {quote.place}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div ref={photosRef} className="mt-16 md:mt-24">
        <ul
          tabIndex={0}
          aria-label="Fotos de alumnas con su certificado"
          className="flex snap-x gap-5 overflow-x-auto overflow-y-hidden px-5 py-12 [scrollbar-width:none] md:gap-8 md:px-10 2xl:justify-center"
        >
          {PHOTOS.map((photo) => (
            <Photo key={photo.file} photo={photo} progress={passing} />
          ))}
        </ul>
        <p className="wrap text-ink-soft">Alumnas con el certificado de su curso.</p>
      </div>
    </section>
  );
}
