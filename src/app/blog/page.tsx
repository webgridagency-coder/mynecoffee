import type { Metadata } from "next";
import { JournalExperience } from "@/components/BriefAlignedRouteScenes";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = {
  title: "The MYNE Journal | Functional Coffee & Wellness",
  description: "Simple answers about digestion, focus, energy, functional mushrooms, and the making of MYNE.",
};

export default function BlogPage() {
  return (
    <MarketingShell>
      <main>
        <JournalExperience />
      </main>
    </MarketingShell>
  );
}
