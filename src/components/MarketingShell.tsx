import React from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { WaitlistProvider } from "@/components/WaitlistContext";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export default function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <WaitlistProvider>
      <div className="min-h-screen bg-[#F4EEE5] text-[#27140C]">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloatingButton />
      </div>
    </WaitlistProvider>
  );
}
