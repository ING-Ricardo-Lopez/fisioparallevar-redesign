"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef } from "react";
import Letters from "./Letters";
import StretchText from "./StretchText";

const FRUSTRATIONS = [
  {
    before: "Aplicas mil técnicas",
    key: "y el cambio no se ve.",
    answer:
      "Aprendes a valorar qué tipo de grasa tienes delante y a elegir el tratamiento que le corresponde.",
  },
  {
    before: "Compraste el multifuncional",
    key: "y nadie te enseñó a usarlo.",
    answer:
      "Aprendes a dosificarlo: parámetros, tiempos y temperaturas de cavitación, radiofrecuencia y lipoláser.",
  },
  {
    before: "Usas tratamientos costosos",
    key: "y cobras barato.",
    answer:
      "Aprendes una técnica que se hace solo con las manos y ves una clase dedicada a cuánto cobrar.",
  },
  {
    before: "Tu clienta viene una vez",
    key: "y no regresa.",
    answer:
      "Aprendes a combinar trabajo manual, ventosas, maderas y aparatos en un solo protocolo, en vez de repetir siempre lo mismo.",
  },
];

const LAST = FRUSTRATIONS.length + 1;

export default function Frustrations() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Rests a moment on the first and last panels.
  const travel = useTransform(scrollYProgress, [0.03, 0.92], [0, 1]);

  return (
    <section ref={ref} aria-labelledby="te-suena" className="track-section relative">
      <div className="track-stage">
        <motion.div className="track" style={{ "--p": travel } as MotionStyle}>
          <div className="track-panel px-5 md:px-10 motion-safe:md:px-[8vw]">
            <h2 id="te-suena" className="display text-[clamp(3.2rem,15vw,11rem)] md:whitespace-nowrap">
              ¿Te suena?
            </h2>
            <p className="max-w-[38rem] text-lg leading-relaxed md:text-2xl md:leading-normal">
              Cuatro situaciones que frenan a quien trabaja en estética corporal, y lo que aprendes para
              salir de cada una.
            </p>
          </div>

          {FRUSTRATIONS.map((item, i) => (
            <div key={item.key} className="track-panel px-5 md:px-10 motion-safe:md:px-[4vw]">
              <p className="display text-[clamp(1.9rem,8.4vw,2.6rem)] md:text-[clamp(2.6rem,5.6vw,6rem)]">
                <Letters width={70} className="block text-ink-soft">
                  {item.before}
                </Letters>
                <StretchText
                  progress={travel}
                  range={[(i + 0.35) / LAST, (i + 1.1) / LAST]}
                  from={112}
                  to={60}
                >
                  {item.key}
                </StretchText>
              </p>
              <p className="max-w-[38rem] text-lg leading-relaxed md:text-2xl md:leading-normal">{item.answer}</p>
            </div>
          ))}

          <div className="track-panel px-5 md:px-10 motion-safe:md:px-[6vw]">
            <p className="display text-[clamp(1.8rem,8.7vw,3rem)] md:text-[clamp(3.4rem,7.6vw,8rem)]">
              <Letters width={62} className="block text-ink-soft">
                No te falta esfuerzo.
              </Letters>
              <StretchText progress={travel} range={[0.82, 1]} from={50} to={78} className="text-violet-bright">
                Te falta un protocolo.
              </StretchText>
            </p>
            <p className="max-w-[38rem] text-lg leading-relaxed md:text-2xl md:leading-normal">
              Un orden de trabajo que puedes repetir, explicar y cobrar. Eso es lo que enseña cada curso.
            </p>
          </div>

          <div aria-hidden className="track-tape tape-x" />
        </motion.div>
      </div>
    </section>
  );
}
