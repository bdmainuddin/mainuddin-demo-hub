"use client";

import { useMemo, useState } from "react";
import { z } from "zod";
import { ShoppingBag, Plus, Minus, Check, CalendarDays, Calculator, Inbox } from "lucide-react";

type Variant = "cart" | "quote" | "booking" | "emi" | "kanban" | "filter" | "enroll" | "slots" | "menu" | "rfq" | "search";

const money = (n: number) => "৳" + n.toLocaleString("en-IN");

/* ---------------------------------------------------------------- cart */
function CartDemo({ brand }: { brand: string }) {
  const items = useMemo(
    () => [
      { id: 1, name: "প্রিমিয়াম কটন শাড়ি", price: 2450 },
      { id: 2, name: "হ্যান্ড প্রিন্ট থ্রি-পিস", price: 3150 },
      { id: 3, name: "সুতি ওড়না", price: 780 },
    ],
    [],
  );
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1 });
  const total = items.reduce((s, i) => s + (cart[i.id] ?? 0) * i.price, 0);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  const add = (id: number, d: number) =>
    setCart((c) => {
      const next = { ...c, [id]: Math.max(0, (c[id] ?? 0) + d) };
      if (!next[id]) delete next[id];
      return next;
    });

  return (
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">ক্যাটালগ ও কার্ট</h3>
        <span className="badge"><ShoppingBag size={12} /> {count} আইটেম</span>
      </div>
      <ul className="divide-y" style={{ borderColor: "rgba(0,0,0,.08)" }}>
        {items.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-3 py-3">
            <div>
              <p className="text-sm font-medium">{i.name}</p>
              <p className="muted text-xs">{money(i.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="btn btn-outline !px-2 !py-1" onClick={() => add(i.id, -1)} aria-label="কমান"><Minus size={14} /></button>
              <span className="w-6 text-center text-sm">{cart[i.id] ?? 0}</span>
              <button className="btn btn-primary !px-2 !py-1" onClick={() => add(i.id, 1)} aria-label="বাড়ান"><Plus size={14} /></button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t pt-4" style={{ borderColor: "rgba(0,0,0,.08)" }}>
        <span className="text-sm muted">সাব-টোটাল (COD)</span>
        <strong className="text-lg">{money(total)}</strong>
      </div>
      <p className="muted mt-2 text-xs">{brand} — ডেলিভারি চার্জ চেকআউটে যোগ হবে।</p>
    </div>
  );
}

/* --------------------------------------------------------------- quote */
function QuoteDemo() {
  const [area, setArea] = useState(1200);
  const [urgency, setUrgency] = useState(1);
  const base = 3500;
  const total = Math.round(base + area * 2.4 * urgency);
  return (
    <div className="card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><Calculator size={18} /> তাৎক্ষণিক কোট</h3>
      <label className="text-sm font-medium">সার্ভিস এরিয়া (sq/ft)</label>
      <input type="range" min={300} max={4000} step={100} value={area} onChange={(e) => setArea(+e.target.value)} className="mt-2 w-full" />
      <p className="muted mb-4 text-xs">{area} sq/ft</p>
      <label className="text-sm font-medium">জরুরি সার্ভিস</label>
      <div className="mt-2 flex gap-2">
        {[["স্বাভাবিক", 1], ["২৪ ঘণ্টায়", 1.25], ["এখনই", 1.5]].map(([label, f]) => (
          <button key={String(label)} onClick={() => setUrgency(f as number)}
            className={urgency === (f as number) ? "btn btn-primary !px-3 !py-2 text-xs" : "btn btn-outline !px-3 !py-2 text-xs"}>
            {label as string}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-xl p-3 tint">
        <p className="muted text-xs">আনুমানিক খরচ</p>
        <strong className="text-2xl">{money(total)}</strong>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- booking */
function BookingDemo() {
  const days = ["আজ", "কাল", "পরশু", "রবি", "সোম"];
  const slots = ["১০:০০", "১১:৩০", "২:০০", "৪:৩০", "৬:০০"];
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  return (
    <div className="card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><CalendarDays size={18} /> স্লট বুকিং</h3>
      <div className="mb-3 flex flex-wrap gap-2">
        {days.map((d, i) => (
          <button key={d} onClick={() => setDay(i)}
            className={day === i ? "btn btn-primary !px-3 !py-2 text-xs" : "btn btn-outline !px-3 !py-2 text-xs"}>{d}</button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {slots.map((s) => (
          <button key={s} onClick={() => setSlot(s)}
            className={slot === s ? "btn btn-accent !py-2 text-xs" : "btn btn-outline !py-2 text-xs"}>
            {s}
          </button>
        ))}
      </div>
      <p className="muted mt-3 text-xs">
        {slot ? `নির্বাচিত: ${days[day]}, ${slot} — কনফার্ম করতে ফর্ম পূরণ করুন।` : "একটি সময় বেছে নিন।"}
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------- emi */
function EmiDemo() {
  const [price, setPrice] = useState(6500000);
  const [down, setDown] = useState(20);
  const [years, setYears] = useState(10);
  const loan = price * (1 - down / 100);
  const rate = 0.09 / 12;
  const n = years * 12;
  const emi = Math.round((loan * rate) / (1 - Math.pow(1 + rate, -n)));
  return (
    <div className="card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><Calculator size={18} /> EMI ক্যালকুলেটর</h3>
      <label className="text-sm font-medium">ফ্ল্যাটের মূল্য</label>
      <input type="range" min={2000000} max={20000000} step={100000} value={price} onChange={(e) => setPrice(+e.target.value)} className="mt-2 w-full" />
      <p className="muted mb-3 text-xs">{money(price)}</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">ডাউন পেমেন্ট %</label>
          <input type="range" min={10} max={60} step={5} value={down} onChange={(e) => setDown(+e.target.value)} className="mt-2 w-full" />
          <p className="muted text-xs">{down}%</p>
        </div>
        <div>
          <label className="text-sm font-medium">মেয়াদ (বছর)</label>
          <input type="range" min={3} max={20} value={years} onChange={(e) => setYears(+e.target.value)} className="mt-2 w-full" />
          <p className="muted text-xs">{years} বছর</p>
        </div>
      </div>
      <div className="mt-3 rounded-xl p-3 tint">
        <p className="muted text-xs">মাসিক EMI (৯% সুদ)</p>
        <strong className="text-2xl">{money(emi)}</strong>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- kanban */
function KanbanDemo() {
  const cols = [
    { t: "নতুন লিড", items: ["রহিম ট্রেডার্স", "সিলেট ফুডস", "অর্ণব এন্টারপ্রাইজ"] },
    { t: "যোগাযোগ হয়েছে", items: ["মেঘনা গ্রুপ", "নীলিমা বুটিক"] },
    { t: "প্রস্তাব পাঠানো", items: ["ডেল্টা ক্লিনিক"] },
    { t: "ক্লোজড", items: ["পদ্মা স্টিল"] },
  ];
  return (
    <div className="card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><Inbox size={18} /> লিড পাইপলাইন (ইন্টারঅ্যাকটিভ)</h3>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cols.map((c) => (
          <div key={c.t} className="rounded-xl p-3 tint">
            <p className="mb-2 text-xs font-semibold">{c.t} <span className="muted">({c.items.length})</span></p>
            <ul className="space-y-2">
              {c.items.map((i) => (
                <li key={i} className="rounded-lg bg-white p-2 text-xs shadow-sm">{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="muted mt-3 text-xs">ডেমো ডেটা — আসল সিস্টেমে লিড মুভ, রিমাইন্ডার ও রিপোর্ট থাকে।</p>
    </div>
  );
}

/* -------------------------------------------------------------- filter */
function FilterDemo({ labels }: { labels: string[] }) {
  const [active, setActive] = useState(labels[0]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {labels.map((l) => (
          <button key={l} onClick={() => setActive(l)}
            className={active === l ? "btn btn-primary !px-3 !py-2 text-xs" : "btn btn-outline !px-3 !py-2 text-xs"}>
            {l}
          </button>
        ))}
      </div>
      <p className="muted text-xs">নির্বাচিত ক্যাটাগরি: <strong>{active}</strong> — নিচের তালিকা ফিল্টার হয়েছে (ডেমো)।</p>
    </div>
  );
}

/* --------------------------------------------------------------- form */
const schema = z.object({
  name: z.string().min(2, "নাম কমপক্ষে ২ অক্ষর"),
  phone: z.string().regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর দিন (১১ ডিজিট)"),
  message: z.string().max(500).optional(),
});

export function LeadForm({ slug, niche, compact = false }: { slug: string; niche: string; compact?: boolean }) {
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      phone: fd.get("phone"),
      message: fd.get("message") ?? "",
    });
    if (!parsed.success) {
      const map: Record<string, string> = {};
      for (const issue of parsed.error.issues) map[String(issue.path[0])] = issue.message;
      setErrors(map);
      setState("err");
      return;
    }
    setErrors({});
    setState("ok");
    // Phase 1 wiring: POST to /api/lead with { slug, ...parsed.data }.
    console.info("demo lead", { slug, niche, ...parsed.data });
  }

  if (state === "ok") {
    return (
      <div className="card p-6 text-center">
        <span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "var(--demo-primary)", color: "#fff" }}>
          <Check size={20} />
        </span>
        <p className="font-semibold">ধন্যবাদ! আপনার অনুরোধ গ্রহণ করা হয়েছে।</p>
        <p className="muted mt-1 text-sm">এই ফর্মটি ডেমো মোডে আছে — রেকর্ড হয়েছে {slug} ট্যাগে।</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-5" noValidate>
      <h3 className="mb-1 text-lg font-semibold">দ্রুত ইনকোয়ারি</h3>
      <p className="muted mb-4 text-xs">{niche} — আমরা ১ কর্মদিবসে যোগাযোগ করি।</p>
      <div className={compact ? "space-y-3" : "grid gap-3 sm:grid-cols-2"}>
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor={`n-${slug}`}>নাম</label>
          <input id={`n-${slug}`} name="name" className="field" placeholder="আপনার নাম" />
          {errors.name && <p className="mt-1 text-xs" style={{ color: "#b91c1c" }}>{errors.name}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium" htmlFor={`p-${slug}`}>মোবাইল</label>
          <input id={`p-${slug}`} name="phone" className="field" placeholder="01XXXXXXXXX" inputMode="numeric" />
          {errors.phone && <p className="mt-1 text-xs" style={{ color: "#b91c1c" }}>{errors.phone}</p>}
        </div>
      </div>
      <div className="mt-3">
        <label className="mb-1 block text-xs font-medium" htmlFor={`m-${slug}`}>প্রয়োজন</label>
        <textarea id={`m-${slug}`} name="message" rows={3} className="field" placeholder="সংক্ষেপে লিখুন…" />
      </div>
      <input type="hidden" name="demo" value={slug} />
      <button type="submit" className="btn btn-primary mt-4 w-full justify-center">অনুরোধ পাঠান</button>
      <p className="muted mt-2 text-[11px]">জমা দিয়ে আপনি শুধু এই ইনকোয়ারির জন্য যোগাযোগে সম্মতি দিচ্ছেন।</p>
    </form>
  );
}

/* ------------------------------------------------------------- switch */
export function Interactive({ variant, brand, labels }: { variant: Variant; brand?: string; labels?: string[] }) {
  switch (variant) {
    case "cart": return <CartDemo brand={brand ?? "দোকান"} />;
    case "quote": return <QuoteDemo />;
    case "booking":
    case "slots": return <BookingDemo />;
    case "emi": return <EmiDemo />;
    case "kanban": return <KanbanDemo />;
    default: return <FilterDemo labels={labels ?? ["সব", "জনপ্রিয়", "নতুন", "অফার"]} />;
  }
}
