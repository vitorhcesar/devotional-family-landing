/**
 * Configuração da oferta.
 * Troque a URL do checkout e os valores aqui. Os textos da página ficam em src/content/landing.ts.
 * Deixe um preço como null para ocultá-lo.
 */
export const CHECKOUT_URL = "https://loja.vitorhcesar.com.br/c/cmxobgcga000008jsbunj9ldy";

/** Domínio público da landing. Usado em canonical, og:url e dados estruturados (URLs absolutas). */
export const SITE_URL = "https://devocional-family.vitorhcesar.com.br";

export const PRICE_FROM: number | null = 67;
export const PRICE: number | null = 27;
export const BUMP_PRICE: number | null = 17;

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
