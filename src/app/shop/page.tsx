import type { Metadata } from "next";
import { ShopExperience } from "@/components/BriefAlignedRouteScenes";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = {
  title: "Shop MYNE Superfoods | Coming Soon",
  description: "Meet MYNE Rich Mocha and Roasted Hazelnut instant mushroom coffee blends, explore ingredients, and see how simple they are to prepare.",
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
