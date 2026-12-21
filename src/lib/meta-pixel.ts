/**
 * Pixel da Meta na landing do Devocional Family.
 * Mesmo padrão das landings Aprenda Python e Aprenda JavaScript: o pixel só carrega
 * depois que o visitante aceita os cookies, e PageView e ViewContent saem uma vez por página.
 * InitiateCheckout e Purchase ficam só no checkout dedicado da loja.
 */

import { PRICE } from "../config";

export const DEFAULT_META_PIXEL_ID = "1778024929961093";
export const META_PIXEL_SCRIPT_URL = "https://connect.facebook.net/en_US/fbevents.js";
export const CONSENT_STORAGE_KEY = "devocional-family-cookies";

export const PRODUCT_ID = "cmxobgcga000008jsbunj9ldy";

export const VIEW_CONTENT = {
  content_ids: [PRODUCT_ID],
  content_type: "product",
  content_name: "Devocional Family - 1 Pedro",
  value: PRICE ?? 0,
  currency: "BRL",
} as const;

export type ConsentChoice = "accepted" | "declined" | "pending";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
  push?: unknown;
};

export interface PixelWindow {
  fbq?: Fbq;
  _fbq?: Fbq;
  __devocionalFamilyMetaPage?: boolean;
  localStorage?: Pick<Storage, "getItem" | "setItem">;
  document: Pick<Document, "createElement" | "getElementsByTagName" | "head">;
}

/** Usa VITE_META_PIXEL_ID quando for um ID válido; senão, o pixel exclusivo do Devocional Family. */
export function resolvePixelId(raw: unknown): string {
  const id = typeof raw === "string" ? raw.trim() : "";
  return /^\d{5,20}$/.test(id) ? id : DEFAULT_META_PIXEL_ID;
}

export function readConsent(storage: Pick<Storage, "getItem"> | undefined): ConsentChoice {
  try {
    const stored = storage?.getItem(CONSENT_STORAGE_KEY);
    if (stored === "accepted" || stored === "aceito") return "accepted";
    if (stored === "declined" || stored === "recusado") return "declined";
  } catch {
    return "pending";
  }
  return "pending";
}

export function saveConsent(storage: Pick<Storage, "setItem"> | undefined, choice: Exclude<ConsentChoice, "pending">) {
  try {
    storage?.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // sem armazenamento a escolha vale só nesta página
  }
}

/** Mesmo stub do snippet oficial: os comandos ficam na fila até o fbevents.js chegar. */
function ensureFbq(win: PixelWindow): Fbq {
  if (win.fbq) return win.fbq;

  const fbq: Fbq = (...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue?.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  win.fbq = fbq;
  win._fbq = fbq;

  const script = win.document.createElement("script");
  script.async = true;
  script.src = META_PIXEL_SCRIPT_URL;
  const first = win.document.getElementsByTagName("script")[0];
  if (first?.parentNode) first.parentNode.insertBefore(script, first);
  else win.document.head.appendChild(script);

  return fbq;
}

/**
 * Carrega o pixel e envia PageView e ViewContent, uma única vez por abertura de página.
 * A marca fica no window, então sobrevive ao remount do StrictMode e a novos renders.
 * Retorna true só quando os eventos foram enviados nesta chamada.
 */
export function startMetaPixel(win: PixelWindow, pixelId: string): boolean {
  if (win.__devocionalFamilyMetaPage) return false;
  win.__devocionalFamilyMetaPage = true;

  const fbq = ensureFbq(win);
  fbq("init", pixelId);
  fbq("track", "PageView");
  fbq("track", "ViewContent", VIEW_CONTENT);
  return true;
}
