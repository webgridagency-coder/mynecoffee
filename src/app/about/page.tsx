import type { Metadata } from "next";
import AboutExperience from "@/components/AboutExperience";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = {
  title: "About MYNE Superfoods | Our Story & Philosophy",
  description:
    "Discover the story behind MYNE Superfoods. How we merged 100% specialty Arabica coffee with high-potency Turkey Tail, Lion's Mane, and Cordyceps extracts for zero bloat, zero crash, and pure daily focus.",
};

export default function AboutPage() {
  return (
    <MarketingShell>
      <main className="overflow-x-hidden">
        <AboutExperience />
      </main>
    </MarketingShell>
  );
}

