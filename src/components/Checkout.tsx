import { useEffect, useMemo, useRef, useState } from "react";
import { embedCheckout } from "../config";
import { copy } from "../content/landing";
import { attributionForCheckout, withAttribution } from "../lib/attribution";
import { readResizeHeight } from "../lib/embed";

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

  return (
    <div className="checkout-screen">
      {embedCheckout.url ? <StoreFrame url={embedCheckout.url} /> : <CheckoutPending />}
    </div>
  );
}

function CheckoutPending() {
  const back = `/${window.location.search}`;

  return (
    <div role="status" aria-live="polite" className="flex h-full min-h-full flex-col bg-white">
      <div className="flex items-center justify-between gap-3 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <a
          href={back}
          className="inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-white px-4 text-sm font-extrabold text-ink"
        >
          {copy.checkout.back}
        </a>
        <p className="text-sm font-extrabold sm:text-base">
          <span className="text-blue">Devocional </span>
          <span className="text-ink">Family</span>
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-6 bg-sky px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:px-8 sm:pt-4">
        <p className="rounded-2xl bg-white px-4 py-4 text-center text-base font-bold leading-snug text-ink shadow-[0_10px_30px_rgba(16,24,32,0.08)]">
          {copy.checkout.preparing}
        </p>
        <div aria-hidden="true" className="grid flex-1 content-start gap-3">
          <span className="checkout-shimmer block h-14 rounded-2xl" />
          <span className="checkout-shimmer block h-14 w-[86%] rounded-2xl" />
          <span className="checkout-shimmer block h-32 rounded-2xl" />
          <span className="checkout-shimmer mt-2 block h-14 w-2/3 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function StoreFrame({ url }: { url: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const trustedResize = useRef(false);
  const [ready, setReady] = useState(false);
  const src = useMemo(() => withAttribution(url, attributionForCheckout()), [url]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== embedCheckout.origin) return;
      const frame = iframeRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      if (readResizeHeight(event.data) == null) return;
      trustedResize.current = true;
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!src) return <CheckoutPending />;

  return (
    <>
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
      />
      {ready ? null : (
        <div className="absolute inset-0">
          <CheckoutPending />
        </div>
      )}
    </>
  );
}
