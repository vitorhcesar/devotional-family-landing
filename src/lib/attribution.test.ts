import { describe, expect, test } from "bun:test";
import {
  attributionForCheckoutPage,
  checkoutHref,
  collectAttribution,
  withUtmOnly,
  isCheckoutPath,
  landingUrlFromReferrer,
  parseVisit,
  readCookie,
  serializeVisit,
  withAttribution,
} from "./attribution";

const embed = "https://loja.vitorhcesar.com.br/embed/checkout/devocional-family?produto=devocional-family";

const visit = {
  search: "?utm_source=instagram&utm_medium=cpc&utm_campaign=familia&fbclid=fb123&gclid=g456&token=segredo&utm_source=segundo",
  referrer: "https://instagram.com/p/abc#frag",
  landingUrl: "https://devocional-family.vitorhcesar.com.br/?utm_source=instagram#oferta",
  cookie: "tema=claro; _fbp=fb.1.999; _fbp_extra=nao; _fbc=fb.1.clid",
};

describe("readCookie", () => {
  test("lê o cookie exato e ignora prefixo parecido", () => {
    expect(readCookie(visit.cookie, "_fbp")).toBe("fb.1.999");
    expect(readCookie(visit.cookie, "_fbc")).toBe("fb.1.clid");
    expect(readCookie(visit.cookie, "_fbp_extra")).toBe("nao");
    expect(readCookie(visit.cookie, "ausente")).toBeNull();
    expect(readCookie("vazio=; _fbp=", "_fbp")).toBeNull();
  });

  test("decodifica o valor", () => {
    expect(readCookie("_fbp=fb.1.2%3A3", "_fbp")).toBe("fb.1.2:3");
  });
});

describe("collectAttribution", () => {
  test("junta utm, cliques, cookies, referrer e a landing", () => {
    const params = collectAttribution(visit);
    expect(params.get("utm_source")).toBe("instagram");
    expect(params.get("utm_medium")).toBe("cpc");
    expect(params.get("utm_campaign")).toBe("familia");
    expect(params.get("fbclid")).toBe("fb123");
    expect(params.get("gclid")).toBe("g456");
    expect(params.get("token")).toBeNull();
    expect(params.get("_fbp")).toBe("fb.1.999");
    expect(params.get("_fbc")).toBe("fb.1.clid");
    expect(params.get("referrer")).toBe("https://instagram.com/p/abc");
    expect(params.get("landing_url")).toBe("https://devocional-family.vitorhcesar.com.br/?utm_source=instagram");
  });

  test("não cria parâmetros vazios", () => {
    const params = collectAttribution({ search: "?utm_source=", referrer: "", landingUrl: "", cookie: "" });
    expect([...params.keys()]).toEqual([]);
  });
});

describe("checkoutHref", () => {
  test("mantém utm, fbclid e gclid e descarta o resto", () => {
    expect(checkoutHref("?utm_source=instagram&utm_medium=cpc&fbclid=fb123&gclid=g456&token=segredo")).toBe(
      "/checkout?utm_source=instagram&utm_medium=cpc&fbclid=fb123&gclid=g456",
    );
    expect(checkoutHref("")).toBe("/checkout");
    expect(checkoutHref("?utm_source=")).toBe("/checkout");
  });

  test("reconhece o path com ou sem barra final", () => {
    expect(isCheckoutPath("/checkout")).toBe(true);
    expect(isCheckoutPath("/checkout/")).toBe(true);
    expect(isCheckoutPath("/")).toBe(false);
    expect(isCheckoutPath("/comprar")).toBe(false);
  });
});

describe("visita salva", () => {
  test("recupera referrer e landing e ignora JSON inválido", () => {
    const raw = serializeVisit({
      referrer: "https://instagram.com/p/abc#x",
      landingUrl: "https://devocional-family.vitorhcesar.com.br/?utm_source=instagram#oferta",
    });
    expect(parseVisit(raw)).toEqual({
      referrer: "https://instagram.com/p/abc",
      landingUrl: "https://devocional-family.vitorhcesar.com.br/?utm_source=instagram",
    });
    expect(parseVisit("não")).toBeNull();
    expect(parseVisit(null)).toBeNull();
  });

  test("no checkout a busca da URL vence e a visita salva guarda a origem", () => {
    const browser = {
      search: "?utm_source=instagram&fbclid=fb123",
      referrer: "https://devocional-family.vitorhcesar.com.br/?utm_source=instagram",
      landingUrl: "http://127.0.0.1:5173/checkout?utm_source=instagram&fbclid=fb123",
      cookie: "_fbp=fb.1.999",
    };
    const saved = {
      referrer: "https://l.instagram.com/",
      landingUrl: "https://devocional-family.vitorhcesar.com.br/?utm_source=instagram",
    };
    const withSaved = attributionForCheckoutPage(browser, saved);
    expect(withSaved.search).toBe(browser.search);
    expect(withSaved.referrer).toBe("https://l.instagram.com/");
    expect(withSaved.landingUrl).toBe(saved.landingUrl);
    expect(withSaved.cookie).toBe(browser.cookie);

    const direct = attributionForCheckoutPage(
      {
        ...browser,
        referrer: "https://devocional-family.vitorhcesar.com.br/?utm_source=instagram",
        landingUrl: "https://devocional-family.vitorhcesar.com.br/checkout?utm_source=instagram&fbclid=fb123",
      },
      null,
    );
    expect(direct.landingUrl).toBe("https://devocional-family.vitorhcesar.com.br/?utm_source=instagram");
    expect(landingUrlFromReferrer("https://loja.vitorhcesar.com.br/x", browser.landingUrl)).toBe(browser.landingUrl);
  });
});

describe("withAttribution", () => {
  test("preserva a query do embed e acrescenta a visita", () => {
    const src = withAttribution(embed, visit);
    expect(src).not.toBeNull();
    const url = new URL(src ?? "");
    expect(url.searchParams.get("produto")).toBe("devocional-family");
    expect(url.searchParams.get("utm_source")).toBe("instagram");
    expect(url.searchParams.get("_fbp")).toBe("fb.1.999");
    expect(url.searchParams.get("landing_url")).toContain("devocional-family.vitorhcesar.com.br");
  });

  test("recusa URL que não seja https", () => {
    expect(withAttribution("http://loja.vitorhcesar.com.br/embed", visit)).toBeNull();
    expect(withAttribution("notaurl", visit)).toBeNull();
  });
});

describe("withUtmOnly", () => {
  test("repassa só utm e descarta clique, cookie e token", () => {
    const src = withUtmOnly(
      embed,
      "?utm_source=instagram&utm_medium=cpc&fbclid=fb123&gclid=g456&token=segredo&utm_campaign=",
    );
    expect(src).not.toBeNull();
    const url = new URL(src ?? "");
    expect(url.searchParams.get("produto")).toBe("devocional-family");
    expect(url.searchParams.get("utm_source")).toBe("instagram");
    expect(url.searchParams.get("utm_medium")).toBe("cpc");
    expect(url.searchParams.get("fbclid")).toBeNull();
    expect(url.searchParams.get("gclid")).toBeNull();
    expect(url.searchParams.get("token")).toBeNull();
    expect(url.searchParams.get("_fbp")).toBeNull();
    expect(url.searchParams.has("utm_campaign")).toBe(false);
  });

  test("recusa URL que não seja https", () => {
    expect(withUtmOnly("http://loja.vitorhcesar.com.br/embed", "?utm_source=instagram")).toBeNull();
  });
});
