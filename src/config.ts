import { STORE_ORIGIN, resolveEmbedEnabled, resolveEmbedUrl } from "./lib/embed";

/**
 * Configuração da oferta.
 * Troque a URL do checkout e os valores aqui. Os textos da página ficam em src/content/landing.ts.
 * Deixe um preço como null para ocultá-lo.
 */
export const CHECKOUT_URL = "#comprar";

/**
 * URL do iframe da VH Store. Deixe vazia até a rota existir.
 * Exemplo: https://loja.vitorhcesar.com.br/embed/checkout/devocional-family
 * VITE_EMBED_CHECKOUT_URL substitui este valor quando estiver preenchida.
 */
const EMBED_CHECKOUT_URL = "";

/** Padrão desligado. Nos previews, VITE_EMBED_CHECKOUT=true liga a área. */
const EMBED_CHECKOUT_ENABLED = false;

export const embedCheckout = {
  enabled: resolveEmbedEnabled(import.meta.env.VITE_EMBED_CHECKOUT, EMBED_CHECKOUT_ENABLED),
  url: resolveEmbedUrl(import.meta.env.VITE_EMBED_CHECKOUT_URL, EMBED_CHECKOUT_URL),
  origin: STORE_ORIGIN,
} as const;

export const PRICE_FROM: number | null = 67;
export const PRICE: number | null = 27;
export const BUMP_PRICE: number | null = 17;

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
