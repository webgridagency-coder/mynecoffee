import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = { title: "Refund Policy | MYNE Superfoods" };

export default function RefundsPage() {
  return (
    <MarketingShell>
      <LegalPage eyebrow="Legal" title="Refund policy" intro="MYNE Superfoods is currently preparing for launch. The final purchase, delivery, and refund terms will be published here before orders open." sections={[
        { title: "Before launch", body: "The current VIP waitlist is an interest-capture flow and does not charge your card or create an order. There is nothing to refund when you join the list." },
        { title: "After launch", body: "When products become available, the final refund window, eligibility requirements, and return process will be clearly displayed at checkout and on this page." },
        { title: "Support", body: "For a question about a future order or refund, email support@mynesuperfoods.com with your order details." },
      ]} />
    </MarketingShell>
  );
}
