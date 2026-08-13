import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "MYNE Superfoods | No Bloat. No Crash. Pure Daily Splash.",
  description:
    "100% Arabica instant coffee infused with high-potency Lion's Mane, Turkey Tail, and Cordyceps extracts for sustained energy, sharp mental clarity, and zero bloating.",
  keywords: [
    "mushroom coffee",
    "lion's mane coffee",
    "turkey tail extract",
    "cordyceps energy",
    "low acidity coffee",
    "functional superfoods",
    "no bloat coffee",
    "clean caffeine",
  ],
  icons: {
    icon: "/images/icon png.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable} ${caveat.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F4EEE5] text-[#27140C] antialiased selection:bg-[#C57D4C] selection:text-white flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
