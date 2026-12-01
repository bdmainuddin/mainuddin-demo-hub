import Link from "next/link";
import Image from "next/image";
import { MessageCircle, ArrowRight, Check, Star, ShieldCheck, Zap } from "lucide-react";
import type { Demo } from "@/lib/types";
import { Interactive, LeadForm } from "./interactive";

export const WA = "https://wa.me/8801794441264";
export const waLink = (niche: string) =>
  `${WA}?text=${encodeURIComponent(`আমি ${niche} এর ডেমোটি নিয়ে কথা বলতে চাই`)}`;
export const ctaLink = (slug: string) =>
  `https://mainuddin.com.bd/website?utm_source=demo&demo=${slug}`;

/* --------------------------------------------------------------- topbar */
export function DemoTopBar({ slug, nameBn }: { slug: string; nameBn: string }) {
  return (
    <div className="sticky top-0 z-50 border-b border-black/10 bg-[var(--demo-primary)] text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
        <p className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--demo-accent)]" />
          এটি একটি লাইভ ডেমো · আপনার ব্যবসার জন্য এমন ওয়েবসাইট চান?
        </p>
        <div className="flex items-center gap-2">
          <Link href={ctaLink(slug)} className="rounded-md bg-white/15 px-2.5 py-1 font-semibold hover:bg-white/25">
            ওয়েবসাইট প্যাকেজ দেখুন
          </Link>
          <a href={waLink(nameBn)} className="rounded-md bg-[var(--demo-accent)] px-2.5 py-1 font-semibold text-black">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- navbar */
