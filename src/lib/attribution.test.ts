import { describe, expect, test } from "bun:test";
import { CHECKOUT_URL } from "../config";
import { checkoutHref, trackingParams } from "./attribution";

const search = "?utm_source=meta&utm_medium=cpc&utm_campaign=x&utm_content=anuncio&utm_term=fe&fbclid=abc&gclid=g9&token=segredo";

describe("trackingParams", () => {
  test("mantém utm, fbclid e gclid e descarta o resto", () => {
    const params = trackingParams(search);
    expect(params.get("utm_source")).toBe("meta");
    expect(params.get("utm_medium")).toBe("cpc");
    expect(params.get("utm_campaign")).toBe("x");
    expect(params.get("utm_content")).toBe("anuncio");
    expect(params.get("utm_term")).toBe("fe");
    expect(params.get("fbclid")).toBe("abc");
    expect(params.get("gclid")).toBe("g9");
    expect(params.get("token")).toBeNull();
    expect(trackingParams("?utm_source=").toString()).toBe("");
  });
});

describe("checkoutHref", () => {
  test("monta o checkout dedicado com os parâmetros da landing", () => {
    expect(checkoutHref("?utm_source=meta&utm_campaign=x&fbclid=abc")).toBe(
      "https://loja.vitorhcesar.com.br/c/cmxobgcga000008jsbunj9ldy?utm_source=meta&utm_campaign=x&fbclid=abc",
    );
  });

  test("sem parâmetros o link fica limpo", () => {
    expect(checkoutHref("")).toBe(CHECKOUT_URL);
    expect(checkoutHref("?token=segredo")).toBe(CHECKOUT_URL);
  });
});
