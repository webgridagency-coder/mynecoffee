import type { Metadata } from "next";
import { BenefitsExperience } from "@/components/BriefAlignedRouteScenes";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = {
  title: "Benefits | MYNE Superfoods",
  description: "Discover how MYNE is designed to support everyday digestion, focus, mental alertness, and steady energy.",
};

export default function BenefitsPage() {
  return (
    <MarketingShell>
      <main>
        <BenefitsExperience />
      </main>
    </MarketingShell>
  );
}
