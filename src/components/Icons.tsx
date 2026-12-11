import type { ReactNode } from "react";

function Glyph({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 48 48" className={className ?? "size-8"} fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

const stroke = { stroke: "currentColor", strokeWidth: 2.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function IconClock({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <circle cx="24" cy="24" r="14" {...stroke} />
      <path d="M24 15v10l6 3" {...stroke} />
    </Glyph>
  );
}

export function IconSpark({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M24 6l3.2 9.4L37 18.5l-9.8 3.1L24 31l-3.2-9.4L11 18.5l9.8-3.1L24 6z" fill="currentColor" />
      <path d="M37 30l1.4 3.6L42 35l-3.6 1.2L37 40l-1.4-3.8L32 35l3.6-1.4L37 30z" fill="currentColor" />
    </Glyph>
  );
}

export function IconHome({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M8 22 24 9l16 13v17H30V28H18v11H8V22z" {...stroke} />
    </Glyph>
  );
}

export function IconScreen({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <rect x="8" y="11" width="32" height="20" rx="4" {...stroke} />
      <path d="M18 37h12M24 31v6" {...stroke} />
    </Glyph>
  );
}

export function IconCheck({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M12 25.5 20 33l16-18" {...stroke} />
    </Glyph>
  );
}

export function IconPalette({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M24 8c-8.4 0-15 6.2-15 14.2 0 6.2 4.2 9.3 8.2 9.3h2.2c1.4 0 2.1.8 2.1 2.1 0 2.8 2 4.4 4.4 4.4 6.6 0 12.1-5.2 12.1-13.6C38 14.4 31.6 8 24 8z" {...stroke} />
      <circle cx="18" cy="20" r="2.1" fill="currentColor" />
      <circle cx="24" cy="16" r="2.1" fill="currentColor" />
      <circle cx="30.5" cy="20" r="2.1" fill="currentColor" />
      <circle cx="31" cy="26.5" r="2.1" fill="currentColor" />
    </Glyph>
  );
}

export function IconFamily({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <circle cx="17" cy="16" r="4.2" {...stroke} />
      <circle cx="32" cy="18" r="3.3" {...stroke} />
      <path d="M7 36c1.4-5.4 4.6-8 10-8s8.6 2.6 10 8" {...stroke} />
      <path d="M26 34.5c.8-3.2 2.8-5 5.8-5 3.2 0 5.2 1.8 6.2 5" {...stroke} />
    </Glyph>
  );
}

export function IconChat({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M10 12h28v16H22l-8 7v-7h-4V12z" {...stroke} />
    </Glyph>
  );
}

export function IconHands({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M16 28c-4 0-7-2.4-7-6.2S12.2 16 16 16c1.2 0 2.2.3 3.2.8C20.2 14 22 12 24.6 12 28 12 30 15 30 18.2c2-.6 4.2.2 5.2 2.2 1.6 3.2.2 7.6-3.2 9.2" {...stroke} />
      <path d="M14 28c2.4 4 6 7 10 7s7.2-2.6 9.2-6" {...stroke} />
    </Glyph>
  );
}

export function IconBook({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M8 12h12.5C24 12 26 14 26 16.5V38c-2.2-1.6-4.6-2.2-7.5-2.2H8V12z" {...stroke} />
      <path d="M40 12H27.5C24 12 22 14 22 16.5V38c2.2-1.6 4.6-2.2 7.5-2.2H40V12z" {...stroke} />
    </Glyph>
  );
}

export function IconMenu({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M10 15h28M10 24h28M10 33h28" {...stroke} />
    </Glyph>
  );
}

export function IconClose({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M14 14l20 20M34 14 14 34" {...stroke} />
    </Glyph>
  );
}
