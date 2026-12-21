/**
 * Pré-renderiza a landing no build.
 * Lê o dist/index.html gerado pelo Vite, renderiza o App com o bundle SSR (.ssr/entry-server.js)
 * e grava o HTML dentro de #root. Assim o texto e o hero já chegam na primeira resposta,
 * sem esperar o JavaScript. Depois, o cliente só "hidrata" esse HTML.
 */
import { readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, ".ssr");
const htmlPath = path.join(distDir, "index.html");
const EMPTY_ROOT = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const markup = render();

let html = await readFile(htmlPath, "utf8");
if (!html.includes(EMPTY_ROOT)) {
  throw new Error(`Não encontrei ${EMPTY_ROOT} em dist/index.html. O build mudou?`);
}
html = html.replace(EMPTY_ROOT, `<div id="root">${markup}</div>`);

// A fonte do h1 (Poppins 800) entra antes do CSS, para o título não trocar de fonte.
const assets = await readdir(path.join(distDir, "assets"));
const heavyFont = assets.find((file) => /^poppins-latin-800-normal-.*\.woff2$/.test(file));
if (heavyFont) {
  html = html.replace(
    "</head>",
    `    <link rel="preload" href="/assets/${heavyFont}" as="font" type="font/woff2" crossorigin />\n  </head>`,
  );
}

await writeFile(htmlPath, html);
await rm(ssrDir, { recursive: true, force: true });
console.log(`Pré-renderizado: ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB em dist/index.html`);
