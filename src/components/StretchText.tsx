"use client";

import { motion, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type StretchTextProps = {
  children: string;
  progress: MotionValue<number>;
  /** Progress stretch over which the letters change. */
  range?: [number, number];
  /** Letter width, from 50 (narrowest) to 150 (widest). */
  from: number;
  to: number;
  className?: string;
};

/** One line of display type whose letters change width with scroll. */
export default function StretchText({
  children,
  progress,
  range = [0, 1],
  from,
  to,
  className = "",
}: StretchTextProps) {
  const reduced = useReducedMotion();
  const width = useTransform(progress, range, [from, to]);

  return (
    <motion.span
      className={`letters stretch ${className}`}
      style={{ "--wdth": reduced ? to : width } as MotionStyle}
    >
      {children}
    </motion.span>
  );
}
