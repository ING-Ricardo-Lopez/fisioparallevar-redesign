"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { COURSES } from "@/lib/courses";
import { LINKS, upload } from "@/lib/site";
import { ArrowOut } from "./Icons";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export default function CourseFinder() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const course = COURSES[selected];

  const onKeyDown = (event: KeyboardEvent) => {
    const last = COURSES.length - 1;
    const next = {
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  const choose = (index: number) => {
    setSelected(index);
    // On phones the result sits below the list, so bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      panel.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <section id="cursos" aria-labelledby="cursos-titulo" className="py-20 md:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 id="cursos-titulo" className="display text-[clamp(2.5rem,10vw,4.6rem)]">
            ¿Qué necesitas hoy?
          </h2>
          <div
            role="tablist"
            aria-labelledby="cursos-titulo"
            aria-orientation="vertical"
            className="mt-8"
            onKeyDown={onKeyDown}
          >
            {COURSES.map((item, index) => {
              const active = index === selected;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={active}
                  aria-controls="curso-elegido"
                  tabIndex={active ? 0 : -1}
                  onClick={() => choose(index)}
                  className={`relative block w-full cursor-pointer border-b border-ink/15 py-4 text-left text-xl leading-tight font-semibold transition-[padding,color] duration-300 ${
                    active ? "pl-4 text-ink" : "text-ink-soft hover:pl-2 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="marca-curso"
                      className="absolute inset-y-0 right-0 left-0 -z-10 bg-tape"
                      transition={{ duration: reduced ? 0 : 0.35, ease: [0.3, 0.8, 0.3, 1] }}
                    />
                  )}
                  {item.need}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={panel}
          role="tabpanel"
          id="curso-elegido"
          aria-labelledby={`tab-${course.id}`}
          tabIndex={0}
          className="scroll-mt-24"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={course.id}
              initial={reduced ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? undefined : { opacity: 0, x: -16 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="grid gap-8 md:grid-cols-2"
            >
              <Image
                src={upload(course.cover)}
                alt={`Portada del curso ${course.title}`}
                width={720}
                height={720}
                sizes="(min-width: 1024px) 24rem, (min-width: 768px) 45vw, 90vw"
                className="aspect-square w-full rounded-lg bg-lilac object-cover"
              />
              <div>
                <h3 className="display text-3xl md:text-[2.1rem]">{course.title}</h3>
                <p className="mt-4 leading-relaxed">{course.summary}</p>
                {course.length && <p className="mt-4 font-bold">{course.length}</p>}
              </div>
              <div className="md:col-span-2">
                <h4 className="font-bold">Qué incluye</h4>
                <ul className="mt-3 grid gap-x-8 md:grid-cols-2">
                  {course.includes.map((line) => (
                    <li key={line} className="border-t border-ink/15 py-3 leading-snug">
                      {line}
                    </li>
                  ))}
                </ul>
                {course.note && <p className="mt-4 max-w-[38rem] text-ink-soft">{course.note}</p>}
                <a
                  href={course.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button mt-7 w-full bg-violet-bright text-white hover:bg-ink sm:w-auto"
                >
                  Ver precio y temario
                  <ArrowOut />
                </a>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <div className="wrap mt-16">
        <p className="max-w-[40rem] leading-relaxed">
          También hay cursos de drenaje posoperatorio, drenaje posparto, ventosas y taping, y un diplomado en
          drenaje y moldeado corporal.{" "}
          <a
            href={LINKS.catalogue}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-violet-bright underline underline-offset-4 hover:text-ink"
          >
            Ver el catálogo completo
          </a>
        </p>
      </div>
    </section>
  );
}
