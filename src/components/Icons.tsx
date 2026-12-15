import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {children}
    </svg>
  );
}

export const ArrowDown = () => (
  <Icon>
    <path d="M12 4v16M5 13l7 7 7-7" />
  </Icon>
);

export const ArrowOut = () => (
  <Icon>
    <path d="M7 17 17 7M8 7h9v9" />
  </Icon>
);

export const Plus = () => (
  <Icon>
    <path d="M12 4v16M4 12h16" />
  </Icon>
);

export const Whatsapp = () => (
  <Icon>
    <path d="M3.5 20.5 5 16.2A8.5 8.5 0 1 1 8.1 19.2Z" />
    <path d="M9 8.6c0 3.6 2.8 6.4 6.4 6.4l.6-1.9-2.1-1-1 .9a5 5 0 0 1-1.9-1.9l.9-1-1-2.1Z" />
  </Icon>
);
