import { describe, expect, test } from "bun:test";
import { EMBED_CHECKOUT_ENABLED, embedCheckout } from "./config";
import { resolveEmbedEnabled } from "./lib/embed";

describe("embedCheckout.enabled", () => {
  test("o padrão fica ligado e a env false desliga", () => {
    expect(EMBED_CHECKOUT_ENABLED).toBe(true);
    expect(resolveEmbedEnabled(undefined, EMBED_CHECKOUT_ENABLED)).toBe(true);
    expect(resolveEmbedEnabled("", EMBED_CHECKOUT_ENABLED)).toBe(true);
    expect(resolveEmbedEnabled("false", EMBED_CHECKOUT_ENABLED)).toBe(false);
    expect(resolveEmbedEnabled("true", false)).toBe(true);
    expect(embedCheckout.enabled).toBe(resolveEmbedEnabled(import.meta.env.VITE_EMBED_CHECKOUT, EMBED_CHECKOUT_ENABLED));
  });
});
