import type { Metadata } from "next";
import { BenefitsExperience } from "@/components/EditorialRouteScenes";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = {
  title: "Benefits | MYNE Superfoods",
  description: "Explore the gut, focus, and steady-energy roles of MYNE Superfoods’ Turkey Tail, Lion’s Mane, and Cordyceps blend.",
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
