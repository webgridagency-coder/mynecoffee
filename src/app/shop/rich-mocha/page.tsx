import type { Metadata } from "next";
import MarketingShell from "@/components/MarketingShell";
import ProductDetailPage from "@/components/ProductDetailPage";

export const metadata: Metadata = {
  title: "Rich Mocha | MYNE Superfoods",
  description:
    "Deep Belgian cocoa paired with bold 100% Arabica coffee, fortified with Turkey Tail, Lion's Mane, and Cordyceps extracts for sustained vitality and zero acidity.",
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
