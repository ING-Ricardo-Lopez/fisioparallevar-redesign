import type { CSSProperties, ReactNode } from "react";

type LettersProps = {
  children: ReactNode;
  /** Letter width, from 50 (narrowest) to 150 (widest). */
  width: number;
  className?: string;
};

/** Display type set to a fixed letter width. */
export default function Letters({ children, width, className = "" }: LettersProps) {
  return (
    <span className={`letters ${className}`} style={{ "--wdth": width } as CSSProperties}>
      {children}
    </span>
  );
}
