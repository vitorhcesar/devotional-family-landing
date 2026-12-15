/** Origem da VH Store. Só mensagens desta origem podem redimensionar o iframe. */
export const STORE_ORIGIN = "https://loja.vitorhcesar.com.br";

export const RESIZE_TYPE = "vhstore:resize";
export const PURCHASE_TYPE = "vhstore:purchase";

/** Teto para uma mensagem de altura fora do comum. */
export const MAX_EMBED_HEIGHT = 4000;

/**
 * Flag do checkout embutido.
 * `true` liga, `false` desliga, e qualquer outro valor usa o padrão do config.
 */
export function resolveEmbedEnabled(flag: string | undefined, fallback: boolean): boolean {
  if (flag === "true") return true;
  if (flag === "false") return false;
  return fallback;
}

/** Mantém só URLs https, sem usuário ou senha na origem. */
export function sanitizeEmbedUrl(value: string | undefined | null): string {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return "";
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return "";
    if (url.username || url.password) return "";
    return url.toString();
  } catch {
    return "";
  }
}

/** A variável de ambiente, quando preenchida, substitui a URL do config. */
export function resolveEmbedUrl(fromEnv: string | undefined, configured: string): string {
  const candidate = fromEnv != null && fromEnv.trim() !== "" ? fromEnv : configured;
  return sanitizeEmbedUrl(candidate);
}

function unwrapMessage(data: unknown): unknown {
  if (typeof data !== "string") return data;
  const trimmed = data.trim();
  if (!trimmed.startsWith("{")) return null;
  try {
    return JSON.parse(trimmed) as unknown;
  } catch {
    return null;
  }
}

function asFinite(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

/**
 * Lê `{ type: "vhstore:resize", height }` e devolve a altura em pixels.
 * Retorna null quando a mensagem não é desse tipo ou a altura não serve.
 */
export function readResizeHeight(data: unknown): number | null {
  const payload = unwrapMessage(data);
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  if (record.type !== RESIZE_TYPE) return null;
  const height = asFinite(record.height);
  if (height == null || height < 1) return null;
  return Math.min(Math.round(height), MAX_EMBED_HEIGHT);
}

/**
 * Lê `{ type: "vhstore:purchase", orderId }`.
 * A mensagem não traz dado pessoal. Retorna null se o id não servir.
 */
export function readPurchaseOrderId(data: unknown): string | null {
  const payload = unwrapMessage(data);
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  if (record.type !== PURCHASE_TYPE) return null;
  if (typeof record.orderId !== "string") return null;
  const orderId = record.orderId.trim();
  if (!orderId || orderId.length > 200) return null;
  return orderId;
}

/** Sem mensagem de altura da loja, o link externo passa a se destacar. */
export const RESIZE_WAIT_MS = 12_000;

export function showProminentFallback(input: { embedUrl: string; heardResize: boolean; elapsedMs: number }): boolean {
  if (!input.embedUrl) return true;
  if (input.heardResize) return false;
  return input.elapsedMs >= RESIZE_WAIT_MS;
}
