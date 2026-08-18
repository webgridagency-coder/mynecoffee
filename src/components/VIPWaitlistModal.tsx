"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  X,
} from "lucide-react";

interface VIPWaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultFlavor?: "mocha" | "hazelnut" | "both";
}

type Interest = "digestion" | "focus" | "energy" | "all";
type Step = "details" | "reservation";

export default function VIPWaitlistModal({
  isOpen,
  onClose,
  defaultFlavor = "both",
}: VIPWaitlistModalProps) {
  const [step, setStep] = useState<Step>("details");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<Interest>("all");
  const [flavor, setFlavor] = useState<"mocha" | "hazelnut" | "both">(defaultFlavor);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "whatsapp" | "card">("upi");

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const waitlist = JSON.parse(localStorage.getItem("myne_early_access") || "[]");
      waitlist.push({
        name,
        mobile,
        email,
        interest,
        flavorPreference: defaultFlavor,
        date: new Date().toISOString(),
      });
      localStorage.setItem("myne_early_access", JSON.stringify(waitlist));
    } catch {
      // The confirmation still works when browser storage is unavailable.
    }

    setStep("reservation");
  };

  const handleClose = () => {
    setStep("details");
    onClose();
  };

  const handleReservation = (event: React.FormEvent) => {
    event.preventDefault();
    confetti({
      particleCount: 90,
      spread: 72,
      origin: { y: 0.62 },
      colors: ["#C57D4C", "#D89B52", "#3D1F14", "#456254", "#FAF6F0"],
    });
  };

  const interests: Array<[Interest, string]> = [
    ["digestion", "Better digestion"],
    ["focus", "Better focus"],
    ["energy", "Steady energy"],
    ["all", "All three"],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md animate-in fade-in duration-300 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="MYNE early access modal"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#3D1F14]/20 bg-[#FAF6F0] text-[#27140C] shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="h-2 w-full bg-gradient-to-r from-[#C57D4C] via-[#D89B52] to-[#3D1F14]" />
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 rounded-full p-2 text-[#3D1F14]/60 transition hover:bg-[#3D1F14]/10 hover:text-[#3D1F14]"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6 sm:p-8">
          {step === "details" ? (
            <>
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#C57D4C]/30 bg-[#C57D4C]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#3D1F14]">
                <Sparkles className="h-3.5 w-3.5 text-[#C57D4C]" />
                Launching soon in India
              </div>
              <h2 className="font-outfit text-3xl font-black uppercase leading-tight tracking-tight text-[#27140C] sm:text-4xl">
                Be one of the first to
                <span className="block text-[#C57D4C]">try MYNE.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C3222]">
                Share your details to be among the first to know when MYNE is ready and reserve access to the first batch.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="early-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D1F14]">First name</label>
                  <input id="early-name" value={name} onChange={(event) => setName(event.target.value)} required placeholder="Your first name" className="w-full rounded-xl border border-[#3D1F14]/20 bg-white px-4 py-3 text-sm font-medium outline-none transition placeholder:text-[#3D1F14]/40 focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20" />
                </div>
                <div>
                  <label htmlFor="early-mobile" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D1F14]">Mobile number</label>
                  <input id="early-mobile" type="tel" value={mobile} onChange={(event) => setMobile(event.target.value)} required placeholder="Your mobile number" className="w-full rounded-xl border border-[#3D1F14]/20 bg-white px-4 py-3 text-sm font-medium outline-none transition placeholder:text-[#3D1F14]/40 focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20" />
                </div>
                <div>
                  <label htmlFor="early-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3D1F14]">Email address</label>
                  <input id="early-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="you@example.com" className="w-full rounded-xl border border-[#3D1F14]/20 bg-white px-4 py-3 text-sm font-medium outline-none transition placeholder:text-[#3D1F14]/40 focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20" />
                </div>

                <fieldset>
                  <legend className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#3D1F14]">What are you most interested in?</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {interests.map(([value, label]) => (
                      <button key={value} type="button" onClick={() => setInterest(value)} className={`flex items-center justify-between rounded-xl border px-3 py-3 text-left text-xs font-bold transition ${interest === value ? "border-[#3D1F14] bg-[#3D1F14] text-white shadow-md" : "border-[#3D1F14]/20 bg-white text-[#3D1F14] hover:border-[#C57D4C]"}`}>
                        <span>{label}</span>{interest === value && <Check className="h-4 w-4 text-[#D89B52]" />}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl border border-[#D89B52]/40 bg-[#27140C] py-4 text-sm font-black uppercase tracking-widest text-[#FAF6F0] shadow-xl shadow-[#27140C]/25 transition hover:bg-[#3D1F14]">
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4 text-[#D89B52] transition-transform group-hover:translate-x-1" />
                </button>
              </form>
              <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C3222]/65">Step 1 of 2 · First-batch access</p>
            </>
          ) : (
            <form onSubmit={handleReservation}>
              <div className="mb-5 flex items-center justify-between">
                <button type="button" onClick={() => setStep("details")} className="inline-flex items-center gap-2 text-sm font-bold text-[#5C3222] transition hover:text-[#27140C]"><ArrowLeft className="h-4 w-4" /> Back</button>
                <span className="rounded-full border border-[#456254]/35 bg-[#456254]/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#456254]">Step 2 of 2 · Lock discount</span>
              </div>
              <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-[#C57D4C]/30 bg-[#C57D4C]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#3D1F14]"><Sparkles className="h-3.5 w-3.5 text-[#C57D4C]" /> Limited launch allocation</div>
              <h2 className="font-outfit text-3xl font-black uppercase leading-[0.9] tracking-tight text-[#27140C] sm:text-5xl">Unlock 20% off <span className="block text-[#C57D4C]">first batch reservation.</span></h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C3222]">Reserve your first-batch allocation with a ₹99 refundable token. Your token is adjusted in the final invoice.</p>

              <div className="mt-6 rounded-2xl border border-[#3D1F14]/15 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#3D1F14]/10 pb-4 text-sm"><span className="font-bold text-[#5C3222]">Selected blend</span><strong className="font-outfit text-right text-base uppercase text-[#27140C]">{flavor === "mocha" ? "Rich Mocha" : flavor === "hazelnut" ? "Roasted Hazelnut" : "Twin Pack"}</strong></div>
                <div className="mt-4 flex items-center justify-between text-sm"><span className="text-[#5C3222]">First-batch reservation</span><strong className="font-outfit text-xl text-[#27140C]">₹99</strong></div>
                <p className="mt-2 text-xs text-[#456254]">100% refundable · adjusted in final invoice</p>
              </div>

              <fieldset className="mt-6"><legend className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#3D1F14]">Choose your launch blend</legend><div className="grid grid-cols-3 gap-2">{([["mocha", "Mocha", "Deep cocoa"], ["hazelnut", "Hazelnut", "Warm roast"], ["both", "Twin pack", "Both blends"]] as const).map(([value, label, copy]) => <button key={value} type="button" onClick={() => setFlavor(value)} className={`rounded-xl border px-2 py-3 text-center transition ${flavor === value ? "border-[#3D1F14] bg-[#3D1F14] text-white shadow-md" : "border-[#3D1F14]/20 bg-white text-[#3D1F14] hover:border-[#C57D4C]"}`}><span className="block text-xs font-black uppercase">{label}</span><span className={`mt-1 block text-[10px] ${flavor === value ? "text-white/70" : "text-[#5C3222]/70"}`}>{copy}</span></button>)}</div></fieldset>

              <fieldset className="mt-6"><legend className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#3D1F14]">Select payment method</legend><div className="grid grid-cols-3 gap-2">{([["upi", "UPI / QR"], ["whatsapp", "WhatsApp"], ["card", "Card / Net"]] as const).map(([value, label]) => <button key={value} type="button" onClick={() => setPaymentMethod(value)} className={`rounded-xl border px-2 py-4 text-xs font-black uppercase transition ${paymentMethod === value ? "border-[#3D1F14] bg-[#3D1F14] text-white shadow-md" : "border-[#3D1F14]/20 bg-white text-[#3D1F14] hover:border-[#C57D4C]"}`}>{label}</button>)}</div></fieldset>

              <button type="submit" className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#D89B52]/40 bg-[#27140C] py-4 text-sm font-black uppercase tracking-widest text-[#FAF6F0] shadow-xl shadow-[#27140C]/25 transition hover:bg-[#3D1F14]"><span>Pay ₹99 & lock 20% off</span><ArrowRight className="h-4 w-4 text-[#D89B52] transition-transform group-hover:translate-x-1" /></button>
              <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5C3222]/65">Secure reservation · Refundable token</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
