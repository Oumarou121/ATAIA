// Génère les tailles réduites des photos de public/images dans public/variants (dossier ignoré par Git).
// Lancé automatiquement par `npm run dev` et `npm run build` ; seules les photos nouvelles ou modifiées sont traitées.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { VARIANT_WIDTHS } from "../lib/image-variants.mjs";

const SRC = "public/images";
const OUT = "public/variants";
const QUALITY = 74;

const photos = fs
  .readdirSync(SRC, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith(".webp"));

let made = 0;
async function build(rel) {
  const src = path.join(SRC, rel);
  const { mtimeMs } = fs.statSync(src);
  for (const width of VARIANT_WIDTHS) {
    const out = path.join(OUT, String(width), rel);
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= mtimeMs) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(out);
    made++;
  }
}

const queue = [...photos];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) await build(queue.pop());
}));
console.log(`Photos : ${photos.length}, variantes créées : ${made}`);
