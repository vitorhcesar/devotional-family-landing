import { useEffect, useState } from "react";
import {
  readConsent,
  resolvePixelId,
  saveConsent,
  startMetaPixel,
  type ConsentChoice,
  type PixelWindow,
} from "../lib/meta-pixel";

const PIXEL_ID = resolvePixelId(import.meta.env.VITE_META_PIXEL_ID);

export function Consent({ onBannerChange }: { onBannerChange?: (visible: boolean) => void }) {
  const [choice, setChoice] = useState<ConsentChoice | "initial">("initial");
  const bannerVisible = choice === "initial" || choice === "pending";

  useEffect(() => {
    let storage: Storage | undefined;
    try {
      storage = window.localStorage;
    } catch {
      storage = undefined;
    }
    setChoice(readConsent(storage));
  }, []);

  useEffect(() => {
    onBannerChange?.(bannerVisible);
  }, [bannerVisible, onBannerChange]);

  useEffect(() => {
    if (choice !== "accepted") return;
    startMetaPixel(window as unknown as PixelWindow, PIXEL_ID);
  }, [choice]);

  function choose(next: Exclude<ConsentChoice, "pending">) {
    let storage: Storage | undefined;
    try {
      storage = window.localStorage;
    } catch {
      storage = undefined;
    }
    saveConsent(storage, next);
    setChoice(next);
  }

  if (choice !== "pending") return null;

  return (
    <div
      role="region"
      aria-label="Consentimento de cookies"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-2xl border border-ink/10 bg-white p-4 shadow-[0_16px_40px_-16px_rgba(16,24,32,0.45)] sm:inset-x-auto sm:right-5 sm:bottom-5"
    >
      <p className="text-sm leading-relaxed text-ink">
        Usamos o pixel da Meta para medir visitas e compras. Ele só carrega se você aceitar.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="min-h-11 flex-1 rounded-xl border border-ink/20 bg-white px-4 text-sm font-bold text-ink"
          onClick={() => choose("declined")}
        >
          Recusar
        </button>
        <button
          type="button"
          className="min-h-11 flex-1 rounded-xl bg-blue px-4 text-sm font-bold text-white"
          onClick={() => choose("accepted")}
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
