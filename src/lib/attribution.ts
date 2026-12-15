import { STORE_CHECKOUT_URL } from "../config";

const UTM_KEY = /^utm_[a-z0-9_]{1,40}$/i;
const CLICK_IDS = new Set(["fbclid", "gclid"]);
const MAX_VALUE = 300;

/** Leva utm_*, fbclid e gclid. O restante da query fica de fora. */
export function trackingParams(search: string): URLSearchParams {
  const params = new URLSearchParams();
  const incoming = new URLSearchParams(search);

  for (const [key, raw] of incoming) {
    if ((!UTM_KEY.test(key) && !CLICK_IDS.has(key)) || params.has(key)) continue;
    const value = raw.trim();
    if (!value || value.length > MAX_VALUE) continue;
    params.set(key, value);
  }

  return params;
}

function withTracking(targetUrl: string, search: string): string | null {
  let url: URL;
  try {
    url = new URL(targetUrl);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password) return null;

  for (const [key, value] of trackingParams(search)) {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}

/** Anexa utm_*, fbclid e gclid na URL do iframe. Devolve null se ela não for https. */
export function embedSrc(embedUrl: string, search: string): string | null {
  return withTracking(embedUrl, search);
}

/** Checkout normal da loja, com os mesmos utm_*, fbclid e gclid. */
export function externalCheckoutHref(search: string): string {
  return withTracking(STORE_CHECKOUT_URL, search) ?? STORE_CHECKOUT_URL;
}

export function isCheckoutPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === "/checkout";
}

/** Leva para /checkout só com utm_*, fbclid e gclid. */
export function checkoutHref(search: string): string {
  const query = trackingParams(search).toString();
  return query ? `/checkout?${query}` : "/checkout";
}

/** Com a flag desligada, /checkout volta para a oferta. */
export function checkoutView(pathname: string, enabled: boolean): "checkout" | "offer" | "landing" {
  if (!isCheckoutPath(pathname)) return "landing";
  return enabled ? "checkout" : "offer";
}
