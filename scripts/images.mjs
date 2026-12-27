/**
 * Prépare les photos du site : `node scripts/images.mjs`
 *
 * Chaque original donne des copies AVIF et WebP à plusieurs largeurs dans
 * public/media, et une entrée dans src/config/media.json. Le nom contient
 * l’empreinte de l’original : le cache des navigateurs peut être définitif.
 * À relancer quand un original change (src/tests/media.test.ts le rappelle).
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import sharp from "sharp";

const PORTRAIT = [240, 480, 960];
const ORIGINALS = {
  "/photos/antananarivo-lac-anosy.webp": [640, 1080, 1440, 1920, 2400],
  "/founders/tomefy.webp": PORTRAIT,
  "/founders/CTO.png": PORTRAIT,
  "/founders/CTE.png": PORTRAIT,
};

const root = new URL("../", import.meta.url);
const out = new URL("public/media/", root);
await mkdir(out, { recursive: true });

const manifest = {};
const written = new Set();
const jobs = [];
for (const [src, widths] of Object.entries(ORIGINALS)) {
  const original = await readFile(new URL(`public${src}`, root));
  const hash = createHash("sha256").update(original).digest("hex").slice(0, 8);
  const id = `${basename(src, extname(src)).toLowerCase()}-${hash}`;
  const { width, height } = await sharp(original).metadata();
  manifest[src] = { id, width, height, widths };
  for (const w of widths)
    for (const [type, options] of [
      ["avif", { quality: 55 }],
      ["webp", { quality: 76 }],
    ]) {
      const name = `${id}-${w}.${type}`;
      written.add(name);
      jobs.push(
        sharp(original)
          .resize({ width: w, withoutEnlargement: true })
          .toFormat(type, options)
          .toBuffer()
          .then((data) => writeFile(new URL(name, out), data)),
      );
    }
}
await Promise.all(jobs);
// public/media ne contient que des copies : celles d’un ancien original partent.
for (const name of await readdir(out))
  if (!written.has(name)) await rm(new URL(name, out));

await writeFile(
  new URL("src/config/media.json", root),
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log(`${written.size} fichiers dans public/media`);