export function Navbar({ brand, city, slug }: { brand: string; city: string; slug: string }) {
  const links = ["সেবা", "প্যাকেজ", "কেন আমরা", "যোগাযোগ"];
  return (
    <header className="border-b border-black/10 bg-white/80 backdrop-blur">
      <div className="wrap flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg text-sm font-bold text-white" style={{ background: "var(--demo-primary)" }}>
            {brand.slice(0, 1)}
          </span>
          <div>
            <p className="text-sm font-bold leading-tight">{brand}</p>
            <p className="muted text-[11px] leading-tight">{city}</p>
          </div>
        </div>
        <nav className="hidden items-center gap-5 text-sm md:flex">
          {links.map((l) => (
            <span key={l} className="muted hover:text-[var(--demo-primary)]">{l}</span>
          ))}
        </nav>
        <a href={waLink(brand)} className="btn btn-primary !py-2 text-xs">
          <MessageCircle size={14} /> কল করুন
        </a>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- hero */
export function Hero({
  demo,
  title,
  subtitle,
  bullets,
  image,
}: {
  demo: Demo;
  title: string;
  subtitle: string;
  bullets: string[];
  image: string;
}) {
  const stats = [
    { k: "৫০০+", v: "সন্তুষ্ট গ্রাহক" },
    { k: "৯৮%", v: "সময়মতো ডেলিভারি" },
    { k: "৪.৯/৫", v: "গড় রেটিং" },
  ];

  if (demo.hero === "centered") {
    return (
      <section className="tint py-14 text-center">
        <div className="wrap">
          <span className="badge">{demo.city} · {demo.nameBn}</span>
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">{title}</h1>
          <p className="muted mx-auto mt-4 max-w-2xl">{subtitle}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={waLink(demo.nameBn)} className="btn btn-primary">এখনই কথা বলুন <ArrowRight size={16} /></a>
            <a href="#lead" className="btn btn-outline">ফ্রি কনসালটেশন</a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.k} className="card p-3">
                <p className="text-xl font-bold">{s.k}</p>
                <p className="muted text-[11px]">{s.v}</p>
              </div>
            ))}
          </div>
          <div className="relative mx-auto mt-8 h-64 w-full max-w-3xl overflow-hidden rounded-2xl md:h-80">
            <Image src={image} alt={`${demo.nameBn} — ${demo.brand}`} fill sizes="(max-width:768px) 100vw, 768px" className="object-cover" priority />
          </div>
        </div>
      </section>
    );
  }

  if (demo.hero === "bento") {
    return (
      <section className="py-10">
        <div className="wrap grid gap-4 md:grid-cols-3">
          <div className="card col-span-2 overflow-hidden">
            <div className="p-7">
              <span className="badge">{demo.nameEn}</span>
              <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{title}</h1>
              <p className="muted mt-3 max-w-xl">{subtitle}</p>
              <ul className="mt-4 space-y-1.5">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0" style={{ color: "var(--demo-primary)" }} />{b}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-3">
                <a href={waLink(demo.nameBn)} className="btn btn-primary">বুকিং করুন</a>
                <a href="#lead" className="btn btn-outline">ডেমো দেখুন</a>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="relative h-40 overflow-hidden rounded-2xl">
              <Image src={image} alt={`${demo.nameBn} — ${demo.brand}`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" priority />
            </div>
            {stats.slice(0, 2).map((s) => (
              <div key={s.k} className="card p-4">
                <p className="text-2xl font-bold">{s.k}</p>
                <p className="muted text-xs">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <div className="wrap grid items-center gap-8 md:grid-cols-2">
        <div>
          <span className="badge">{demo.city} · {demo.nameEn}</span>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{title}</h1>
          <p className="muted mt-3">{subtitle}</p>
          <ul className="mt-4 space-y-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm">
                <Check size={16} className="mt-0.5 shrink-0" style={{ color: "var(--demo-primary)" }} />{b}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={waLink(demo.nameBn)} className="btn btn-primary">এখনই যোগাযোগ <ArrowRight size={16} /></a>
            <a href="#lead" className="btn btn-outline">ফ্রি কনসালটেশন</a>
          </div>
          <div className="mt-6 flex gap-4">
            {stats.map((s) => (
              <div key={s.k}>
                <p className="text-lg font-bold">{s.k}</p>
                <p className="muted text-[11px]">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-72 overflow-hidden rounded-2xl md:h-96">
          <Image src={image} alt={`${demo.nameBn} — ${demo.brand}`} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" priority />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- sections */
export function FeatureGrid({ items }: { items: { t: string; d: string }[] }) {
  return (
    <section className="py-12">
      <div className="wrap">
        <h2 className="text-2xl font-bold">আমাদের সেবা</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <div key={i.t} className="card p-5">
              <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: "color-mix(in srgb, var(--demo-primary) 12%, #fff)" }}>
                <Zap size={16} style={{ color: "var(--demo-primary)" }} />
              </span>
              <h3 className="mt-3 font-semibold">{i.t}</h3>
              <p className="muted mt-1 text-sm">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing({ tiers }: { tiers: { n: string; p: string; f: string[]; hot?: boolean }[] }) {
  return (
    <section className="tint py-12">
      <div className="wrap">
        <h2 className="text-2xl font-bold">প্যাকেজ ও মূল্য</h2>
        <p className="muted mt-1 text-sm">স্বচ্ছ মূল্য, কোনো লুকানো চার্জ নেই।</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {tiers.map((t) => (
            <div key={t.n} className={t.hot ? "card border-2 p-5" : "card p-5"} style={t.hot ? { borderColor: "var(--demo-primary)" } : undefined}>
              {t.hot && <span className="badge mb-2 inline-flex">সবচেয়ে জনপ্রিয়</span>}
              <h3 className="font-semibold">{t.n}</h3>
              <p className="mt-1 text-2xl font-bold">{t.p}</p>
              <ul className="mt-3 space-y-1.5">
                {t.f.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check size={15} className="mt-0.5 shrink-0" style={{ color: "var(--demo-primary)" }} />{f}
                  </li>
                ))}
              </ul>
              <a href={waLink(t.n)} className={t.hot ? "btn btn-primary mt-4 w-full justify-center" : "btn btn-outline mt-4 w-full justify-center"}>অর্ডার করুন</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ items }: { items: { q: string; n: string; r: string }[] }) {
  return (
    <section className="py-12">
      <div className="wrap">
        <h2 className="text-2xl font-bold">গ্রাহকের কথা</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {items.map((t) => (
            <blockquote key={t.n} className="card p-5">
              <div className="mb-2 flex gap-0.5" style={{ color: "var(--demo-accent)" }}>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-sm">“{t.q}”</p>
              <footer className="muted mt-3 text-xs">— {t.n}, {t.r}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="py-12">
      <div className="wrap max-w-3xl">
        <h2 className="text-2xl font-bold">সাধারণ প্রশ্ন</h2>
        <div className="mt-4 divide-y rounded-xl border" style={{ borderColor: "rgba(0,0,0,.1)" }}>
          {items.map((f) => (
            <details key={f.q} className="group p-4">
              <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
              <p className="muted mt-2 text-sm">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = [{ i: ShieldCheck, t: "নিরাপদ ও GDPR-সচেতন" }, { i: Zap, t: "৯০+ Lighthouse স্কোর" }, { i: Star, t: "গড় রেটিং ৪.৯" }];
  return (
    <div className="border-y py-3" style={{ borderColor: "rgba(0,0,0,.08)" }}>
      <div className="wrap flex flex-wrap items-center justify-center gap-6 text-xs">
        {items.map((x) => (
          <span key={x.t} className="muted flex items-center gap-1.5"><x.i size={14} />{x.t}</span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- footer */
export function Footer({ brand, city, phone }: { brand: string; city: string; phone: string }) {
  return (
    <footer className="mt-10 border-t bg-[var(--demo-surface)] py-8" style={{ borderColor: "rgba(0,0,0,.08)" }}>
      <div className="wrap grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-bold">{brand}</p>
          <p className="muted mt-1 text-sm">{city}, বাংলাদেশ</p>
          <p className="muted mt-1 text-sm">এটি একটি ডেমো — ব্যবসার তথ্য কাল্পনিক।</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">যোগাযোগ</p>
          <p className="muted mt-1">{phone}</p>
          <p className="muted">hello@demo.example</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">ডেমো তৈরি করেছে</p>
          <a href="https://mainuddin.com.bd?utm_source=demo" className="mt-1 block font-medium" style={{ color: "var(--demo-primary)" }}>
            mainuddin.com.bd
          </a>
          <p className="muted mt-1 text-xs">আপনার ব্যবসার জন্য এমন সাইট — অগ্রিম টাকা ছাড়াই শুরু।</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------- shell */
export function DemoShell({ demo, children }: { demo: Demo; children: React.ReactNode }) {
  return (
    <div className="demo-scope min-h-screen">
      <DemoTopBar slug={demo.slug} nameBn={demo.nameBn} />
      <Navbar brand={demo.brand} city={demo.city} slug={demo.slug} />
      {children}
      <a href={waLink(demo.nameBn)} aria-label="WhatsApp এ যোগাযোগ"
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-lg"
        style={{ background: "#25D366", color: "#fff" }}>
        <MessageCircle size={22} />
      </a>
    </div>
  );
}

/* ------------------------------------------------------- lead section */
export function LeadSection({ demo, heading }: { demo: Demo; heading?: string }) {
  return (
    <section id="lead" className="py-12">
      <div className="wrap grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">{heading ?? "আপনার প্রয়োজন জানান"}</h2>
          <p className="muted mt-2 text-sm">
            ফর্মটি পূরণ করুন — ১ কর্মদিবসের মধ্যে আমরা যোগাযোগ করব। এই ডেমোটি {demo.nameBn} নিশের জন্য তৈরি,
            আপনার নিজের ব্র্যান্ড, মূল্য ও কনটেন্ট দিয়ে একই কাঠামো ৭–১০ দিনে লাইভ করা যায়।
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="badge">মোবাইল-ফার্স্ট</span>
            <span className="badge">SEO রেডি</span>
            <span className="badge">Admin panel</span>
            <span className="badge">WhatsApp ইন্টিগ্রেশন</span>
          </div>
        </div>
        <LeadForm slug={demo.slug} niche={demo.nameBn} />
      </div>
    </section>
  );
}

export { Interactive };
