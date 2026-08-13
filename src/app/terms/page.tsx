import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = { title: "Terms of Service | MYNE Superfoods" };

export default function TermsPage() {
  return (
    <MarketingShell>
      <LegalPage eyebrow="Legal" title="Terms of service" intro="These general terms describe the intended use of the MYNE Superfoods website and its launch, support, and informational flows." sections={[
        { title: "Website use", body: "Please use this website lawfully and provide accurate information when joining a waitlist or sending an enquiry. Website content is provided for general brand and product information." },
        { title: "Product information", body: "Product details, availability, launch timing, and promotional offers may change before public release. Always review the final product packaging and official instructions before use." },
        { title: "Launch reservations", body: "Joining the VIP list expresses interest in the first batch; it is not a completed purchase or a guarantee of availability. Final ordering terms will be shared when products launch." },
        { title: "Contact", body: "For questions about these terms, email support@mynesuperfoods.com." },
      ]} />
    </MarketingShell>
  );
}
