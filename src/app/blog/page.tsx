import type { Metadata } from "next";
import { JournalExperience } from "@/components/EditorialRouteScenes";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = {
  title: "The MYNE Journal | Functional Coffee & Wellness",
  description: "A practical journal about functional coffee, mushroom extracts, and small rituals for better mornings.",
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
