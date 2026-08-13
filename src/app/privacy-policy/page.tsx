import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import MarketingShell from "@/components/MarketingShell";

export const metadata: Metadata = { title: "Privacy Policy | MYNE Superfoods" };

export default function PrivacyPolicyPage() {
  return (
    <MarketingShell>
      <LegalPage eyebrow="Legal" title="Privacy policy" intro="This page explains the information MYNE Superfoods may collect through this website and how we use it to respond to enquiries and manage launch interest." sections={[
        { title: "Information we collect", body: "When you join a waitlist or contact us, you may provide your name, email address, flavour preference, and message. We only request information needed to support the relevant website flow." },
        { title: "How we use information", body: "We may use submitted information to share launch updates, respond to support requests, improve the website, and understand interest in our products. We do not display phone numbers or sell personal information." },
        { title: "Storage and retention", body: "The current prototype stores waitlist entries locally in the browser. Before launch, MYNE should connect this form to an approved email or CRM provider and publish the final retention details here." },
        { title: "Contact", body: "For privacy questions, email support@mynesuperfoods.com." },
      ]} />
    </MarketingShell>
  );
}
