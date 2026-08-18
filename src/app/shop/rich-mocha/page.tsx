import type { Metadata } from "next";
import MarketingShell from "@/components/MarketingShell";
import ProductDetailPage from "@/components/ProductDetailPage";

export const metadata: Metadata = {
  title: "Rich Mocha | MYNE Superfoods",
  description:
    "A rich mocha experience pairing deep cocoa character with smooth Arabica coffee and MYNE's functional mushroom blend.",
};

export default function RichMochaPage() {
  return (
    <MarketingShell>
      <main className="overflow-x-hidden">
        <ProductDetailPage productSlug="rich-mocha" />
      </main>
    </MarketingShell>
  );
}
