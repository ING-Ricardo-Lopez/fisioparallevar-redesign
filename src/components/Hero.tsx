"use client";

import { animate, motion, useMotionValue, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { HERO_KEYFRAMES, sceneAt } from "@/lib/torso-scenes";
import { LINKS, upload } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowDown, Whatsapp } from "./Icons";
import Letters from "./Letters";
import StretchText from "./StretchText";
import Torso from "./Torso";

const STILL = HERO_KEYFRAMES[1];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const tape = useMotionValue(0);
  // The letters get a first squeeze with the tape; scrolling does the rest.
  const squeeze = useTransform(() => Math.min(1, tape.get() * 0.62 + scrollYProgress.get() * 0.76));
  // Both figures sink behind the tape at the bottom edge; the farther one sinks more.
  const abrilY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const torsoY = useTransform(scrollYProgress, [0, 1], [0, 170]);

  useEffect(() => {
    if (reduced) return;
    const intro = animate(tape, 1, { duration: 1.5, delay: 0.5, ease: [0.65, 0, 0.2, 1] });
    return () => intro.stop();
  }, [reduced, tape]);

  const getScene = useCallback(() => {
    const scene = sceneAt(HERO_KEYFRAMES, scrollYProgress.get() * 1.6);
    return { ...scene, mold: scene.mold * tape.get(), tape: tape.get() };
  }, [scrollYProgress, tape]);

  return (
    <section id="inicio" ref={ref} className="on-dark relative overflow-hidden bg-violet text-white">
      <div className="wrap grid min-h-svh grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr] pt-[4.5rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:min-h-[min(100svh,66rem)] lg:grid-rows-1 lg:pt-16">
        <div className="relative z-10 self-center lg:pt-6 lg:pb-24">
          <h1 className="display text-[clamp(2.45rem,11.2vw,4rem)] lg:text-[clamp(3.4rem,5.3vw,5.2rem)]">
            <Letters width={88} className="block">
              Vende
            </Letters>
            <StretchText progress={squeeze} from={62} to={112} className="text-tape">
              resultados,
            </StretchText>
            <StretchText progress={squeeze} from={112} to={50}>
              no sesiones.
            </StretchText>
          </h1>
          <p className="mt-3 max-w-[32rem] leading-normal text-lilac lg:mt-6 lg:text-xl lg:leading-relaxed">
            Cursos online de técnicas reductivas brasileñas y colombianas para esteticistas, masajistas,
            fisioterapeutas y quien empieza desde cero.
          </p>
          <div className="mt-4 flex gap-3 lg:mt-7">
            <a href="#cursos" className="button bg-tape px-4 whitespace-nowrap text-ink hover:bg-white sm:px-6 lg:max-xl:px-4">
              Encuentra tu curso
              <span className="max-sm:hidden">
                <ArrowDown />
              </span>
            </a>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="button bg-white/10 px-4 whitespace-nowrap text-white hover:bg-white/20 sm:px-6 lg:max-xl:px-4"
            >
              <Whatsapp />
              <span>
                <span className="max-sm:hidden lg:max-xl:hidden">Pregunta por </span>WhatsApp
              </span>
            </a>
          </div>
          <p className="mt-3 text-sm text-lilac motion-reduce:hidden lg:mt-6">
            Toca el torso de anillos: se moldea con las manos.
          </p>
        </div>

        <div className="hero-figures">
          <motion.div className="hero-torso" style={reduced ? undefined : { y: torsoY }}>
            <Torso
              getScene={getScene}
              stillScene={STILL}
              tone="onViolet"
              label="Figura de un torso hecha de anillos, con una cinta métrica amarilla en la cintura"
              className="h-full w-full"
            />
          </motion.div>
          {/* Lets the pointer through, so the torso can be worked right up to her arm. */}
          <motion.div className="hero-abril" style={reduced ? undefined : { y: abrilY }}>
            <Image
              src={upload("fisioparallevar-Abril-Lopez.png")}
              alt="Abril López con uniforme lila y un cabezal de aparatología en cada mano"
              width={1080}
              height={1350}
              preload
              sizes="(min-width: 1024px) 46rem, (min-width: 640px) 34rem, 92vw"
            />
          </motion.div>
        </div>
      </div>

      <div className="tape-x absolute inset-x-0 bottom-0 z-20 h-[4.25rem]">
        <div className="wrap h-full lg:grid lg:grid-cols-[1fr_1.12fr]">
          <p className="flex h-full w-max flex-col justify-center bg-ink px-5 leading-tight lg:col-start-2">
            <strong className="text-lg leading-tight">Abril López</strong>
            <span className="text-sm leading-tight text-lilac">Fisioterapeuta y creadora del método</span>
          </p>
        </div>
      </div>
    </section>
  );
}
