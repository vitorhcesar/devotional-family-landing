import { describe, expect, test } from "bun:test";
import { collectAttribution, readCookie, withAttribution } from "./attribution";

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
