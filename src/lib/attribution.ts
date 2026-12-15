import { CHECKOUT_URL } from "../config";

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

/** Link do checkout dedicado, com os parâmetros da landing. Sem eles, a URL fica limpa. */
export function checkoutHref(search: string): string {
  const url = new URL(CHECKOUT_URL);
  for (const [key, value] of trackingParams(search)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}
