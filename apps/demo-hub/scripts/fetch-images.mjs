#!/usr/bin/env node
/**
 * Image pipeline: fetch niche photos (Unsplash/Pexels) → convert to WebP with sharp,
 * or generate a themed branded placeholder when no API key is configured (so the
 * build never ships a broken image).
 *
 *   hero.webp  1280px wide, q78, < 100 KB
 *   card1/2.webp 640px wide, q75, < 45 KB
 *   og.webp    1200x630
 *
 * Env: UNSPLASH_ACCESS_KEY | PEXELS_API_KEY   (optional)
 *      FORCE=1  re-download/re-render existing files
 */
import { mkdir, writeFile, access, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const queue = JSON.parse(await readFile(join(root, "data/queue.json"), "utf8"));
const OUT = join(root, "public/demos");
const FORCE = process.env.FORCE === "1";
const CATEGORY_KEYWORD = {
  ecommerce: "boutique shopping products",
  "local-service": "service technician worker",
  "food-travel": "restaurant food travel",
  education: "students classroom learning",
  health: "medical clinic doctor",
  "real-estate": "apartment building interior",
  corporate: "business office industry",
  "booking-system": "appointment schedule office",
  software: "dashboard analytics laptop",
  content: "magazine writing desk",
};
const UNSPLASH = process.env.UNSPLASH_ACCESS_KEY;
const PEXELS = process.env.PEXELS_API_KEY;

await mkdir(OUT, { recursive: true });

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

// Unsplash demo keys allow ~50 requests/hour. Tier-1 demos get their own
// niche search; tier-2/3 reuse one search per category (cached below).
const photoCache = new Map();
let apiRemaining = Infinity;

async function fetchPhoto(keyword, provider) {
  if (provider === "unsplash" && UNSPLASH) {
    if (apiRemaining <= 2) return [];
    if (photoCache.has(keyword)) return photoCache.get(keyword);
    const r = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(keyword)}&per_page=3&orientation=landscape`,
      { headers: { Authorization: `Client-ID ${UNSPLASH}` } },
    );
    const rem = r.headers.get("x-ratelimit-remaining");
    if (rem != null) apiRemaining = Number(rem);
    if (!r.ok) throw new Error(`unsplash ${r.status}`);
    const j = await r.json();
    const urls = (j.results ?? []).map((x) => x.urls?.regular).filter(Boolean);
    photoCache.set(keyword, urls);
    return urls;
  }
  if (provider === "pexels" && PEXELS) {
    const r = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(keyword)}&per_page=3&orientation=landscape`,
      { headers: { Authorization: PEXELS } },
    );
    if (!r.ok) throw new Error(`pexels ${r.status}`);
    const j = await r.json();
    return (j.photos ?? []).map((x) => x.src?.large2x).filter(Boolean);
  }
  return [];
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function placeholderSvg(width, height, theme, label) {
  const { primary, accent, surface, ink } = theme;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${primary}"/>
      <stop offset="55%" stop-color="${accent}"/>
      <stop offset="100%" stop-color="${primary}"/>
    </linearGradient>
    <pattern id="p" width="48" height="48" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,.28)"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#p)"/>
  <rect x="0" y="${height - 96}" width="100%" height="96" fill="rgba(0,0,0,.28)"/>
  <text x="48" y="${height - 38}" font-family="sans-serif" font-size="34" fill="${surface}" opacity="0.95">${esc(label)}</text>
  </svg>`);
}

let made = 0;
let skipped = 0;

for (const t of queue.tasks) {
  const dir = join(OUT, t.slug);
  await mkdir(dir, { recursive: true });

  const heroPath = join(dir, "hero.webp");
  const ogPath = join(dir, "og.webp");
  const c1 = join(dir, "card1.webp");
  const c2 = join(dir, "card2.webp");

  if (!FORCE && (await exists(heroPath)) && (await exists(ogPath)) && (await exists(c1)) && (await exists(c2))) {
    skipped++;
    continue;
  }

  const label = `${t.nameEn} — ${t.city}`;
  let buffers = [];

  const provider = UNSPLASH ? "unsplash" : PEXELS ? "pexels" : null;
  if (provider) {
    try {
      const keyword = t.tier === 1 ? t.keywords : (CATEGORY_KEYWORD[t.category] ?? t.keywords);
      const urls = await fetchPhoto(keyword, provider);
      for (const u of urls.slice(0, 3)) {
        const res = await fetch(u);
        if (res.ok) buffers.push(Buffer.from(await res.arrayBuffer()));
      }
    } catch (e) {
      console.warn(`photo fetch failed for ${t.slug}: ${e.message} — using placeholder`);
    }
  }

  const heroSrc = buffers[0] ?? null;
  const cardSrc = buffers[1] ?? buffers[0] ?? null;
  const card2Src = buffers[2] ?? buffers[1] ?? buffers[0] ?? null;

  const render = async (src, w, h, q, out, isHero) => {
    let img = src ? sharp(src).resize({ width: w, withoutEnlargement: true }) : sharp(placeholderSvg(w, h, t.theme, label));
    if (!src) img = img.resize({ width: w, height: h, fit: "cover" });
    await img.webp({ quality: q }).toFile(out);
  };

  await render(heroSrc, 1280, 720, 78, heroPath, true);
  await render(cardSrc, 640, 400, 75, c1, false);
  await render(card2Src, 640, 400, 75, c2, false);

  // OG: 1200x630, brand band on the bottom
  const base = await sharp(heroSrc ? heroSrc : placeholderSvg(1200, 630, t.theme, label))
    .resize(1200, 630, { fit: "cover" })
    .toBuffer();
  const band = Buffer.from(`<svg width="1200" height="120" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="120" fill="${t.theme.primary}" opacity="0.94"/>
    <text x="48" y="52" font-family="sans-serif" font-size="30" font-weight="700" fill="#ffffff">${esc(t.brand)} — ${esc(t.nameBn)}</text>
    <text x="48" y="90" font-family="sans-serif" font-size="22" fill="#ffffff" opacity="0.82">${esc(t.nameEn)} · লাইভ ডেমো · mainuddin.com.bd</text>
  </svg>`);
  await sharp(base).composite([{ input: band, top: 510, left: 0 }]).webp({ quality: 80 }).toFile(ogPath);

  made++;
  if (made % 10 === 0) console.log(`  … ${made} demos processed`);
}

console.log(`images: generated=${made} skipped=${skipped} provider=${UNSPLASH ? "unsplash" : PEXELS ? "pexels" : "placeholder (no API key)"} api_remaining=${apiRemaining} searches=${photoCache.size}`);
if (!UNSPLASH && !PEXELS) {
  console.log("NOTE: no UNSPLASH_ACCESS_KEY / PEXELS_API_KEY in env — themed placeholders used. Add a key and run `FORCE=1 pnpm images` for real photos.");
}
