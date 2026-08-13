import EditorialHomeSections from "@/components/EditorialHomeSections";
import HeroSection from "@/components/HeroSection";
import MarketingShell from "@/components/MarketingShell";

export default function HomePage() {
  return (
    <MarketingShell>
      <main className="overflow-x-hidden">
        <HeroSection />
        <EditorialHomeSections />
      </main>
    </MarketingShell>
  );
}
