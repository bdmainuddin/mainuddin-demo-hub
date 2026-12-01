import type { Metadata } from "next";
import { notFound } from "next/navigation";
import queue from "@/data/queue.json";
import type { Demo } from "@/lib/types";
import { getCopy } from "@/lib/content";
import { ArchetypePage } from "@/components/archetypes";

const demos = queue.tasks as Demo[];

const FONT_VAR: Record<string, string> = {
  "Hind Siliguri": "var(--font-hind)",
  "Noto Sans Bengali": "var(--font-noto)",
  Inter: "var(--font-inter)",
  "Plus Jakarta Sans": "var(--font-jakarta)",
  "Playfair Display": "var(--font-playfair)",
};

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const demo = demos.find((d) => d.slug === slug);
  if (!demo) return { title: "ডেমো পাওয়া যায়নি" };
  const c = getCopy(demo);
  const index = demo.tier === 1;
  return {
    title: `${demo.nameBn} ওয়েবসাইট ডেমো — ${demo.brand}`,
    description: `${demo.nameBn} (${demo.city}) এর জন্য তৈরি লাইভ ওয়েবসাইট ডেমো। ${c.bullets.join(" · ")}`,
    alternates: { canonical: `/demo/${demo.slug}` },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      title: `${demo.nameBn} — ${demo.brand}`,
      description: c.subtitle,
      images: [{ url: `/demos/${demo.slug}/og.webp`, width: 1200, height: 630 }],
      type: "website",
    },
  };
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const demo = demos.find((d) => d.slug === slug);
  if (!demo) notFound();

  const c = getCopy(demo);
  const SITE =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://mainuddin.com.bd");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${demo.brand} — ${demo.nameBn}`,
    description: c.subtitle,
    inLanguage: "bn-BD",
    url: `${SITE}/demo/${demo.slug}`,
    publisher: {
      "@type": "Organization",
      name: "Mohammed Main Uddin",
      url: "https://mainuddin.com.bd",
    },
  };

  return (
    <div
      style={{
        ["--demo-primary" as string]: demo.theme.primary,
        ["--demo-accent" as string]: demo.theme.accent,
        ["--demo-surface" as string]: demo.theme.surface,
        ["--demo-ink" as string]: demo.theme.ink,
        ["--font-body" as string]: FONT_VAR[demo.theme.font.body] ?? "var(--font-hind)",
        ["--font-display" as string]: FONT_VAR[demo.theme.font.display] ?? "var(--font-jakarta)",
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArchetypePage demo={demo} />
    </div>
  );
}
