import { describe, expect, test } from "bun:test";
import {
  CONSENT_STORAGE_KEY,
  DEFAULT_META_PIXEL_ID,
  META_PIXEL_SCRIPT_URL,
  VIEW_CONTENT,
  readConsent,
  resolvePixelId,
  saveConsent,
  startMetaPixel,
  type PixelWindow,
} from "./meta-pixel";

function fakeWindow() {
  const scripts: { async: boolean; src: string }[] = [];
  const store = new Map<string, string>();
  const win = {
    document: {
      createElement: () => {
        const s = { async: false, src: "" };
        scripts.push(s);
        return s as unknown as HTMLScriptElement;
      },
      getElementsByTagName: () => [] as unknown as HTMLCollectionOf<Element>,
      head: { appendChild: () => null } as unknown as HTMLHeadElement,
    },
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    },
  } as unknown as PixelWindow;
  return { win, scripts, store };
}

describe("resolvePixelId", () => {
  test("usa o ID da variável quando é válido", () => {
    expect(resolvePixelId(" 123456789 ")).toBe("123456789");
  });
  test("cai no pixel exclusivo do Devocional Family quando falta ou é inválido", () => {
    expect(resolvePixelId(undefined)).toBe(DEFAULT_META_PIXEL_ID);
    expect(resolvePixelId("")).toBe(DEFAULT_META_PIXEL_ID);
    expect(resolvePixelId("abc")).toBe(DEFAULT_META_PIXEL_ID);
    expect(DEFAULT_META_PIXEL_ID).toBe("1778024929961093");
  });
});

describe("consentimento", () => {
  test("lê e grava a escolha", () => {
    const { win } = fakeWindow();
    expect(readConsent(win.localStorage)).toBe("pending");
    saveConsent(win.localStorage, "accepted");
    expect(win.localStorage?.getItem(CONSENT_STORAGE_KEY)).toBe("accepted");
    expect(readConsent(win.localStorage)).toBe("accepted");
    saveConsent(win.localStorage, "declined");
    expect(readConsent(win.localStorage)).toBe("declined");
  });
  test("sem armazenamento fica pendente", () => {
    expect(readConsent(undefined)).toBe("pending");
    expect(() => saveConsent(undefined, "accepted")).not.toThrow();
  });
});

describe("startMetaPixel", () => {
  test("carrega o fbevents.js assíncrono e envia PageView e ViewContent", () => {
    const { win, scripts } = fakeWindow();
    expect(startMetaPixel(win, DEFAULT_META_PIXEL_ID)).toBe(true);
    expect(scripts).toHaveLength(1);
    expect(scripts[0].async).toBe(true);
    expect(scripts[0].src).toBe(META_PIXEL_SCRIPT_URL);
    expect(win.fbq?.queue).toEqual([
      ["init", "1778024929961093"],
      ["track", "PageView"],
      [
        "track",
        "ViewContent",
        {
          content_ids: ["cmxobgcga000008jsbunj9ldy"],
          content_type: "product",
          content_name: "Devocional Family - 1 Pedro",
          value: 27,
          currency: "BRL",
        },
      ],
    ]);
    expect(VIEW_CONTENT.content_ids).toEqual(["cmxobgcga000008jsbunj9ldy"]);
  });

  test("não dispara de novo no StrictMode nem em novos renders", () => {
    const { win, scripts } = fakeWindow();
    startMetaPixel(win, DEFAULT_META_PIXEL_ID);
    expect(startMetaPixel(win, DEFAULT_META_PIXEL_ID)).toBe(false);
    expect(startMetaPixel(win, DEFAULT_META_PIXEL_ID)).toBe(false);
    expect(scripts).toHaveLength(1);
    expect(win.fbq?.queue).toHaveLength(3);
  });

  test("não envia InitiateCheckout nem Purchase", () => {
    const { win } = fakeWindow();
    startMetaPixel(win, DEFAULT_META_PIXEL_ID);
    const events = (win.fbq?.queue ?? []).map((args) => args[1]);
    expect(events).not.toContain("InitiateCheckout");
    expect(events).not.toContain("Purchase");
  });

  test("reaproveita um fbq que já exista sem injetar outro script", () => {
    const { win, scripts } = fakeWindow();
    const calls: unknown[][] = [];
    win.fbq = ((...args: unknown[]) => void calls.push(args)) as PixelWindow["fbq"];
    startMetaPixel(win, DEFAULT_META_PIXEL_ID);
    expect(scripts).toHaveLength(0);
    expect(calls.map((c) => c[1])).toEqual(["1778024929961093", "PageView", "ViewContent"]);
  });
});
