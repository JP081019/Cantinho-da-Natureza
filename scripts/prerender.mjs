import { readFile, writeFile } from "node:fs/promises";
import { renderPage } from "../.prerender/entry-static.js";

const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
const slot = '<div id="root"></div>';
if (html.split(slot).length !== 2) {
  throw new Error("Não foi encontrado um único ponto de montagem da página.");
}
// React emits resource hints before the app. Keep them in the head so
// the browser starts the responsive hero request before reading the body.
const rendered = renderPage();
const resources = rendered.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] ?? "";
const markup = rendered.slice(resources.length);
if (!/<h1[\s>]/.test(markup) || !markup.includes('id="duvidas"')) {
  throw new Error("O HTML gerado não contém o conteúdo principal do Cantinho.");
}
const page = html
  .replace("</head>", () => `${resources}\n</head>`)
  .replace(slot, () => '<div id="root" data-prerendered>' + markup + "</div>");
await writeFile(file, page);
