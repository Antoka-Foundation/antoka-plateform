/**
 * Fabrique le film « De la pièce au constat » et son affiche, image par image,
 * à partir de scene.html et des contenus du site. Aucun outil en ligne.
 *   node scripts/film/render.mjs            film complet (GStreamer requis)
 *   node scripts/film/render.mjs --at 2,9   images fixes aux secondes données
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { film } from "../../src/content/fr/film.ts";
import { sampleDossier } from "../../src/content/fr/sample-dossier.ts";
import { statusLabel } from "../../src/content/fr/statuses.ts";
import { formatDate } from "../../src/lib/date.ts";

const root = resolve(import.meta.dirname, "../..");
const FPS = 30;
const WORKERS = 3;
const attributes = sampleDossier.families.flatMap((f) => f.attributes);
const line = attributes.find((a) => a.id === "immatriculation");
const data = {
  film,
  line,
  labels: statusLabel,
  date: formatDate(line.date),
  rows: attributes.map((a) => [a.label, a.status]),
  tally: Object.keys(statusLabel).map((key) => [
    key,
    attributes.filter((a) => a.status === key).length,
  ]),
};

const types = {
  ".html": "text/html",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
const server = createServer((req, res) => {
  const file = join(
    root,
    decodeURIComponent(new URL(req.url, "http://x").pathname),
  );
  try {
    if (!file.startsWith(root)) throw 0;
    res.setHeader(
      "Content-Type",
      types[extname(file)] ?? "application/octet-stream",
    );
    res.end(readFileSync(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const url = `http://127.0.0.1:${server.address().port}/scripts/film/scene.html`;

// Un navigateur par lot d’images : les captures d’un même navigateur s’attendent.
const browsers = [];
const open = async () => {
  const browser = await chromium.launch();
  browsers.push(browser);
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
  });
  await page.goto(url);
  return { page, duration: await page.evaluate((d) => window.init(d), data) };
};
const shoot = async (page, t, path) => {
  await page.evaluate((x) => window.seek(x), t);
  return page.screenshot(
    path.endsWith(".jpg") ? { path, type: "jpeg", quality: 96 } : { path },
  );
};

const at = process.argv.indexOf("--at");
if (at > 0) {
  const out = process.argv[at + 2] ?? ".";
  const { page } = await open();
  for (const t of process.argv[at + 1].split(","))
    await shoot(page, +t, join(out, `film-${t}.png`));
} else {
  const frames = mkdtempSync(join(tmpdir(), "antoka-film-"));
  const pages = await Promise.all(Array.from({ length: WORKERS }, open));
  const total = Math.round(pages[0].duration * FPS);
  await Promise.all(
    pages.map(async ({ page }, w) => {
      for (let i = w; i < total; i += WORKERS)
        await shoot(
          page,
          i / FPS,
          join(frames, `${String(i).padStart(4, "0")}.jpg`),
        );
    }),
  );
  mkdirSync(join(root, "public/video"), { recursive: true });
  await pages[0].page.evaluate(() => window.poster());
  await sharp(await pages[0].page.screenshot())
    .webp({ quality: 82 })
    .toFile(join(root, "public", film.poster));
  const encoders = {
    mp4: [
      "openh264enc",
      "rate-control=bitrate",
      "bitrate=320000",
      "complexity=high",
      `gop-size=${FPS * 8}`,
      "!",
      "h264parse",
      "!",
      "mp4mux",
      "faststart=true",
    ],
    webm: [
      "svtav1enc",
      "preset=8",
      "crf=42",
      `intra-period-length=${FPS * 8 - 1}`,
      "!",
      "av1parse",
      "!",
      "webmmux",
    ],
  };
  for (const { src } of film.sources)
    execFileSync("gst-launch-1.0", [
      "-q",
      "multifilesrc",
      `location=${frames}/%04d.jpg`,
      `caps=image/jpeg,framerate=${FPS}/1`,
      "!",
      "jpegdec",
      "!",
      "videoconvert",
      "!",
      "video/x-raw,format=I420,colorimetry=bt709",
      "!",
      ...encoders[extname(src).slice(1)],
      "!",
      "filesink",
      `location=${join(root, "public", src)}`,
    ]);
  rmSync(frames, { recursive: true });
  console.log(`${total} images, ${pages[0].duration} s`);
}
await Promise.all(browsers.map((browser) => browser.close()));
server.close();
