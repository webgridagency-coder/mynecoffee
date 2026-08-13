import type { Metadata } from "next";
import MarketingShell from "@/components/MarketingShell";
import ProductDetailPage from "@/components/ProductDetailPage";

export const metadata: Metadata = {
  title: "Roasted Hazelnut | MYNE Superfoods",
  description:
    "Smooth, aromatic roasted hazelnut notes paired with rich 100% Arabica coffee, enriched with dual-extracted Turkey Tail, Lion's Mane, and Cordyceps extracts.",
};

export default function RoastedHazelnutPage() {
  return (
    <MarketingShell>
      <main className="overflow-x-hidden">
        <ProductDetailPage productSlug="roasted-hazelnut" />
      </main>
    </MarketingShell>
  );
}
