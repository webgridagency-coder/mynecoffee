import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import MarketingShell from "@/components/MarketingShell";
import PageIntro from "@/components/PageIntro";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact MYNE Superfoods",
  description: "Contact the MYNE Superfoods team for product, launch, support, and partnership enquiries.",
};

export default function ContactPage() {
  return (
    <MarketingShell>
      <main>
        <PageIntro eyebrow="We’re here to help" title={<>Say hello to MYNE.</>} description="For product questions, launch updates, or partnership enquiries, send us a note and our team will get back to you." />
        <ScrollReveal><ContactForm /></ScrollReveal>
      </main>
    </MarketingShell>
  );
}
