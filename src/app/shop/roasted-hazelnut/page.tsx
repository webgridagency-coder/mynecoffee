import type { Metadata } from "next";
import MarketingShell from "@/components/MarketingShell";
import ProductDetailPage from "@/components/ProductDetailPage";

export const metadata: Metadata = {
  title: "Roasted Hazelnut | MYNE Superfoods",
  description:
    "A comforting hazelnut experience with warm roasted-nut flavour, smooth Arabica coffee, and MYNE's functional mushroom blend.",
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
