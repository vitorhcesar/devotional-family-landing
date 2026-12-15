import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PRICE, PRICE_FROM, embedCheckout, formatBRL } from "../config";
import { copy } from "../content/landing";
import { attributionFromBrowser, withAttribution } from "../lib/attribution";
import { MIN_EMBED_HEIGHT, readResizeHeight } from "../lib/embed";
import { cn } from "../lib/cn";
import { CheckoutContext, useCheckout } from "./checkout-context";
import { IconClose } from "./Icons";

const MOBILE_QUERY = "(max-width: 767px)";

const trustTones = ["bg-sky text-blue-deep", "bg-butter text-ink", "bg-blue-deep text-white"] as const;

function useMobileCheckout() {
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return mobile;
}

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const mobile = useMobileCheckout();
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState(0);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIsOpen(false);
    const target = returnFocus.current;
    returnFocus.current = null;
    requestAnimationFrame(() => {
      if (target?.isConnected) target.focus({ preventScroll: true });
    });
  }, []);

  const open = useCallback(() => {
    if (!embedCheckout.enabled) return;
    const current = document.activeElement;
    if (current instanceof HTMLElement) returnFocus.current = current;
    setSession((value) => value + 1);
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen || mobile) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, mobile, close]);

  const value = useMemo(
    () => ({ isOpen, mobile, session, open, close }),
    [isOpen, mobile, session, open, close],
  );

  return (
    <CheckoutContext.Provider value={value}>
      {children}
      {embedCheckout.enabled && isOpen && mobile ? <CheckoutSheet onClose={close} /> : null}
    </CheckoutContext.Provider>
  );
}

export function CheckoutDock() {
  const checkout = useCheckout();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!checkout?.isOpen || checkout.mobile) return;
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    node.querySelector<HTMLElement>("#checkout-titulo")?.focus({ preventScroll: true });
  }, [checkout?.isOpen, checkout?.mobile, checkout?.session]);

  if (!embedCheckout.enabled || !checkout?.isOpen || checkout.mobile) return null;

  return (
    <div ref={ref} className="mx-auto mt-8 w-full max-w-5xl scroll-mt-[5.5rem]">
      <CheckoutCard sheet={false} onClose={checkout.close} />
    </div>
  );
}

function CheckoutSheet({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.querySelector<HTMLElement>("#checkout-titulo")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="checkout-sheet"
      aria-labelledby="checkout-titulo"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <CheckoutCard sheet onClose={onClose} />
    </dialog>
  );
}

function CheckoutCard({ sheet, onClose }: { sheet: boolean; onClose: () => void }) {
  return (
    <div
      id={sheet ? undefined : "checkout"}
      className={cn(
        "bg-white",
        sheet
          ? "flex min-h-full flex-col"
          : "overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(28,36,51,0.08)]",
      )}
    >
      <div className={cn("shrink-0 bg-white", sheet && "sticky top-0 z-10")}>
        <div className="flex h-2" aria-hidden="true">
          <span className="flex-1 bg-blue-deep" />
          <span className="flex-1 bg-sun" />
          <span className="flex-1 bg-ink" />
          <span className="flex-1 bg-blue" />
          <span className="flex-1 bg-butter" />
        </div>

        <div
          className={cn(
            "flex items-center justify-between gap-3 border-b border-ink/5 px-4 py-3 sm:px-8",
            sheet && "pt-[max(0.75rem,env(safe-area-inset-top))]",
          )}
        >
          <p className="text-sm font-extrabold text-blue-deep">{copy.checkout.kicker}</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 border-ink bg-ink px-4 text-sm font-extrabold text-white"
          >
            <IconClose className="size-4" />
            {copy.checkout.close}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col gap-5 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 sm:pb-8",
          !sheet && "lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start lg:gap-8",
        )}
      >
        <OrderSummary />
        <div className={cn(sheet && "flex min-h-[18rem] flex-1 flex-col")}>
          <EmbedHost sheet={sheet} />
        </div>
      </div>
    </div>
  );
}

