"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { LINKS, academyUpload } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Whatsapp } from "./Icons";
import StretchText from "./StretchText";

export default function ClosingCta() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end end"] });
  const pulled = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);

  return (
    <section ref={ref} aria-labelledby="cierre" className="on-dark overflow-hidden bg-violet text-white">
      <div className="wrap grid items-center gap-12 py-20 md:grid-cols-[1.3fr_1fr] lg:gap-16 lg:py-28">
        <div>
          <h2
            id="cierre"
            className="display text-[clamp(2.5rem,11vw,4rem)] md:text-[clamp(2.6rem,5.8vw,5.6rem)]"
          >
            <span className="block">Empieza por</span>
            <span className="block">el curso</span>
            <StretchText progress={scrollYProgress} from={104} to={62} className="text-tape">
              que te falta.
            </StretchText>
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-lilac md:text-xl">
            Cuéntanos qué servicios das hoy y qué te gustaría ofrecer. Una asesora de la academia te dice por
            cuál curso empezar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="button bg-tape text-ink hover:bg-white"
            >
              <Whatsapp />
              Escribir por WhatsApp
            </a>
            <a href="#cursos" className="button bg-white/10 text-white hover:bg-white/20">
              Volver a los cursos
            </a>
          </div>
        </div>

        {/* The source photo is 598 px wide: keep the frame well under that. */}
        <div className="flex w-full max-w-[24rem] overflow-hidden rounded-lg md:justify-self-end">
          <div aria-hidden className="w-9 shrink-0 overflow-hidden bg-white/10">
            <motion.div className="tape-y h-full" style={{ y: reduced ? 0 : pulled }} />
          </div>
          {/* Slight zoom from the top left: the source has carousel controls on its right and bottom edges. */}
          <div className="min-w-0 flex-1 overflow-hidden">
            <Image
              src={academyUpload("2025/05/Captura-de-pantalla-2024-09-22-154535.png")}
              alt="Abril López sonriendo, con saco magenta"
              width={598}
              height={844}
              sizes="22rem"
              className="w-full origin-top-left scale-[1.12]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
