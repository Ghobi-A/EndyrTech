import { build } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
await build({
  build: {
    ssr: "src/App.tsx",
    outDir: "node_modules/.endyr-ssr",
    emptyOutDir: true,
  },
});
const { default: App } = await import("./node_modules/.endyr-ssr/App.js");
const html = await readFile("dist/index.html", "utf8");
const markup = renderToString(createElement(App));
await writeFile(
  "dist/index.html",
  html.replace(
    '<div id="root"></div>',
    () => '<div id="root">' + markup + "</div>",
  ),
);
