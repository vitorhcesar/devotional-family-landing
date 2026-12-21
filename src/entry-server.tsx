import { renderToString } from "react-dom/server";
import App from "./App";

/** Usado só no build: gera o HTML inicial da página (ver scripts/prerender.mjs). */
export function render(): string {
  return renderToString(<App />);
}
