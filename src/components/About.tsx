"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { upload } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import Letters from "./Letters";
import StretchText from "./StretchText";

const COUNTRIES = ["Brasil", "México", "Colombia", "Chile", "Perú", "Argentina"];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: entering } = useScroll({ target: ref, offset: ["start 80%", "start start"] });
  const { scrollYProgress: passing } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const portraitY = useTransform(passing, [0, 1], ["9%", "-3%"]);

  return (
    <section
      id="abril"
      ref={ref}
      aria-labelledby="abril-titulo"
      className="on-dark overflow-hidden bg-violet-bright text-white"
    >
      <div className="wrap grid gap-x-12 pt-20 md:pt-24 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr]">
        <h2
          id="abril-titulo"
          className="display relative z-10 text-[clamp(2.5rem,11vw,5rem)] lg:col-start-2 lg:text-[clamp(3.6rem,5.7vw,5.6rem)]"
        >
          <Letters width={84} className="block">
            Abril practicó
          </Letters>
          <StretchText progress={entering} from={122} to={62}>
            mil técnicas
          </StretchText>
          <Letters width={84} className="block">
            hasta lograr
          </Letters>
          <StretchText progress={entering} from={54} to={96} className="text-tape">
            un protocolo.
          </StretchText>
        </h2>

        <div className="relative z-10 order-last pt-12 pb-20 lg:col-start-2 lg:pt-10 lg:pb-20">
          <blockquote className="max-w-[34rem] text-2xl leading-snug font-semibold md:text-[2rem]">
            “Desde que inicié la carrera tuve muy claro mi objetivo, crecer más allá de los estándares de la
            comunidad; no he parado de crear e innovar.”
          </blockquote>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-lilac">
            Abril López es licenciada en fisioterapia y rehabilitación. Estudió reducción de medidas, con
            técnicas manuales y con aparatos, en {COUNTRIES.slice(0, -1).join(", ")} y {COUNTRIES.at(-1)}. Con
            eso armó una forma de trabajar que busca dos cosas: que funcione para la clienta y que no agote a
            quien da el masaje.
          </p>

          <dl className="mt-9 grid max-w-[34rem] grid-cols-2 gap-6">
            <div className="flex flex-col-reverse justify-end">
              <dt className="text-lilac">personas formadas</dt>
              <dd className="display text-[1.6rem] text-tape md:text-4xl">Más de 15 mil</dd>
            </div>
            <div className="flex flex-col-reverse justify-end">
              <dt className="text-lilac">países con alumnas</dt>
              <dd className="display text-[1.6rem] text-tape md:text-4xl">Más de 23</dd>
            </div>
          </dl>

          <p className="mt-9 max-w-[34rem] border-t border-white/25 pt-5 leading-relaxed text-lilac">
            Registrada como capacitadora externa afiliada a la Asociación Mexicana de Medicina Complementaria
            (AMMCO) en Drenaje Linfático Brasileño. <span className="whitespace-nowrap">Folio A-2405250005.</span>
          </p>
        </div>

        {/* The source photo carries a printed name tag at the bottom; the frame leaves it out. */}
        <div className="about-portrait mt-6 lg:mt-0">
          <motion.div style={reduced ? undefined : { y: portraitY }}>
            <Image
              src={upload("fisioparallevar-Abril-Lopez-1.png")}
              alt="Abril López de pie, con saco morado"
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 64rem, 122vw"
              className="w-full"
            />
          </motion.div>
        </div>
        <div aria-hidden className="tape-x relative -mx-5 h-7 md:-mx-10 lg:hidden" />
      </div>
    </section>
  );
}
