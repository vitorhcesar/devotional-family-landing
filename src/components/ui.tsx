import { useEffect, useRef, type ReactNode } from "react";
import { CHECKOUT_URL, PRICE, PRICE_FROM, formatBRL } from "../config";
import { checkoutHref } from "../lib/attribution";
import { cn } from "../lib/cn";

/** Padding horizontal/vertical compartilhado entre blocos da landing (mobile mais compacto, desktop arejado). */
export const sectionSpacingClass = "px-5 py-12 sm:px-8 md:py-20";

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
    <section id={id} aria-labelledby={labelledBy} className={cn(sectionSpacingClass, className)}>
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
  blue: "bg-blue-deep text-white",
  sky: "bg-sky text-blue-deep",
  sun: "bg-sun text-ink",
  butter: "bg-butter text-ink",
  ink: "bg-ink text-white",
  white: "bg-white text-ink",
} as const;

export type SealTone = keyof typeof sealTones;

export function Seal({ children, tone = "blue" }: { children: ReactNode; tone?: SealTone }) {
  return (
    <li className={cn("inline-flex max-w-full items-center rounded-full px-4 py-2 text-left text-sm font-bold leading-snug sm:text-base", sealTones[tone])}>
      {children}
    </li>
  );
}

export function BuyLink({
  children,
  className,
  size = "lg",
  pulse = false,
}: {
  children: ReactNode;
  className?: string;
  size?: "lg" | "md";
  pulse?: boolean;
}) {
  const classNames = cn("btn-cta", size === "md" && "btn-cta-md", pulse && "btn-cta-pulse", className);
  const icon = size === "md" ? 18 : 22;
  const anchorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const anchor = anchorRef.current;
    if (anchor) anchor.href = checkoutHref(window.location.search);
  }, []);

  return (
    <a
      ref={anchorRef}
      href={CHECKOUT_URL}
      className={classNames}
      onClick={(event) => {
        event.currentTarget.href = checkoutHref(window.location.search);
      }}
    >
      <span>{children}</span>
      <svg
        aria-hidden="true"
        width={icon}
        height={icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}

export function PriceLine({ tone = "default" }: { tone?: "default" | "inverse" }) {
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
      <span className="text-5xl font-extrabold tracking-tight text-blue-deep sm:text-6xl">Por {current}</span>
    </p>
  );
}
