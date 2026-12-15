import { describe, expect, test } from "bun:test";
import {
  MAX_EMBED_HEIGHT,
  RESIZE_WAIT_MS,
  readPurchaseOrderId,
  readResizeHeight,
  showProminentFallback,
  resolveEmbedEnabled,
  resolveEmbedUrl,
  sanitizeEmbedUrl,
} from "./embed";

describe("resolveEmbedEnabled", () => {
  test("padrão desligado quando a flag não vem", () => {
    expect(resolveEmbedEnabled(undefined, false)).toBe(false);
    expect(resolveEmbedEnabled("", false)).toBe(false);
  });

  test("true liga e false desliga, mesmo contra o padrão", () => {
    expect(resolveEmbedEnabled("true", false)).toBe(true);
    expect(resolveEmbedEnabled("false", true)).toBe(false);
  });
});

describe("sanitizeEmbedUrl", () => {
  test("aceita https e recusa o resto", () => {
    expect(sanitizeEmbedUrl("")).toBe("");
    expect(sanitizeEmbedUrl("http://loja.vitorhcesar.com.br/embed")).toBe("");
    expect(sanitizeEmbedUrl("javascript:alert(1)")).toBe("");
    expect(sanitizeEmbedUrl("https://user:segredo@loja.vitorhcesar.com.br/embed")).toBe("");
    expect(sanitizeEmbedUrl("https://loja.vitorhcesar.com.br/embed/checkout/devocional-family")).toBe(
      "https://loja.vitorhcesar.com.br/embed/checkout/devocional-family",
    );
  });

  test("a variável de ambiente preenchida substitui a URL do config", () => {
    expect(resolveEmbedUrl(undefined, "")).toBe("");
    expect(resolveEmbedUrl("  ", "https://loja.vitorhcesar.com.br/embed/checkout/devocional-family")).toBe(
      "https://loja.vitorhcesar.com.br/embed/checkout/devocional-family",
    );
    expect(resolveEmbedUrl("https://loja.vitorhcesar.com.br/outro", "https://loja.vitorhcesar.com.br/embed")).toBe(
      "https://loja.vitorhcesar.com.br/outro",
    );
  });
});

describe("readResizeHeight", () => {
  test("lê a altura de objeto ou JSON", () => {
    expect(readResizeHeight({ type: "vhstore:resize", height: 840 })).toBe(840);
    expect(readResizeHeight('{"type":"vhstore:resize","height":"910"}')).toBe(910);
  });

  test("ignora mensagens que não são resize", () => {
    expect(readResizeHeight({ type: "outro", height: 400 })).toBeNull();
    expect(readResizeHeight({ type: "vhstore:resize", height: 0 })).toBeNull();
    expect(readResizeHeight({ type: "vhstore:resize" })).toBeNull();
    expect(readResizeHeight("nao-json")).toBeNull();
    expect(readResizeHeight(null)).toBeNull();
  });

  test("limita a altura máxima", () => {
    expect(readResizeHeight({ type: "vhstore:resize", height: 99999 })).toBe(MAX_EMBED_HEIGHT);
  });
});

describe("showProminentFallback", () => {
  const url = "https://loja.vitorhcesar.com.br/embed/checkout/produto";

  test("URL inválida mostra o link na hora e não espera o esqueleto", () => {
    expect(showProminentFallback({ embedUrl: "", heardResize: false, elapsedMs: 0 })).toBe(true);
  });

  test("sem altura da loja, o link se destaca depois do tempo", () => {
    expect(showProminentFallback({ embedUrl: url, heardResize: false, elapsedMs: RESIZE_WAIT_MS - 1 })).toBe(false);
    expect(showProminentFallback({ embedUrl: url, heardResize: false, elapsedMs: RESIZE_WAIT_MS })).toBe(true);
    expect(showProminentFallback({ embedUrl: url, heardResize: true, elapsedMs: RESIZE_WAIT_MS })).toBe(false);
  });
});

describe("readPurchaseOrderId", () => {
  test("lê o id da compra e ignora o resto", () => {
    expect(readPurchaseOrderId({ type: "vhstore:purchase", orderId: "order-1" })).toBe("order-1");
    expect(readPurchaseOrderId('{"type":"vhstore:purchase","orderId":"order-2"}')).toBe("order-2");
    expect(readPurchaseOrderId({ type: "vhstore:resize", height: 640 })).toBeNull();
    expect(readPurchaseOrderId({ type: "vhstore:purchase", orderId: "" })).toBeNull();
    expect(readPurchaseOrderId({ type: "vhstore:purchase", orderId: "order-1", email: "a@b.co" })).toBe("order-1");
  });
});
