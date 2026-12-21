import { mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import sharp from "sharp";

await mkdir("public/icons", { recursive: true });

function env(name) {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : "";
}

function readSiteSource() {
  try {
    return readFile("src/config/site.ts", "utf8");
  } catch {
    return "";
  }
}

function quotedFallback(source, key) {
  const block = source.match(new RegExp(`\\b${key}:([\\s\\S]*?),\\n`));
  if (!block) return "";
  const quotes = [...block[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  return quotes.at(-1) ?? "";
}

const source = await readSiteSource();
const name = env("NEXT_PUBLIC_SITE_NAME") || quotedFallback(source, "name") || "Cinema Gallery";

function initials(value) {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CG";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const mark = initials(name);

function svg(size, pad) {
  const inset = Math.round(size * pad);
  const font = Math.round(size * (mark.length > 2 ? 0.22 : 0.28));
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" fill="#070709"/>
    <rect x="${inset}" y="${inset}" width="${size - inset * 2}" height="${size - inset * 2}" fill="none" stroke="#f3f1ec" stroke-width="${Math.max(2, size * 0.012)}"/>
    <text x="50%" y="54%" text-anchor="middle" fill="#f3f1ec" font-family="Noto Serif, serif" font-size="${font}">${mark}</text>
  </svg>`);
}

async function write(name, size, pad) {
  const dest = `public/icons/${name}`;
  await sharp(svg(size, pad)).png().toFile(dest);
}

await write("icon-192.png", 192, 0.12);
await write("icon-512.png", 512, 0.12);
await write("icon-512-maskable.png", 512, 0.22);
await write("apple-touch-icon.png", 180, 0.12);

if (!existsSync("public/icons/icon-192.png")) {
  throw new Error("icon generation failed");
}

console.log(`icons written (${mark})`);