function OrderSummary() {
  const current = PRICE != null ? formatBRL(PRICE) : null;
  const from = PRICE_FROM != null && PRICE != null && PRICE_FROM !== PRICE ? formatBRL(PRICE_FROM) : null;

  return (
    <div>
      <h2 id="checkout-titulo" tabIndex={-1} className="text-2xl font-extrabold tracking-tight text-ink">
        {copy.checkout.product}
      </h2>
      <p className="mt-1 text-sm font-semibold text-muted">{copy.checkout.detail}</p>
      {current ? (
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-semibold">
          {from ? (
            <>
              <span className="text-muted line-through decoration-2">De {from}</span>
              <span className="text-ink">por</span>
            </>
          ) : (
            <span className="text-ink">Por</span>
          )}
          <span className="rounded-full bg-sun px-3 py-1 text-xl font-extrabold text-ink">{current}</span>
        </p>
      ) : null}
      <ul className="mt-3 flex flex-wrap gap-2">
        {copy.checkout.trust.map((item, index) => (
          <li key={item} className={cn("max-w-full rounded-full px-3 py-1.5 text-sm font-bold", trustTones[index] ?? "bg-white text-ink")}>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm font-semibold leading-snug text-muted">{copy.checkout.optional}</p>
    </div>
  );
}

function EmbedHost({ sheet }: { sheet: boolean }) {
  if (!embedCheckout.url) return <EmbedPending sheet={sheet} />;
  return <StoreFrame url={embedCheckout.url} sheet={sheet} />;
}

function EmbedPending({ cover = false, sheet = false }: { cover?: boolean; sheet?: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col justify-between gap-6 overflow-hidden rounded-[1.4rem] bg-sky p-5 sm:p-8",
        cover ? "h-full min-h-full" : sheet ? "min-h-[18rem] flex-1" : "min-h-[36rem]",
      )}
    >
      <p className="rounded-2xl bg-white px-4 py-4 text-center text-base font-bold leading-snug text-ink shadow-[0_10px_30px_rgba(16,24,32,0.08)]">
        {copy.checkout.preparing}
      </p>
      <div aria-hidden="true" className="grid flex-1 gap-3">
        <span className="checkout-shimmer block h-14 rounded-2xl" />
        <span className="checkout-shimmer block h-14 w-[86%] rounded-2xl" />
        <span className="checkout-shimmer block h-32 rounded-2xl" />
        <span className="checkout-shimmer mt-2 block h-14 w-2/3 rounded-full" />
      </div>
    </div>
  );
}

function StoreFrame({ url, sheet }: { url: string; sheet: boolean }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const src = useMemo(() => withAttribution(url, attributionFromBrowser()), [url]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== embedCheckout.origin) return;
      const frame = iframeRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      const next = readResizeHeight(event.data);
      if (next == null) return;
      const clamped = Math.max(next, MIN_EMBED_HEIGHT);
      setHeight((current) => (current === clamped ? current : clamped));
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!src) return <EmbedPending />;

  return (
    <div className="relative overflow-hidden rounded-[1.4rem] bg-sky">
      <iframe
        ref={iframeRef}
        src={src}
        title={copy.checkout.frameTitle}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="payment"
        onLoad={() => setReady(true)}
        aria-hidden={ready ? undefined : true}
        tabIndex={ready ? undefined : -1}
        className="block w-full border-0 bg-white"
        style={{
          height: height != null ? `${height}px` : sheet ? "100%" : "36rem",
          minHeight: sheet ? "18rem" : `${MIN_EMBED_HEIGHT}px`,
        }}
      />
      {ready ? null : (
        <div className="absolute inset-0">
          <EmbedPending cover sheet={sheet} />
        </div>
      )}
    </div>
  );
}
