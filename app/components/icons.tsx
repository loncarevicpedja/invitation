import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MapPin(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.6" />
    </svg>
  );
}

export function House(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10.5V20h14v-9.5" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

export function Car(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 16v-3l2-5a2 2 0 0 1 2-1.4h8A2 2 0 0 1 18 8l2 5v3" />
      <path d="M4 16h16" />
      <path d="M4 16v2.5" />
      <path d="M20 16v2.5" />
      <circle cx="7.5" cy="16.5" r="1.5" />
      <circle cx="16.5" cy="16.5" r="1.5" />
    </svg>
  );
}

export function Bride(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="12" cy="6.5" r="2.5" />
      <path d="M9 9c-2 1-3 3-3 5h12c0-2-1-4-3-5" />
      <path d="M7 14c-1 2-1.5 4-1.5 6h13c0-2-.5-4-1.5-6" />
      <path d="M5 9c2 1 3 1 4 0" />
      <path d="M19 9c-2 1-3 1-4 0" />
    </svg>
  );
}

export function Church(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3v4" />
      <path d="M10 5h4" />
      <path d="M12 7 4 12v8h16v-8z" />
      <path d="M10 20v-5h4v5" />
      <path d="M7 14h2" />
      <path d="M15 14h2" />
    </svg>
  );
}

export function Rings(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="9" cy="14" r="5" />
      <circle cx="15" cy="14" r="5" />
      <path d="M7 6l2 3" />
      <path d="M17 6l-2 3" />
    </svg>
  );
}

export function Tradition(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6 20V9l6-5 6 5v11" />
      <path d="M10 20v-5h4v5" />
      <path d="M9 11h6" />
      <path d="M12 4v3" />
    </svg>
  );
}

export function Champagne(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M9 3h6l-1 7a2 2 0 1 1-4 0z" />
      <path d="M12 12v8" />
      <path d="M9 21h6" />
      <path d="M10 6h4" />
    </svg>
  );
}

export function Calendar(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 9h16" />
      <path d="M9 3v4" />
      <path d="M15 3v4" />
      <path d="M9 13h2" />
      <path d="M13 13h2" />
      <path d="M9 17h2" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M5 4h4l1.5 4-2 1.5a11 11 0 0 0 6 6L16 13.5l4 1.5v4a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4z" />
    </svg>
  );
}
