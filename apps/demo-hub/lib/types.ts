export type Archetype = "A1" | "A2" | "A3" | "A4" | "A5" | "A6" | "A7" | "A8" | "A9";

export type DemoTheme = {
  id: string;
  primary: string;
  accent: string;
  surface: string;
  ink: string;
  font: { id: string; body: string; display: string };
};

export type Demo = {
  id: number;
  slug: string;
  nameBn: string;
  nameEn: string;
  archetype: Archetype;
  category: string;
  tier: 1 | 2 | 3;
  brand: string;
  city: string;
  keywords: string;
  theme: DemoTheme;
  hero: "split" | "centered" | "bento";
  interactive: string[];
  status: "pending" | "done";
  demoUrl: string;
};

export const CATEGORY_LABEL: Record<string, string> = {
  ecommerce: "ই-কমার্স ও COD",
  "local-service": "লোকাল সার্ভিস",
  "food-travel": "খাদ্য, হোটেল ও ট্রাভেল",
  education: "শিক্ষা",
  health: "স্বাস্থ্য",
  "real-estate": "রিয়েল এস্টেট",
  corporate: "কর্পোরেট ও এনজিও",
  "booking-system": "বুকিং সিস্টেম",
  software: "সফটওয়্যার",
  content: "পোর্টফোলিও ও কনটেন্ট",
};
