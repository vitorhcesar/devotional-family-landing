import { describe, expect, test } from "bun:test";
import {
  anyPurchaseSectionVisible,
  rectIntersectsViewport,
  shouldShowFloatingCta,
  type FloatingCtaGate,
} from "./floating-cta";

const idle: FloatingCtaGate = {
  heroVisible: false,
  purchaseSectionVisible: false,
  footerVisible: false,
  consentBlocking: false,
  menuOpen: false,
};

describe("shouldShowFloatingCta", () => {
  test("aparece só no meio da página, sem overlay e fora dos CTAs", () => {
    expect(shouldShowFloatingCta(idle)).toBe(true);
  });

  test("fica oculto no hero", () => {
    expect(shouldShowFloatingCta({ ...idle, heroVisible: true })).toBe(false);
  });

  test("fica oculto nas seções com botão de compra ou no rodapé", () => {
    expect(shouldShowFloatingCta({ ...idle, purchaseSectionVisible: true })).toBe(false);
    expect(shouldShowFloatingCta({ ...idle, footerVisible: true })).toBe(false);
  });

  test("não compete com o banner de cookies nem com o menu mobile", () => {
    expect(shouldShowFloatingCta({ ...idle, consentBlocking: true })).toBe(false);
    expect(shouldShowFloatingCta({ ...idle, menuOpen: true })).toBe(false);
  });
});

describe("anyPurchaseSectionVisible", () => {
  test("considera imprimir, oferta e CTA final", () => {
    expect(anyPurchaseSectionVisible({})).toBe(false);
    expect(anyPurchaseSectionVisible({ imprimir: true })).toBe(true);
    expect(anyPurchaseSectionVisible({ comprar: true })).toBe(true);
    expect(anyPurchaseSectionVisible({ comecar: true })).toBe(true);
    expect(anyPurchaseSectionVisible({ faq: true })).toBe(false);
  });
});

describe("rectIntersectsViewport", () => {
  const viewport = { width: 390, height: 844 };

  test("detecta elemento visível e ignora o que já saiu da tela", () => {
    expect(rectIntersectsViewport({ top: 100, bottom: 240, left: 0, right: 390 }, viewport)).toBe(true);
    expect(rectIntersectsViewport({ top: -200, bottom: -10, left: 0, right: 390 }, viewport)).toBe(false);
    expect(rectIntersectsViewport({ top: 900, bottom: 980, left: 0, right: 390 }, viewport)).toBe(false);
  });

  test("antecipa a entrada pela margem inferior para o CTA sumir antes de cobrir a oferta", () => {
    const approaching = { top: 860, bottom: 980, left: 0, right: 390 };
    expect(rectIntersectsViewport(approaching, viewport)).toBe(false);
    expect(rectIntersectsViewport(approaching, viewport, 72)).toBe(true);
  });
});
