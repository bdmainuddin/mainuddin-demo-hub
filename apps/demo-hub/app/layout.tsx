import type { Metadata } from "next";
import { Hind_Siliguri, Noto_Sans_Bengali, Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

// Only the two default families are preloaded; alternates load on demand —
// five preloaded Bengali faces pushed LCP past 4s in Lighthouse.
const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "600"], variable: "--font-hind", display: "swap" });
const noto = Noto_Sans_Bengali({ subsets: ["bengali", "latin"], weight: ["400", "600"], variable: "--font-noto", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-inter", display: "swap", preload: false });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600"], variable: "--font-jakarta", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600"], variable: "--font-playfair", display: "swap", preload: false });

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://mainuddin.com.bd");

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "ডেমো গ্যালারি — Mohammed Main Uddin",
    template: "%s | ডেমো গ্যালারি",
  },
  description:
    "বাংলাদেশি ব্যবসার জন্য তৈরি ১০০টি ওয়েবসাইট ডেমো — ই-কমার্স, ক্লিনিক, শিক্ষা, রিয়েল এস্টেট, বুকিং ও কাস্টম সফটওয়্যার।",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${hind.variable} ${noto.variable} ${inter.variable} ${jakarta.variable} ${playfair.variable}`}>
      <body style={{ ["--font-body" as string]: "var(--font-hind)", ["--font-display" as string]: "var(--font-jakarta)" }}>
        {children}
      </body>
    </html>
  );
}
