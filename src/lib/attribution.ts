const SHORT_VALUE = 400;
const LONG_VALUE = 1500;
const MAX_KEY = 40;

const CLICK_IDS = new Set(["fbclid", "gclid"]);

export type AttributionSnapshot = {
  search: string;
  referrer: string;
  landingUrl: string;
  cookie: string;
};

function clip(value: string, max: number): string {
  return value.length <= max ? value : value.slice(0, max);
}

function clean(value: string): string {
  return value.trim();
}

/** Lê um cookie não HttpOnly do cabeçalho `document.cookie`. */
export function readCookie(cookieHeader: string, name: string): string | null {
  if (!cookieHeader || !name) return null;
  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    if (trimmed.slice(0, eq) !== name) continue;
    const raw = trimmed.slice(eq + 1);
    if (!raw) return null;
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }
  return null;
}

function withoutHash(value: string): string {
  const trimmed = clean(value);
  if (!trimmed) return "";
  try {
    const url = new URL(trimmed);
    url.hash = "";
    return url.toString();
  } catch {
    return trimmed.split("#")[0] ?? "";
  }
}

/**
 * Monta os parâmetros de atribuição da visita.
 * Encaminha utm_*, fbclid, gclid, os cookies _fbp e _fbc, o referrer e a URL da landing.
 */
export function collectAttribution(snapshot: AttributionSnapshot): URLSearchParams {
  const params = new URLSearchParams();
  const incoming = new URLSearchParams(snapshot.search);

  for (const [key, raw] of incoming) {
    if (!key || key.length > MAX_KEY) continue;
    const isUtm = key.startsWith("utm_") && key.length > 4;
    if (!isUtm && !CLICK_IDS.has(key)) continue;
    const value = clean(raw);
    if (!value || params.has(key)) continue;
    params.set(key, clip(value, SHORT_VALUE));
  }

  const fbp = readCookie(snapshot.cookie, "_fbp");
  const fbc = readCookie(snapshot.cookie, "_fbc");
  if (fbp) params.set("_fbp", clip(fbp, SHORT_VALUE));
  if (fbc) params.set("_fbc", clip(fbc, SHORT_VALUE));

  const referrer = withoutHash(snapshot.referrer);
  const landing = withoutHash(snapshot.landingUrl);
  if (referrer) params.set("referrer", clip(referrer, LONG_VALUE));
  if (landing) params.set("landing_url", clip(landing, LONG_VALUE));

  return params;
}

const UTM_KEY = /^utm_[a-z0-9_]{1,40}$/i;
const MAX_UTM = 300;

/**
 * Anexa só `utm_*` na URL do iframe.
 * fbclid, gclid, cookies e o restante da query ficam de fora.
 * Devolve null se a URL do embed não for https.
 */
export function withUtmOnly(embedUrl: string, search: string): string | null {
  let url: URL;
  try {
    url = new URL(embedUrl);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password) return null;

  const incoming = new URLSearchParams(search);
  for (const [key, raw] of incoming) {
    if (!UTM_KEY.test(key) || url.searchParams.has(key)) continue;
    const value = clean(raw);
    if (!value || value.length > MAX_UTM) continue;
    url.searchParams.set(key, value);
  }
  return url.toString();
}

/** Anexa a atribuição na URL do iframe. Devolve null se a URL do embed não for https. */
export function withAttribution(embedUrl: string, snapshot: AttributionSnapshot): string | null {
  let url: URL;
  try {
    url = new URL(embedUrl);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password) return null;

  for (const [key, value] of collectAttribution(snapshot)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}

const VISIT_KEY = "devocional-family-visit";

export type SavedVisit = {
  referrer: string;
  landingUrl: string;
};

export function isCheckoutPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === "/checkout";
}

/** Leva para /checkout só com utm_*, fbclid e gclid. */
export function checkoutHref(search: string): string {
  const params = collectAttribution({
    search,
    referrer: "",
    landingUrl: "",
    cookie: "",
  });
  const query = params.toString();
  return query ? `/checkout?${query}` : "/checkout";
}

export function serializeVisit(snapshot: Pick<AttributionSnapshot, "referrer" | "landingUrl">): string {
  const visit: SavedVisit = {
    referrer: withoutHash(snapshot.referrer),
    landingUrl: withoutHash(snapshot.landingUrl),
  };
  return JSON.stringify(visit);
}

export function parseVisit(raw: string | null): SavedVisit | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<SavedVisit>;
    if (!data || typeof data.landingUrl !== "string" || !data.landingUrl) return null;
    return {
      referrer: typeof data.referrer === "string" ? data.referrer : "",
      landingUrl: data.landingUrl,
    };
  } catch {
    return null;
  }
}

/** Se o referrer for a própria landing, ele vira a landing_url. */
export function landingUrlFromReferrer(referrer: string, fallback: string): string {
  if (!referrer) return fallback;
  try {
    const ref = new URL(referrer);
    const here = new URL(fallback);
    if (ref.origin !== here.origin || isCheckoutPath(ref.pathname)) return fallback;
    ref.hash = "";
    return ref.toString();
  } catch {
    return fallback;
  }
}

/** A busca fica a da página /checkout. Referrer e landing vêm da visita salva, se houver. */
export function attributionForCheckoutPage(browser: AttributionSnapshot, saved: SavedVisit | null): AttributionSnapshot {
  if (saved?.landingUrl) {
    return {
      search: browser.search,
      cookie: browser.cookie,
      referrer: saved.referrer,
      landingUrl: saved.landingUrl,
    };
  }
  return {
    ...browser,
    landingUrl: landingUrlFromReferrer(browser.referrer, browser.landingUrl),
  };
}

/** Guarda referrer e URL da landing antes de ir para /checkout. */
export function rememberVisit(snapshot: AttributionSnapshot): void {
  try {
    sessionStorage.setItem(VISIT_KEY, serializeVisit(snapshot));
  } catch {
    // Navegação privada pode bloquear a sessão. A query da página ainda segue.
  }
}

function readSavedVisit(): SavedVisit | null {
  try {
    return parseVisit(sessionStorage.getItem(VISIT_KEY));
  } catch {
    return null;
  }
}

/** Lê a visita atual no navegador. O hash da landing fica de fora. */
export function attributionFromBrowser(): AttributionSnapshot {
  const landing = new URL(window.location.href);
  landing.hash = "";
  return {
    search: window.location.search,
    referrer: document.referrer,
    landingUrl: landing.toString(),
    cookie: document.cookie,
  };
}

/** Atribuição usada pelo iframe em /checkout. */
export function attributionForCheckout(): AttributionSnapshot {
  return attributionForCheckoutPage(attributionFromBrowser(), readSavedVisit());
}
