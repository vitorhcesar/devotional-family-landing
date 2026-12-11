import type { ReactNode } from "react";
import { CHECKOUT_URL, PRICE, PRICE_FROM, formatBRL } from "../config";
import { cn } from "../lib/cn";

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("px-5 py-20 sm:px-8 md:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function Title({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={cn(
        "text-balance text-center text-[2.05rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("mx-auto mt-6 max-w-3xl text-pretty text-center text-lg leading-relaxed text-muted sm:text-xl", className)}>
      {children}
    </p>
  );
}

const sealTones = {
  coral: "bg-coral-deep text-white",
  royal: "bg-royal-deep text-white",
  leaf: "bg-leaf-deep text-white",
  sun: "bg-sun text-ink",
  tangerine: "bg-tangerine text-ink",
  blush: "bg-blush text-ink",
  mist: "bg-mist text-ink",
  mint: "bg-mint text-ink",
  butter: "bg-butter text-ink",
  peach: "bg-peach text-ink",
} as const;

export type SealTone = keyof typeof sealTones;

export function Seal({ children, tone = "royal" }: { children: ReactNode; tone?: SealTone }) {
  return (
    <li className={cn("inline-flex max-w-full items-center rounded-full px-4 py-2 text-left text-sm font-bold leading-snug sm:text-base", sealTones[tone])}>
      {children}
    </li>
  );
}

export function BuyLink({
  children,
  className,
  variant = "coral",
}: {
  children: ReactNode;
  className?: string;
  variant?: "coral" | "sun";
}) {
  const styles =
    variant === "sun"
      ? "bg-sun text-ink shadow-[0_12px_28px_rgba(28,36,51,0.14)]"
      : "bg-coral-deep text-white shadow-[0_12px_28px_rgba(196,30,48,0.28)]";

  return (
    <a
      href={CHECKOUT_URL}
      className={cn(
        "inline-flex min-h-14 w-full items-center justify-center rounded-full px-7 py-3 text-center text-lg font-bold leading-tight sm:w-auto",
        "transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        styles,
        className,
      )}
    >
      {children}
    </a>
  );
}

export function PriceLine({ tone = "cream" }: { tone?: "cream" | "inverse" }) {
  if (PRICE == null) return null;
  const current = formatBRL(PRICE);
  const from = PRICE_FROM != null && PRICE_FROM !== PRICE ? formatBRL(PRICE_FROM) : null;
  const muted = tone === "inverse" ? "text-white" : "text-muted";
  const por = tone === "inverse" ? "text-white" : "text-ink";

  return (
    <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-semibold sm:text-lg">
      {from ? (
        <>
          <span className={cn("line-through decoration-2", muted)}>De {from}</span>
          <span className={por}>por</span>
        </>
      ) : null}
      <span className="rounded-full bg-sun px-3 py-1 text-xl font-extrabold text-ink sm:text-2xl">{current}</span>
    </p>
  );
}

export function PriceStack() {
  if (PRICE == null) return null;
  const current = formatBRL(PRICE);
  const from = PRICE_FROM != null && PRICE_FROM !== PRICE ? formatBRL(PRICE_FROM) : null;

  return (
    <p className="flex flex-col items-center gap-2">
      {from ? <span className="text-xl font-semibold text-muted line-through decoration-2">De {from}</span> : null}
      <span className="text-5xl font-extrabold tracking-tight text-coral-deep sm:text-6xl">Por {current}</span>
    </p>
  );
}
