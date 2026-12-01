import type { Metadata } from "next";
import { Hind_Siliguri, Noto_Sans_Bengali, Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind" });
const noto = Noto_Sans_Bengali({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-noto" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  metadataBase: new URL("https://mainuddin.com.bd"),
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
