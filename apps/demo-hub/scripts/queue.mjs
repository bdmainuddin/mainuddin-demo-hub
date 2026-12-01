#!/usr/bin/env node
// Builds data/queue.json (work queue) + data/demos-registry.json (gallery + build input)
// from data/niches.mjs. Themes/heroes/fonts are assigned so no two consecutive
// demos share a palette or a hero variant (anti-clone rule).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { niches } from "../data/niches.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const dataDir = join(root, "data");

export const PALETTES = [
  { id: "teal-amber", primary: "#0f766e", accent: "#f59e0b", surface: "#f7faf9", ink: "#0b1220" },
  { id: "indigo-rose", primary: "#4338ca", accent: "#f43f5e", surface: "#f6f7fb", ink: "#111329" },
  { id: "emerald-lime", primary: "#047857", accent: "#84cc16", surface: "#f6faf7", ink: "#0c1a14" },
  { id: "slate-orange", primary: "#334155", accent: "#fb923c", surface: "#f8fafc", ink: "#0f172a" },
  { id: "maroon-gold", primary: "#7f1d1d", accent: "#eab308", surface: "#fbf7f4", ink: "#231414" },
  { id: "navy-cyan", primary: "#1e3a8a", accent: "#22d3ee", surface: "#f5f8ff", ink: "#0b1633" },
  { id: "plum-pink", primary: "#86198f", accent: "#f472b6", surface: "#fdf7fd", ink: "#1f0f24" },
  { id: "forest-copper", primary: "#166534", accent: "#d97706", surface: "#f7faf6", ink: "#0f1b12" },
  { id: "charcoal-neon", primary: "#18181b", accent: "#a3e635", surface: "#f7f7f8", ink: "#101012" },
  { id: "sky-coral", primary: "#0369a1", accent: "#fb7185", surface: "#f6fbff", ink: "#0a1a26" },
  { id: "olive-brick", primary: "#4d7c0f", accent: "#b91c1c", surface: "#f9faf5", ink: "#161a10" },
  { id: "violet-teal", primary: "#6d28d9", accent: "#14b8a6", surface: "#f8f6ff", ink: "#150f2b" },
  { id: "brown-sand", primary: "#78350f", accent: "#e7b96a", surface: "#fdfaf5", ink: "#241509" },
  { id: "midnight-gold", primary: "#1f2937", accent: "#d4af37", surface: "#f8f8f6", ink: "#0d1117" },
  { id: "ruby-slate", primary: "#9f1239", accent: "#64748b", surface: "#fdf7f8", ink: "#24110f" },
  { id: "cyan-deep", primary: "#0e7490", accent: "#f97316", surface: "#f5fbfc", ink: "#08222a" },
  { id: "moss-cream", primary: "#3f6212", accent: "#fcd34d", surface: "#fafaf4", ink: "#171c0d" },
  { id: "steel-indigo", primary: "#1e40af", accent: "#f59e0b", surface: "#f6f8fd", ink: "#0c1533" },
  { id: "wine-olive", primary: "#6b21a8", accent: "#65a30d", surface: "#faf7fd", ink: "#1a0f26" },
  { id: "clay-teal", primary: "#b45309", accent: "#0d9488", surface: "#fdf9f4", ink: "#241708" },
];

export const HEROES = ["split", "centered", "bento"];
export const FONTS = [
  { id: "hind-jakarta", body: "Hind Siliguri", display: "Plus Jakarta Sans" },
  { id: "noto-inter", body: "Noto Sans Bengali", display: "Inter" },
  { id: "hind-playfair", body: "Hind Siliguri", display: "Playfair Display" },
  { id: "noto-jakarta", body: "Noto Sans Bengali", display: "Plus Jakarta Sans" },
];

const INTERACTIVE = {
  A1: ["cart", "filter"],
  A2: ["quote", "filter"],
  A3: ["booking", "menu"],
  A4: ["enroll", "filter"],
  A5: ["slots", "filter"],
  A6: ["emi", "filter"],
  A7: ["rfq", "filter"],
  A8: ["kanban", "filter"],
  A9: ["filter", "search"],
};

const tasks = niches.map((n, i) => {
  const palette = PALETTES[i % PALETTES.length];
  const hero = HEROES[i % HEROES.length];
  const font = FONTS[i % FONTS.length];
  return {
    id: i + 1,
    slug: n.s,
    nameBn: n.bn,
    nameEn: n.en,
    archetype: n.a,
    category: n.c,
    tier: n.t,
    brand: n.brand,
    city: n.city,
    keywords: n.kw,
    theme: { ...palette, font },
    hero,
    interactive: INTERACTIVE[n.a] ?? ["filter"],
    status: "pending",
    demoUrl: `/demo/${n.s}`,
  };
});

const queue = {
  generatedAt: new Date().toISOString(),
  total: tasks.length,
  rules: {
    maxPerDay: 10,
    minPerDay: 5,
    tierOrder: "1 → 2 → 3",
    indexTiers: [1],
    noindexTiers: [2, 3],
  },
  tasks,
};

// registry only carries completed demos (the gallery reads this)
const registryPath = join(dataDir, "demos-registry.json");
const existing = existsSync(registryPath)
  ? JSON.parse(readFileSync(registryPath, "utf8"))
  : { demos: [] };
const done = new Set(existing.demos.map((d) => d.slug));
const completed = tasks.filter((t) => done.has(t.slug));
queue.tasks = tasks.map((t) => ({ ...t, status: done.has(t.slug) ? "done" : "pending" }));

writeFileSync(join(dataDir, "queue.json"), JSON.stringify(queue, null, 2));
writeFileSync(registryPath, JSON.stringify({ updatedAt: new Date().toISOString(), demos: completed }, null, 2));

const byTier = tasks.reduce((a, t) => ((a[t.tier] = (a[t.tier] ?? 0) + 1), a), {});
const byArch = tasks.reduce((a, t) => ((a[t.archetype] = (a[t.archetype] ?? 0) + 1), a), {});
console.log(`queue: ${tasks.length} niches  tiers=${JSON.stringify(byTier)}  archetypes=${JSON.stringify(byArch)}  completed=${completed.length}`);

// invariant checks
let dup = 0;
for (let i = 1; i < tasks.length; i++) {
  if (tasks[i].theme.id === tasks[i - 1].theme.id) dup++;
  if (tasks[i].hero === tasks[i - 1].hero) dup++;
}
if (dup) {
  console.error(`FAIL anti-clone invariant: ${dup} consecutive duplicates`);
  process.exit(1);
}
console.log("anti-clone invariant: OK (no consecutive theme/hero repeats)");
