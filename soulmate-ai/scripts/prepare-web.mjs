import { mkdirSync, copyFileSync } from "node:fs";
import { resolve } from "node:path";
const root = resolve(".");
const out = resolve(root, "www");
mkdirSync(out, { recursive: true });
for (const file of ["index.html", "styles.css", "app.js", "manifest.webmanifest", "sw.js"]) {
  copyFileSync(resolve(root, file), resolve(out, file));
}
console.log("Prepared Soulmate AI web assets in ./www");
