#!/usr/bin/env node
/** Pre-build gate: every /demos/<slug>/*.webp referenced by the app must exist, be
 *  a real WebP, be > 2 KB, and stay inside its size budget. Exits 1 on any failure. */
import { readFile, stat } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const queue = JSON.parse(await readFile(join(root, "data/queue.json"), "utf8"));

const BUDGET = { "hero.webp": 100 * 1024, "og.webp": 200 * 1024, "card1.webp": 45 * 1024, "card2.webp": 45 * 1024 };
const MIN = 2048;

const errors = [];
let checked = 0;
let maxSeen = 0;

const WEBP_MAGIC = Buffer.from("RIFF");

for (const t of queue.tasks) {
  for (const [file, limit] of Object.entries(BUDGET)) {
    const p = join(root, "public/demos", t.slug, file);
    checked++;
    let s;
    try {
      s = await stat(p);
    } catch {
      errors.push(`MISSING  ${t.slug}/${file}`);
      continue;
    }
    if (s.size < MIN) errors.push(`TOO SMALL ${t.slug}/${file} (${s.size} B)`);
    if (s.size > limit) errors.push(`TOO BIG  ${t.slug}/${file} (${(s.size / 1024).toFixed(1)} KB > ${limit / 1024} KB)`);
    if (s.size > maxSeen) maxSeen = s.size;
    const head = (await readFile(p)).subarray(0, 12);
    if (!head.subarray(0, 4).equals(WEBP_MAGIC) || head.subarray(8, 12).toString() !== "WEBP") {
      errors.push(`NOT WEBP ${t.slug}/${file}`);
    }
  }
}

if (errors.length) {
  console.error(`image validation FAILED — ${errors.length} problem(s):`);
  for (const e of errors.slice(0, 40)) console.error("  " + e);
  if (errors.length > 40) console.error(`  …and ${errors.length - 40} more`);
  process.exit(1);
}

console.log(`image validation OK — ${checked} files across ${queue.tasks.length} demos (largest ${(maxSeen / 1024).toFixed(1)} KB)`);
