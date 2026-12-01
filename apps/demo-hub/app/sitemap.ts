import type { MetadataRoute } from "next";
import queue from "@/data/queue.json";
import type { Demo } from "@/lib/types";

const BASE = "https://mainuddin.com.bd";

export default function sitemap(): MetadataRoute.Sitemap {
  const demos = (queue.tasks as Demo[]).filter((d) => d.tier === 1);
  return [
    { url: `${BASE}/demo`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...demos.map((d) => ({
      url: `${BASE}/demo/${d.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
