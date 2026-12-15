import { describe, expect, test } from "bun:test";
import { STORE_CHECKOUT_URL } from "../config";
import { checkoutHref, checkoutView, embedSrc, externalCheckoutHref, isCheckoutPath, trackingParams } from "./attribution";

const embed = "https://loja.vitorhcesar.com.br/embed/checkout/cmxobgcga000008jsbunj9ldy";
const search = "?utm_source=instagram&utm_medium=cpc&fbclid=fb123&gclid=g456&token=segredo&utm_campaign=";

describe("trackingParams", () => {
  test("mantém utm, fbclid e gclid e descarta o resto", () => {
    const params = trackingParams(search);
    expect(params.get("utm_source")).toBe("instagram");
    expect(params.get("utm_medium")).toBe("cpc");
    expect(params.get("fbclid")).toBe("fb123");
    expect(params.get("gclid")).toBe("g456");
    expect(params.get("token")).toBeNull();
    expect(params.has("utm_campaign")).toBe(false);
    expect(trackingParams("?utm_source=").toString()).toBe("");
  });
});

describe("checkoutHref", () => {
  test("leva para /checkout com a mesma busca", () => {
    expect(checkoutHref(search)).toBe("/checkout?utm_source=instagram&utm_medium=cpc&fbclid=fb123&gclid=g456");
    expect(checkoutHref("")).toBe("/checkout");
  });

  test("reconhece o path com ou sem barra final", () => {
    expect(isCheckoutPath("/checkout")).toBe(true);
    expect(isCheckoutPath("/checkout/")).toBe(true);
    expect(isCheckoutPath("/checkout/extra")).toBe(false);
    expect(isCheckoutPath("/")).toBe(false);
  });
});

describe("checkoutView", () => {
  test("desligado redireciona /checkout para a oferta", () => {
    expect(checkoutView("/checkout", false)).toBe("offer");
    expect(checkoutView("/checkout/", false)).toBe("offer");
    expect(checkoutView("/checkout", true)).toBe("checkout");
    expect(checkoutView("/", true)).toBe("landing");
    expect(checkoutView("/", false)).toBe("landing");
  });
});

describe("embedSrc", () => {
  test("repassa utm, fbclid e gclid e preserva a query da loja", () => {
    const src = embedSrc(`${embed}?tema=minimal`, search);
    expect(src).not.toBeNull();
    const url = new URL(src ?? "");
    expect(url.searchParams.get("tema")).toBe("minimal");
    expect(url.searchParams.get("utm_source")).toBe("instagram");
    expect(url.searchParams.get("fbclid")).toBe("fb123");
    expect(url.searchParams.get("gclid")).toBe("g456");
    expect(url.searchParams.get("token")).toBeNull();
  });

  test("recusa URL que não seja https", () => {
    expect(embedSrc("http://loja.vitorhcesar.com.br/embed", search)).toBeNull();
    expect(embedSrc("notaurl", search)).toBeNull();
  });
});

describe("externalCheckoutHref", () => {
  test("aponta para o checkout normal com produto e a mesma busca", () => {
    const href = externalCheckoutHref(search);
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://loja.vitorhcesar.com.br/checkout");
    expect(url.searchParams.get("produto")).toBe("cmxobgcga000008jsbunj9ldy");
    expect(url.searchParams.get("utm_source")).toBe("instagram");
    expect(url.searchParams.get("fbclid")).toBe("fb123");
    expect(url.searchParams.get("gclid")).toBe("g456");
    expect(url.searchParams.get("token")).toBeNull();
    expect(href.startsWith(STORE_CHECKOUT_URL)).toBe(true);
  });
});
