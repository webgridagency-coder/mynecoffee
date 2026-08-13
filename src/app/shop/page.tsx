import type { Metadata } from "next";
import { ShopExperience } from "@/components/EditorialRouteScenes";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = {
  title: "Shop MYNE Superfoods | Coming Soon",
  description: "Explore the Rich Mocha and Roasted Hazelnut MYNE Superfoods functional coffee blends and join the first-batch VIP waitlist.",
};

export default function ShopPage() {
  return (
    <MarketingShell>
      <main>
        <ShopExperience />
      </main>
    </MarketingShell>
  );
}
