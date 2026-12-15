"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useCallback, useRef } from "react";
import { METHOD_KEYFRAMES, sceneAt } from "@/lib/torso-scenes";
import StretchText from "./StretchText";
import Torso from "./Torso";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const STEPS = [
  {
    name: "Inscripción",
    lead: "Entras en cuanto pagas.",
    text: "Hotmart te envía el acceso al correo que usaste en la compra. Las clases ya están grabadas, así que empiezas cuando quieras.",
  },
  {
    name: "Teoría",
    lead: "Entiendes el porqué.",
    text: "Antes de tocar a nadie, aprendes cómo funciona el cuerpo y por qué cada técnica hace lo que hace.",
  },
  {
    name: "Práctica",
    lead: "Repites hasta que te sale.",
    text: "Ves cada maniobra en video 4K sobre una modelo real. La pausas, la repites y después la aplicas con tus primeras clientas.",
  },
  {
    name: "Seguimiento",
    lead: "Preguntas y te certificas.",
    text: "Resuelves dudas dentro de cada clase, en el grupo privado de alumnas y en clases en vivo. Al terminar recibes tu certificado curricular con aval de la AMMCO.",
  },
];

const COUNT = STEPS.length;
const STILL = METHOD_KEYFRAMES[COUNT - 1];

function Step({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const step = STEPS[index];
  const reduced = useReducedMotion();
  const center = (index + 0.5) / COUNT;
  const reach = 0.5 / COUNT;
  const presence = useTransform(progress, [center - reach * 1.5, center - reach * 0.5, center + reach * 0.5, center + reach * 1.5], [0, 1, 1, 0]);
  const opacity = useTransform(presence, [0, 1], [0.32, 1]);

  return (
    <li className="relative flex min-h-[70svh] items-center pl-14 motion-reduce:min-h-0 motion-reduce:pb-12 md:pl-24 lg:min-h-screen lg:motion-reduce:min-h-0 lg:motion-reduce:pb-20">
      <span
        aria-hidden
        className="display absolute top-1/2 left-0 -translate-y-20 z-[1] w-8 bg-ink py-1 text-center text-xl text-tape md:w-11 md:text-2xl"
      >
        {index + 1}
      </span>
      <motion.div data-scrub style={{ opacity: reduced ? 1 : opacity }}>
        <h3 className="display text-[clamp(2.3rem,10vw,3.4rem)] lg:text-[clamp(3.4rem,5vw,4.8rem)]">
          <StretchText progress={presence} from={50} to={96}>
            {step.name}
          </StretchText>
        </h3>
        <p className="mt-4 text-xl font-bold md:text-2xl">{step.lead}</p>
        <p className="mt-2 max-w-[30rem] text-lg leading-relaxed">{step.text}</p>
      </motion.div>
    </li>
  );
}

export default function Method() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const unrolled = useTransform(scrollYProgress, (p) => `inset(0 0 ${(1 - p) * 100}% 0)`);

  const getScene = useCallback(
    () => sceneAt(METHOD_KEYFRAMES, (scrollYProgress.get() * COUNT - 0.5) / (COUNT - 1), 0.35),
    [scrollYProgress],
  );

  return (
    <section id="metodo" aria-labelledby="metodo-titulo" className="bg-lilac pt-20 md:pt-32">
      <div className="wrap">
        <h2 id="metodo-titulo" className="display max-w-[16ch] text-[clamp(2.5rem,10vw,5.5rem)]">
          De la compra al certificado en cuatro pasos
        </h2>
      </div>

      <div className="wrap relative mt-6 overflow-y-clip lg:grid lg:grid-cols-2 lg:gap-8">
        {/* On phones the figure stays on top and the steps slide under it. */}
        <div className="sticky top-16 z-10 -mx-5 h-[44svh] bg-lilac pt-6 motion-reduce:static lg:top-0 lg:mx-0 lg:h-screen lg:pt-24 lg:pb-6">
          <Torso
            getScene={getScene}
            stillScene={STILL}
            tone="onLilac"
            label="La misma figura en cada paso: puntos sueltos, circulación linfática, manos trabajando la cintura y, al final, la cinta métrica con el sello del certificado"
            className="h-full w-full"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-full h-8 bg-gradient-to-b from-lilac to-transparent motion-reduce:hidden lg:hidden"
          />
        </div>

        <div className="relative">
          {/* What the scroll is measured against: on phones a step counts as current lower on the screen. */}
          <div ref={ref} aria-hidden className="absolute -top-[16svh] bottom-[16svh] w-px lg:inset-y-0" />
          <div aria-hidden className="absolute inset-y-0 left-0 w-8 bg-white/60 md:w-11">
            <motion.div
              className="tape-y h-full w-full motion-reduce:[clip-path:none]!"
              style={{ clipPath: unrolled }}
            />
          </div>
          <ol>
            {STEPS.map((step, index) => (
              <Step key={step.name} index={index} progress={scrollYProgress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
