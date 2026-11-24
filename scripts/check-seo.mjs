// Controlla le lunghezze di title e description in lib/seo.ts (title <= 70, description <= 160).
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../lib/seo.ts", import.meta.url), "utf8");
const re = /(title|description):\s*"((?:[^"\\]|\\.)*)"/g;
let bad = 0;
for (const [, key, value] of src.matchAll(re)) {
  const max = key === "title" ? 70 : 160;
  if (value.length > max) {
    console.error(`${key} troppo lungo (${value.length} > ${max}): ${value}`);
    bad++;
  }
}
if (bad) process.exit(1);
console.log("SEO ok: lunghezze entro i limiti");
