import Link from "next/link";
import type { Metadata } from "next";
import queue from "@/data/queue.json";
import type { Demo } from "@/lib/types";
import { CATEGORY_LABEL } from "@/lib/types";

export const metadata: Metadata = {
  title: "১০০টি ওয়েবসাইট ডেমো — নিশ অনুযায়ী",
  description:
    "ই-কমার্স, ক্লিনিক, শিক্ষা, রিয়েল এস্টেট, বুকিং সিস্টেম ও কাস্টম সফটওয়্যার — বাংলাদেশি ব্যবসার জন্য ১০০টি লাইভ ডেমো।",
  alternates: { canonical: "/demo" },
};

const demos = (queue.tasks as Demo[]).slice().sort((a, b) => a.id - b.id);

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ c?: string }>;
}) {
  const { c } = await searchParams;
  const cats = Array.from(new Set(demos.map((d) => d.category)));
  const list = c ? demos.filter((d) => d.category === c) : demos;

  return (
    <main className="min-h-screen bg-[#f8fafc]">
      <header className="border-b bg-white">
        <div className="wrap py-8">
          <p className="badge">ডেমো ফ্যাক্টরি</p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">১০০টি ওয়েবসাইট ডেমো — লাইভ</h1>
          <p className="muted mt-2 max-w-2xl text-sm">
            প্রতিটি ডেমো একটি নির্দিষ্ট নিশের জন্য তৈরি। আপনার ব্যবসার ধরন বেছে নিন, ডেমো দেখুন,
            তারপর আপনার ব্র্যান্ডে একই কাঠামো চালু করা যায় — অগ্রিম টাকা ছাড়াই।
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/demo" className={!c ? "btn btn-primary !py-2 text-xs" : "btn btn-outline !py-2 text-xs"}>
              সব ({demos.length})
            </Link>
            {cats.map((cat) => (
              <Link key={cat} href={`/demo?c=${cat}`}
                className={c === cat ? "btn btn-primary !py-2 text-xs" : "btn btn-outline !py-2 text-xs"}>
                {CATEGORY_LABEL[cat] ?? cat}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <section className="wrap py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <Link key={d.slug} href={`/demo/${d.slug}`}
              className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="h-2" style={{ background: `linear-gradient(90deg, ${d.theme.primary}, ${d.theme.accent})` }} />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge">{d.archetype}</span>
                  <span className="muted text-[11px]">{d.tier === 1 ? "ইনডেক্সড" : "নো-ইনডেক্স"}</span>
                </div>
                <h2 className="mt-2 font-semibold group-hover:underline">{d.nameBn}</h2>
                <p className="muted mt-1 text-xs">{d.nameEn} · {d.city}</p>
                <p className="muted mt-2 text-xs">ব্র্যান্ড: {d.brand}</p>
                <p className="mt-3 text-xs font-semibold" style={{ color: d.theme.primary }}>ডেমো দেখুন →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t bg-white py-8">
        <div className="wrap text-center text-xs">
          <p className="muted">
            তৈরি করেছে{" "}
            <a href="https://mainuddin.com.bd?utm_source=demo_gallery" className="font-semibold" style={{ color: "#0f766e" }}>
              mainuddin.com.bd
            </a>{" "}
            — আপনার ব্যবসার জন্য এমন ওয়েবসাইট, অগ্রিম কোনো টাকা ছাড়াই।
          </p>
        </div>
      </footer>
    </main>
  );
}
