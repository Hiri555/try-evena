// Construit world.js (monde 3D) et intègre la version sans JavaScript à index.html.
// Usage : npm install && node build.mjs
import fs from "node:fs"; import vm from "node:vm"; import { build } from "esbuild"; import { buildDeck } from "./src/deck.mjs";
const here = new URL(".", import.meta.url).pathname;
await build({ entryPoints: [here + "src/tree.src.js"], bundle: true, format: "esm", minify: true, target: "es2019", outfile: here + "tree.js", legalComments: "none" });
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(here + "data.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync(here + "app.js", "utf8"), ctx);
const html = ctx.window.UNION_RENDER.renderDoc(false);
const file = here + "index.html", src = fs.readFileSync(file, "utf8");
const out = src.replace(/<!--DOC:START-->[\s\S]*?<!--DOC:END-->/, "<!--DOC:START-->\n" + html + "\n<!--DOC:END-->");
fs.writeFileSync(file, out);
console.log("tree.js", (fs.statSync(here + "tree.js").size / 1024).toFixed(0) + " Ko · index.html", (out.length / 1024).toFixed(0) + " Ko");
const dk = buildDeck(here);
console.log("presentation/index.html", dk.slides + " diapos", (dk.size / 1024).toFixed(0) + " Ko");
