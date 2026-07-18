"use client";

import type { ReactNode } from "react";

type Animation = "fade-up" | "fade-in" | "scale-in";

interface Props {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "span";
}

const animMap: Record<Animation, string> = {
  "fade-up": "animate-fade-up-scroll",
  "fade-in": "animate-fade-in-scroll",
  "scale-in": "animate-scale-in-scroll",
};

export default function ScrollReveal({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: Props) {
  return (
    <Tag
      className={`${className} ${animMap[animation]}`}
      style={{
        animationDelay: `${delay}ms`,
        animationRange: delay ? `entry ${delay / 8}% entry 85%` : undefined,
      } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
