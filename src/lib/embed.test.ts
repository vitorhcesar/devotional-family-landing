import { describe, expect, test } from "bun:test";
import {
  MAX_EMBED_HEIGHT,
  readResizeHeight,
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
