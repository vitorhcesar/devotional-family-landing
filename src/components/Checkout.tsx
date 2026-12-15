import { useEffect, useRef, useState } from "react";
import { PRICE, PRICE_FROM, embedCheckout, formatBRL } from "../config";
import { copy } from "../content/landing";
import { embedSrc, externalCheckoutHref } from "../lib/attribution";
import { RESIZE_WAIT_MS, readPurchaseOrderId, readResizeHeight, showProminentFallback } from "../lib/embed";

export function CheckoutPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const previousOverflow = document.body.style.overflow;
    document.title = "Pagamento | Devocional Family";
    document.body.style.overflow = "hidden";
    return () => {
      document.title = previousTitle;
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const search = window.location.search;
  const src = embedCheckout.url ? embedSrc(embedCheckout.url, search) : null;
  const external = externalCheckoutHref(search);

  return (
    <div className="checkout-screen">
      <CheckoutHeader />
      <div className="flex min-h-0 flex-1">
        <CheckoutSummary />
        <StoreFrame src={src} external={external} />
      </div>
    </div>
  );
}

function CheckoutHeader() {
  const back = `/${window.location.search}`;

  return (
    <header className="checkout-header">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <a href={back} className="checkout-back">
          <Chevron />
          {copy.checkout.back}
        </a>
        <span aria-hidden="true" className="hidden h-4 w-px bg-ink/15 sm:block" />
        <p className="truncate text-sm font-semibold tracking-tight text-ink">
          <span className="text-blue">Devocional </span>
          Family
        </p>
      </div>
      <p className="checkout-secure">
        <Lock />
        <span>{copy.checkout.secure}</span>
      </p>
    </header>
  );
}

function CheckoutSummary() {
  const current = PRICE != null ? formatBRL(PRICE) : null;
  const from = PRICE_FROM != null && PRICE != null && PRICE_FROM !== PRICE ? formatBRL(PRICE_FROM) : null;

  return (
    <aside className="checkout-summary">
      <img
        src="/images/capa-640.webp"
        alt={copy.checkout.coverAlt}
        width={640}
        height={853}
        className="w-[4.75rem] rounded-md border border-ink/10"
      />
      <div className="min-w-0">
        <p className="text-base font-semibold tracking-tight text-ink">{copy.checkout.product}</p>
        {current ? (
          <p className="mt-2 text-sm font-semibold leading-snug text-ink">
            {from ? (
              <>
                <span className="font-normal text-muted line-through decoration-1">De {from}</span> por {current}
              </>
            ) : (
              <>Por {current}</>
            )}
          </p>
        ) : null}
      </div>
    </aside>
  );
}

function CheckoutPending() {
  return (
    <div role="status" aria-live="polite" className="flex h-full min-h-full flex-col justify-center bg-white px-6 py-10 sm:px-10">
      <div className="mx-auto w-full max-w-md">
        <p className="text-center text-base font-semibold tracking-tight text-ink">{copy.checkout.preparing}</p>
        <div aria-hidden="true" className="mt-8 grid gap-3">
          <span className="checkout-shimmer block h-3 rounded-md" />
          <span className="checkout-shimmer block h-3 w-4/5 rounded-md" />
          <span className="checkout-shimmer mt-2 block h-10 rounded-md" />
          <span className="checkout-shimmer block h-10 rounded-md" />
          <span className="checkout-shimmer mt-2 block h-3 w-2/5 rounded-md" />
        </div>
      </div>
    </div>
  );
}

function StoreFrame({ src, external }: { src: string | null; external: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const announcedOrders = useRef(new Set<string>());
  const [ready, setReady] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [heardResize, setHeardResize] = useState(false);
  const prominent = showProminentFallback({ embedUrl: src ?? "", heardResize, elapsedMs });

  useEffect(() => {
    if (!src) return;
    const timer = window.setTimeout(() => setElapsedMs(RESIZE_WAIT_MS), RESIZE_WAIT_MS);
    return () => window.clearTimeout(timer);
  }, [src]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== embedCheckout.origin) return;
      const frame = iframeRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      if (readResizeHeight(event.data) != null) {
        setHeardResize(true);
        return;
      }
      const orderId = readPurchaseOrderId(event.data);
      if (!orderId || announcedOrders.current.has(orderId)) return;
      announcedOrders.current.add(orderId);
      window.dispatchEvent(new CustomEvent("vhstore:purchase", { detail: { orderId } }));
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-white">
      {prominent ? null : <QuietFallback href={external} />}
      <div className="relative min-h-0 flex-1">
        {src ? (
          <iframe
            ref={iframeRef}
            src={src}
            title={copy.checkout.frameTitle}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="payment; clipboard-write"
            onLoad={() => setReady(true)}
            aria-hidden={ready && !prominent ? undefined : true}
            tabIndex={ready && !prominent ? undefined : -1}
          />
        ) : null}
        {src && !ready && !prominent ? (
          <div className="absolute inset-0 bg-white">
            <CheckoutPending />
          </div>
        ) : null}
        {prominent ? <ProminentFallback href={external} /> : null}
      </div>
    </div>
  );
}

function QuietFallback({ href }: { href: string }) {
  return (
    <p className="checkout-fallback">
      <a href={href}>{copy.checkout.external}</a>
    </p>
  );
}

function ProminentFallback({ href }: { href: string }) {
  return (
    <div className="checkout-fallback-prominent" role="status">
      <p>{copy.checkout.fallback}</p>
      <a href={href}>{copy.checkout.external}</a>
    </div>
  );
}

function Chevron() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M10 3.5 5.5 8 10 12.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Lock() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="2.75" y="6.25" width="8.5" height="5.75" rx="1.25" stroke="currentColor" strokeWidth="1.15" />
      <path d="M4.5 6.25V4.4a2.5 2.5 0 0 1 5 0v1.85" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}
