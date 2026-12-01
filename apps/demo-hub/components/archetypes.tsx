import type { Demo } from "@/lib/types";
import { getCopy } from "@/lib/content";
import {
  DemoShell,
  Hero,
  FeatureGrid,
  Pricing,
  Testimonials,
  FAQ,
  TrustStrip,
  LeadSection,
  Interactive,
} from "./kit";

/* Generic list block: products / menu / batches / properties / articles */
function ListBlock({
  title,
  sub,
  items,
}: {
  title: string;
  sub?: string;
  items: { t: string; d: string; m?: string }[];
}) {
  return (
    <section className="py-12">
      <div className="wrap">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">{title}</h2>
            {sub && <p className="muted mt-1 text-sm">{sub}</p>}
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <article key={i.t} className="card p-5">
              <h3 className="font-semibold">{i.t}</h3>
              <p className="muted mt-1 text-sm">{i.d}</p>
              {i.m && <p className="mt-3 text-lg font-bold" style={{ color: "var(--demo-primary)" }}>{i.m}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro({ paras }: { paras: string[] }) {
  return (
    <section className="py-10">
      <div className="wrap max-w-3xl">
        {paras.map((p, i) => (
          <p key={i} className={i === 0 ? "text-[15px] leading-relaxed" : "muted mt-4 text-[15px] leading-relaxed"}>{p}</p>
        ))}
      </div>
    </section>
  );
}

const BRAND_PRODUCTS = [
  { t: "প্রিমিয়াম কালেকশন", d: "হাতে বাছাই করা নতুন ডিজাইন, সীমিত স্টক।", m: "৳ ২,৪৫০" },
  { t: "বেস্ট সেলার", d: "সবচেয়ে বেশি অর্ডার হওয়া আইটেম, সব সাইজে পাওয়া যায়।", m: "৳ ১,৮৯০" },
  { t: "ইকোনমি প্যাক", d: "দুই পিসের কম্বো, ফ্রি ডেলিভারি সহ।", m: "৳ ২,৯৯০" },
];

const SERVICES = [
  { t: "ইনস্পেকশন ও ডায়াগনসিস", d: "সমস্যার প্রকৃত কারণ খুঁজে বের করা হয়, অনুমান নয়।", m: "ফ্রি" },
  { t: "স্ট্যান্ডার্ড সার্ভিস", d: "প্রয়োজনীয় সামগ্রী ও শ্রম অন্তর্ভুক্ত।", m: "৳ ৪,৫০০" },
  { t: "বার্ষিক কন্ট্রাক্ট", d: "বছরে ৪ বার প্রতিরোধমূলক ভিজিট।", m: "৳ ১২,০০০/বছর" },
];

const MENU = [
  { t: "সিগনেচার ডিশ", d: "দোকানের সবচেয়ে জনপ্রিয় পদ, প্রতিদিন তাজা।", m: "৳ ৩২০" },
  { t: "ফ্যামিলি প্ল্যাটার", d: "৪ জনের জন্য যথেষ্ট, সালাদ ও পানীয় সহ।", m: "৳ ৯৫০" },
  { t: "ডেজার্ট", d: "ঘরে বানানো মিষ্টান্ন, দিনে সীমিত।", m: "৳ ১২০" },
];

const BATCHES = [
  { t: "সকালের ব্যাচ", d: "শনি–বৃহস্পতি, সকাল ৮টা–১০টা।", m: "১৮ আসন বাকি" },
  { t: "বিকেলের ব্যাচ", d: "শনি–বৃহস্পতি, বিকেল ৫টা–৭টা।", m: "৭ আসন বাকি" },
  { t: "অনলাইন ব্যাচ", d: "সপ্তাহে ৩ দিন লাইভ ক্লাস, রেকর্ডিং সহ।", m: "ভর্তি চলছে" },
];

const DEPARTMENTS = [
  { t: "মেডিসিন", d: "জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ চিকিৎসা।", m: "প্রতিদিন" },
  { t: "ডেন্টাল", d: "দাঁতের ব্যথা, স্কেলিং ও রুট ক্যানেল।", m: "শনি–বুধ" },
  { t: "ডায়াগনস্টিক", d: "রক্ত, আল্ট্রাসনো ও এক্স-রে সুবিধা।", m: "সকাল ৭টা থেকে" },
];

const PROPERTIES = [
  { t: "রেডি ফ্ল্যাট — ১,২৫০ sq/ft", d: "৩ বেড, ৩ বাথ, বারান্দা ও কার পার্কিং।", m: "৳ ৯৫ লক্ষ" },
  { t: "আন্ডার কনস্ট্রাকশন — ১,৬০০ sq/ft", d: "৪ বেড, ছাদ বাগান, ২০২৭ সালে হস্তান্তর।", m: "৳ ১.২৫ কোটি" },
  { t: "কমার্শিয়াল স্পেস", d: "মেইন রোডে ৮০০ sq/ft, রেডি ফর শোরুম।", m: "৳ ৩৫,০০০/মাস" },
];

const ARTICLES = [
  { t: "শহরে বাড়ি ভাড়ার আগে যা যাচাই করবেন", d: "দলিল, পানি, বিদ্যুৎ ও প্রতিবেশী — ৭টি পয়েন্টের চেকলিস্ট।", m: "৫ মিনিট পড়া" },
  { t: "ছোট ব্যবসার জন্য অনলাইন উপস্থিতি কেন দরকার", d: "লোকাল সার্চে গ্রাহক কীভাবে ব্যবসা খুঁজে পান — বাস্তব তথ্য।", m: "৪ মিনিট পড়া" },
  { t: "ডিজিটাল পেমেন্ট নিরাপদ রাখার ৫টি নিয়ম", d: "OTP শেয়ার না করা থেকে শুরু করে ছোট ছোট অভ্যাস।", m: "৬ মিনিট পড়া" },
];

export function ArchetypePage({ demo }: { demo: Demo }) {
  const c = getCopy(demo);
  const heroImage = `/demos/${demo.slug}/hero.webp`;

  const shell = (children: React.ReactNode) => <DemoShell demo={demo}>{children}</DemoShell>;

  switch (demo.archetype) {
    case "A1":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <ListBlock title="জনপ্রিয় পণ্য" sub="স্টক অনুযায়ী দাম ও ভ্যারিয়েন্ট আপডেট হয়" items={BRAND_PRODUCTS} />
          <section className="tint py-12">
            <div className="wrap grid gap-6 md:grid-cols-2">
              <Interactive variant="cart" brand={demo.brand} />
              <div>
                <h2 className="text-2xl font-bold">অর্ডার করুন ৩ ধাপে</h2>
                <ol className="muted mt-4 space-y-3 text-sm">
                  <li><strong>১.</strong> পণ্য বেছে নিন ও কার্টে যোগ করুন</li>
                  <li><strong>২.</strong> নাম, মোবাইল ও ঠিকানা দিন</li>
                  <li><strong>৩.</strong> ডেলিভারির সময় ক্যাশ পরিশোধ করুন</li>
                </ol>
                <Interactive variant="filter" labels={["সব", "নতুন", "বেস্ট সেলার", "অফার"]} />
              </div>
            </div>
          </section>
          <FeatureGrid items={c.features} />
          <Pricing tiers={c.tiers} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} />
        </>,
      );

    case "A2":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <ListBlock title="সেবা ও চার্জ" sub="প্রতিটি কাজের লিখিত ওয়ারেন্টি" items={SERVICES} />
          <section className="tint py-12">
            <div className="wrap grid gap-6 md:grid-cols-2">
              <Interactive variant="quote" />
              <Interactive variant="booking" />
            </div>
          </section>
          <FeatureGrid items={c.features} />
          <Pricing tiers={c.tiers} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} />
        </>,
      );

    case "A3":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <ListBlock title="আজকের মেনু" sub="দাম ও উপকরণ প্রতিদিন আপডেট হয়" items={MENU} />
          <section className="tint py-12">
            <div className="wrap grid gap-6 md:grid-cols-2">
              <Interactive variant="booking" />
              <Interactive variant="menu" labels={["সব", "ভাত ও কারি", "স্নাকস", "ডেজার্ট"]} />
            </div>
          </section>
          <FeatureGrid items={c.features} />
          <Pricing tiers={c.tiers} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} />
        </>,
      );

    case "A4":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <ListBlock title="চলমান ব্যাচ" sub="আসন সীমিত, আগে ভর্তি হলে সুবিধা" items={BATCHES} />
          <section className="tint py-12">
            <div className="wrap grid gap-6 md:grid-cols-2">
              <Interactive variant="enroll" labels={["সব ব্যাচ", "সকাল", "বিকেল", "অনলাইন"]} />
              <Interactive variant="booking" />
            </div>
          </section>
          <FeatureGrid items={c.features} />
          <Pricing tiers={c.tiers} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} heading="ভর্তি ও ফি সম্পর্কে জানতে চান?" />
        </>,
      );

    case "A5":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <ListBlock title="বিভাগ ও সময়সূচি" sub="ডাক্তারদের লাইভ শিডিউল" items={DEPARTMENTS} />
          <section className="tint py-12">
            <div className="wrap grid gap-6 md:grid-cols-2">
              <Interactive variant="slots" />
              <Interactive variant="filter" labels={["মেডিসিন", "ডেন্টাল", "ডায়াগনস্টিক", "শিশু"]} />
            </div>
          </section>
          <FeatureGrid items={c.features} />
          <Pricing tiers={c.tiers} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} heading="সিরিয়াল নিতে তথ্য দিন" />
        </>,
      );

    case "A6":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <ListBlock title="উপলব্ধ প্রজেক্ট" sub="দাম ও কিস্তি পরিকল্পনা সহ" items={PROPERTIES} />
          <section className="tint py-12">
            <div className="wrap grid gap-6 md:grid-cols-2">
              <Interactive variant="emi" />
              <Interactive variant="filter" labels={["সব", "২ বেড", "৩ বেড", "কমার্শিয়াল"]} />
            </div>
          </section>
          <FeatureGrid items={c.features} />
          <Pricing tiers={c.tiers} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} heading="সাইট ভিজিট বুক করুন" />
        </>,
      );

    case "A7":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <Intro paras={c.intro} />
          <FeatureGrid items={c.features} />
          <section className="tint py-12">
            <div className="wrap grid gap-6 md:grid-cols-2">
              <Interactive variant="rfq" labels={["সব সার্ভিস", "প্রোডাকশন", "রপ্তানি", "কনসালটিং"]} />
              <Interactive variant="booking" />
            </div>
          </section>
          <Pricing tiers={c.tiers} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} heading="আপনার প্রতিষ্ঠানের প্রয়োজনে যোগাযোগ করুন" />
        </>,
      );

    case "A8":
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <section className="py-10">
            <div className="wrap grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Interactive variant="kanban" />
              </div>
              <Interactive variant="filter" labels={["এই মাস", "গত মাস", "কোয়ার্টার", "বছর"]} />
            </div>
          </section>
          <FeatureGrid items={c.features} />
          <Pricing tiers={c.tiers} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} heading="কাস্টম সিস্টেমের জন্য কথা বলুন" />
        </>,
      );

    default:
      return shell(
        <>
          <Hero demo={demo} title={c.title} subtitle={c.subtitle} bullets={c.bullets} image={heroImage} />
          <TrustStrip />
          <section className="py-8">
            <div className="wrap">
              <Interactive variant="search" labels={["সব", "খবর", "টেকনোলজি", "বাজার", "লাইফস্টাইল"]} />
            </div>
          </section>
          <ListBlock title="সাম্প্রতিক লেখা" sub="নতুন লেখা প্রতি সপ্তাহে" items={ARTICLES} />
          <FeatureGrid items={c.features} />
          <Intro paras={c.intro} />
          <Testimonials items={c.testimonials} />
          <FAQ items={c.faq} />
          <LeadSection demo={demo} heading="নিউজলেটারে যোগ দিন" />
        </>,
      );
  }
}
