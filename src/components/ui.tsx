import { useEffect, useRef, type ReactNode } from "react";
import { CHECKOUT_URL, PRICE, PRICE_FROM, formatBRL } from "../config";
import { checkoutHref } from "../lib/attribution";
import { cn } from "../lib/cn";

/** Espaçamento vertical compartilhado entre blocos da landing. */
export const sectionSpacingClass = "px-5 py-16 sm:px-8 md:py-24";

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
    <section id={id} aria-labelledby={labelledBy} className={cn(sectionSpacingClass, "scroll-mt-4", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

/** Rótulo pequeno acima dos títulos. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={cn(
        "mx-auto mb-5 w-fit rounded-full px-4 py-1.5 text-center text-xs font-extrabold uppercase tracking-[0.14em] sm:text-sm",
        light ? "bg-white/15 text-white" : "bg-blue/10 text-blue-deep",
      )}
    >
      {children}
    </p>
  );
}

export function Title({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={cn(
        "text-balance text-center text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mx-auto mt-5 max-w-3xl text-pretty text-center text-lg leading-relaxed text-muted sm:text-xl",
        className,
      )}
    >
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
    <li
      className={cn(
        "inline-flex max-w-full items-center rounded-full px-4 py-2 text-left text-sm font-bold leading-snug sm:text-base",
        sealTones[tone],
      )}
    >
      {children}
    </li>
  );
}

/** Selo "-60%" e preço de referência riscado, como na referência. Só aparece se houver os dois preços. */
function discountLabels() {
  if (PRICE == null || PRICE_FROM == null || PRICE_FROM <= PRICE) return null;
  const percent = Math.round((1 - PRICE / PRICE_FROM) * 100);
  return { percent, from: formatBRL(PRICE_FROM) };
}

export function BuyLink({
  children,
  className,
  size = "lg",
  pulse = false,
  discountBadge = false,
}: {
  children: ReactNode;
  className?: string;
  size?: "lg" | "md";
  pulse?: boolean;
  discountBadge?: boolean;
}) {
  const classNames = cn("btn-cta", size === "md" && "btn-cta-md", pulse && "btn-cta-pulse", className);
  const icon = size === "md" ? 18 : 22;
  const anchorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const anchor = anchorRef.current;
    if (anchor) anchor.href = checkoutHref(window.location.search);
  }, []);

  const link = (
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

  const labels = discountBadge ? discountLabels() : null;
  if (!labels) return link;

  return (
    <span className="cta-badge-wrap relative inline-flex max-w-full">
      <span className="cta-discount-badge-left" aria-hidden="true">
        Oferta -{labels.percent}%
      </span>
      {link}
      <span className="cta-discount-badge line-through" aria-hidden="true">
        de {labels.from}
      </span>
    </span>
  );
}

export function PriceLine({ tone = "default" }: { tone?: "default" | "inverse" }) {
  if (PRICE == null) return null;
  const current = formatBRL(PRICE);
  const from = PRICE_FROM != null && PRICE_FROM !== PRICE ? formatBRL(PRICE_FROM) : null;
  const muted = tone === "inverse" ? "text-white/80" : "text-muted";
  const por = tone === "inverse" ? "text-white" : "text-ink";

  return (
    <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-semibold sm:text-lg">
      {from ? (
        <>
          <span className={cn("line-through decoration-2", muted)}>De {from}</span>
          <span className={por}>por</span>
        </>
      ) : null}
      <span className="rounded-full bg-sun px-4 py-1 text-xl font-extrabold text-ink shadow-[0_6px_16px_-6px_rgba(16,24,32,0.45)] sm:text-2xl">
        {current}
      </span>
    </p>
  );
}

export function PriceStack({ tone = "default" }: { tone?: "default" | "inverse" }) {
  if (PRICE == null) return null;
  const current = formatBRL(PRICE);
  const from = PRICE_FROM != null && PRICE_FROM !== PRICE ? formatBRL(PRICE_FROM) : null;
  const inverse = tone === "inverse";

  return (
    <p className="flex flex-col items-center gap-1">
      {from ? (
        <span className={cn("text-lg font-semibold line-through decoration-2", inverse ? "text-white/75" : "text-muted")}>
          De {from}
        </span>
      ) : null}
      <span className={cn("text-5xl font-extrabold tracking-tight sm:text-6xl", inverse ? "text-white" : "text-sun")}>
        Por {current}
      </span>
    </p>
  );
}