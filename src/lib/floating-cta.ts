/** Seções em que o CTA flutuante some para não cobrir compra, hero ou rodapé. */
export const FLOATING_CTA_HERO_ID = "topo";
export const FLOATING_CTA_HIDE_SECTION_IDS = ["imprimir", "comprar", "comecar"] as const;
export const FLOATING_CTA_FOOTER_SELECTOR = "footer";

export type FloatingCtaGate = {
  heroVisible: boolean;
  purchaseSectionVisible: boolean;
  footerVisible: boolean;
  consentBlocking: boolean;
  menuOpen: boolean;
};

/** O botão só aparece no meio da página, longe dos CTAs principais e de overlays. */
export function shouldShowFloatingCta(gate: FloatingCtaGate): boolean {
  return !(
    gate.heroVisible ||
    gate.purchaseSectionVisible ||
    gate.footerVisible ||
    gate.consentBlocking ||
    gate.menuOpen
  );
}

export function rectIntersectsViewport(
  rect: Pick<DOMRectReadOnly, "top" | "bottom" | "left" | "right">,
  viewport: { width: number; height: number },
  bottomExpandPx = 0,
): boolean {
  return (
    rect.bottom > 0 &&
    rect.top < viewport.height + bottomExpandPx &&
    rect.right > 0 &&
    rect.left < viewport.width
  );
}

export function anyPurchaseSectionVisible(visibility: Record<string, boolean>): boolean {
  return FLOATING_CTA_HIDE_SECTION_IDS.some((id) => visibility[id]);
}
