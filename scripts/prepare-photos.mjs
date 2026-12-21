import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PHOTOS_DIR = "photos";
const OUT_ROOT = "public/generated";
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"]);

function env(name) {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : "";
}

function quotedFallback(source, key) {
  const block = source.match(new RegExp(`\\b${key}:([\\s\\S]*?),\\n`));
  if (!block) return "";
  const quotes = [...block[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  return quotes.at(-1) ?? "";
}

async function watermarkText() {
  const fromEnv = env("NEXT_PUBLIC_WATERMARK") || env("NEXT_PUBLIC_SITE_NAME");
  if (fromEnv) return fromEnv;
  try {
    const source = await readFile("src/config/site.ts", "utf8");
    return quotedFallback(source, "watermark") || quotedFallback(source, "name") || "Cinema Gallery";
  } catch {
    return "Cinema Gallery";
  }
}

function watermarkSvg(width, height, text) {
  const size = Math.max(16, Math.round(Math.min(width, height) * 0.028));
  const stepX = Math.round(size * 22);
  const stepY = Math.round(size * 11);
  const marks = [];
  const label = text.toUpperCase();
  for (let y = -height; y < height * 2; y += stepY) {
    for (let x = -width; x < width * 2; x += stepX) {
      marks.push(
        `<text x="${x}" y="${y}" fill="rgba(243,241,236,0.13)" font-size="${size}" font-family="Noto Serif, serif" letter-spacing="4">${label}</text>`,
      );
    }
  }
  const corner = Math.max(12, Math.round(Math.min(width, height) * 0.022));
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <g transform="rotate(-28 ${width / 2} ${height / 2})">${marks.join("")}</g>
    <text x="${width - corner}" y="${height - corner}" text-anchor="end" fill="rgba(243,241,236,0.42)" font-size="${corner}" font-family="Noto Serif, serif" letter-spacing="2">© ${label}</text>
  </svg>`);
}

async function makePreview(master, text) {
  const rendered = await sharp(master, { failOn: "none" })
    .rotate()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .toBuffer();
  const meta = await sharp(rendered).metadata();
  const width = meta.width ?? 1;
  const height = meta.height ?? 1;
  return sharp(rendered)
    .composite([{ input: watermarkSvg(width, height, text), blend: "over" }])
    .jpeg({ quality: 74, mozjpeg: true })
    .toBuffer();
}

async function makeWallpaper(master, width, height) {
  return sharp(master, { failOn: "none" })
    .rotate()
    .resize(width, height, { fit: "cover", position: "attention" })
    .jpeg({ quality: 92, mozjpeg: true, density: 300 })
    .toBuffer();
}

async function upToDate(sourcePath, outDir, watermark) {
  const metaPath = path.join(outDir, ".meta.json");
  if (!existsSync(metaPath)) return false;
  const needed = ["preview.jpg", "pc-wallpaper.jpg", "mobile-wallpaper.jpg"];
  if (needed.some((name) => !existsSync(path.join(outDir, name)))) return false;
  try {
    const meta = JSON.parse(await readFile(metaPath, "utf8"));
    const source = await stat(sourcePath);
    return meta.watermark === watermark && meta.sourceMtime === source.mtimeMs && meta.sourceSize === source.size;
  } catch {
    return false;
  }
}

const watermark = await watermarkText();

if (!existsSync(PHOTOS_DIR)) {
  console.warn("photos/ is missing — add images there, then run npm run prepare:photos");
  process.exit(0);
}

const files = (await readdir(PHOTOS_DIR)).filter((name) => IMAGE_EXT.has(path.extname(name).toLowerCase()));
if (files.length === 0) {
  console.warn("photos/ has no images yet");
  process.exit(0);
}

await mkdir(OUT_ROOT, { recursive: true });

let built = 0;
let skipped = 0;

for (const file of files) {
  const slug = path.basename(file, path.extname(file));
  const sourcePath = path.join(PHOTOS_DIR, file);
  const outDir = path.join(OUT_ROOT, slug);
  await mkdir(outDir, { recursive: true });

  if (await upToDate(sourcePath, outDir, watermark)) {
    skipped += 1;
    continue;
  }

  const master = await readFile(sourcePath);
  const preview = await makePreview(master, watermark);
  const pc = await makeWallpaper(master, 2560, 1440);
  const mobile = await makeWallpaper(master, 1440, 2560);
  await writeFile(path.join(outDir, "preview.jpg"), preview);
  await writeFile(path.join(outDir, "pc-wallpaper.jpg"), pc);
  await writeFile(path.join(outDir, "mobile-wallpaper.jpg"), mobile);
  const source = await stat(sourcePath);
  await writeFile(
    path.join(outDir, ".meta.json"),
    JSON.stringify({ watermark, sourceMtime: source.mtimeMs, sourceSize: source.size }),
  );
  built += 1;
  console.log(`prepared ${slug}`);
}

console.log(`photos: ${built} built, ${skipped} up to date`);
