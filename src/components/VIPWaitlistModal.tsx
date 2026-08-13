"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  X,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Coffee,
  CreditCard,
  Lock,
  QrCode,
  Smartphone,
  ArrowLeft,
  Check,
} from "lucide-react";

interface VIPWaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultFlavor?: "mocha" | "hazelnut" | "both";
}

export default function VIPWaitlistModal({
  isOpen,
  onClose,
  defaultFlavor = "both",
}: VIPWaitlistModalProps) {
  const [step, setStep] = useState<"form" | "payment" | "confirmed">("form");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [flavorPreference, setFlavorPreference] = useState<"mocha" | "hazelnut" | "both">(defaultFlavor);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "whatsapp">("upi");
  const [isProcessingPay, setIsProcessingPay] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  // Pricing calculation
  const isTwin = flavorPreference === "both";
  const regularPrice = isTwin ? 1899 : 999;
  const discountedPrice = isTwin ? 1519 : 799;
  const savings = regularPrice - discountedPrice;
  const tokenAmount = 99; // ₹99 refundable reservation token

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    // Transition to the Payment step
    setStep("payment");

    // Save initial lead to localStorage
    try {
      const waitlist = JSON.parse(localStorage.getItem("myne_vip_waitlist") || "[]");
      waitlist.push({
        name,
        email,
        flavorPreference,
        status: "payment_pending",
        date: new Date().toISOString(),
      });
      localStorage.setItem("myne_vip_waitlist", JSON.stringify(waitlist));
    } catch {
      // ignore
    }
  };

  const handlePayment = () => {
    setIsProcessingPay(true);

    setTimeout(() => {
      setIsProcessingPay(false);
      setStep("confirmed");

      // Trigger celebratory confetti burst
      confetti({
        particleCount: 130,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#C57D4C", "#D89B52", "#3D1F14", "#456254", "#FAF6F0"],
      });

      // Update status in localStorage
      try {
        const waitlist = JSON.parse(localStorage.getItem("myne_vip_waitlist") || "[]");
        if (waitlist.length > 0) {
          waitlist[waitlist.length - 1].status = "paid_token_reserved";
          waitlist[waitlist.length - 1].tokenPaid = tokenAmount;
        }
        localStorage.setItem("myne_vip_waitlist", JSON.stringify(waitlist));
      } catch {
        // ignore
      }
    }, 1200);
  };

  const copyVoucher = () => {
    navigator.clipboard.writeText("VIPMYNE20");
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleClose = () => {
    setStep("form");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-label="MYNE VIP reservation modal"
    >
      <div
        className="relative w-full max-w-lg bg-[#FAF6F0] rounded-3xl shadow-2xl border border-[#3D1F14]/20 overflow-hidden text-[#27140C] animate-in zoom-in-95 duration-300 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top decorative accent bar */}
        <div className="h-2 w-full bg-gradient-to-r from-[#C57D4C] via-[#D89B52] to-[#3D1F14]" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#3D1F14]/60 hover:text-[#3D1F14] hover:bg-[#3D1F14]/10 transition-colors cursor-pointer z-10"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {/* ========================================================================= */}
          {/* ── STEP 1: INITIAL REGISTRATION FORM ─────────────────────────────────── */}
          {/* ========================================================================= */}
          {step === "form" && (
            <>
              {/* Header Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C57D4C]/15 border border-[#C57D4C]/30 text-[#3D1F14] text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#C57D4C]" />
                <span>Limited Launch Allocation</span>
              </div>

              {/* Title & Value Prop */}
              <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight text-[#27140C] leading-tight">
                Unlock 20% Off <br />
                <span className="text-[#C57D4C]">First Batch Reservation</span>
              </h3>

              <p className="mt-2 text-sm text-[#5C3222] leading-relaxed">
                Be the first to experience zero-bloat, jitter-free functional Arabica coffee infused with Turkey Tail, Lion&apos;s Mane, and Cordyceps.
              </p>

              {/* Form */}
              <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D1F14] mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3D1F14]/20 focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20 outline-none text-sm text-[#27140C] transition-all placeholder:text-[#3D1F14]/40 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D1F14] mb-1.5">
                    Email Address (For VIP Launch Code)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3D1F14]/20 focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20 outline-none text-sm text-[#27140C] transition-all placeholder:text-[#3D1F14]/40 font-medium"
                    required
                  />
                </div>

                {/* Flavor Choice */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3D1F14] mb-2">
                    Select Your Preferred Launch Flavor
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setFlavorPreference("mocha")}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        flavorPreference === "mocha"
                          ? "bg-[#3D1F14] text-white border-[#3D1F14] shadow-md"
                          : "bg-white text-[#3D1F14] border-[#3D1F14]/20 hover:border-[#C57D4C]"
                      }`}
                    >
                      <span>🍫 Mocha</span>
                      <span className="text-[10px] font-normal opacity-80">Deep Cocoa</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFlavorPreference("hazelnut")}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        flavorPreference === "hazelnut"
                          ? "bg-[#3D1F14] text-white border-[#3D1F14] shadow-md"
                          : "bg-white text-[#3D1F14] border-[#3D1F14]/20 hover:border-[#C57D4C]"
                      }`}
                    >
                      <span>🌰 Hazelnut</span>
                      <span className="text-[10px] font-normal opacity-80">Aromatic Roast</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFlavorPreference("both")}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        flavorPreference === "both"
                          ? "bg-[#3D1F14] text-white border-[#3D1F14] shadow-md"
                          : "bg-white text-[#3D1F14] border-[#3D1F14]/20 hover:border-[#C57D4C]"
                      }`}
                    >
                      <span>✨ Twin Pack</span>
                      <span className="text-[10px] font-normal opacity-80">Both (Best Value)</span>
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-[#27140C] via-[#3D1F14] to-[#27140C] text-[#FAF6F0] font-black text-sm uppercase tracking-widest shadow-xl shadow-[#27140C]/30 hover:opacity-95 transition-all flex items-center justify-center gap-2 group cursor-pointer border border-[#D89B52]/40 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <span>Submit</span>
                  <ArrowRight className="w-4 h-4 text-[#D89B52] group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              {/* Guarantees */}
              <div className="mt-4 pt-4 border-t border-[#3D1F14]/10 flex items-center justify-between text-[11px] text-[#5C3222]/80">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#456254]" />
                  <span>FSSAI Certified</span>
                </div>
                <div className="flex items-center gap-1">
                  <Coffee className="w-3.5 h-3.5 text-[#C57D4C]" />
                  <span>100% Arabica Blend</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#456254]" />
                  <span>No Spam Guarantee</span>
                </div>
              </div>
            </>
          )}

          {/* ========================================================================= */}
          {/* ── STEP 2: PAYMENT & LOCK-IN AMOUNT STEP ──────────────────────────────── */}
          {/* ========================================================================= */}
          {step === "payment" && (
            <div className="space-y-5 animate-in fade-in duration-300">
              {/* Back Button & Badge */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5C3222] hover:text-[#27140C] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <span className="px-3 py-1 rounded-full bg-[#456254]/15 border border-[#456254]/30 text-[#456254] text-[11px] font-black uppercase tracking-wider">
                  Step 2 of 2 • Lock Discount
                </span>
              </div>

              {/* Heading */}
              <div>
                <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight text-[#27140C] leading-tight">
                  Pay <span className="text-[#C57D4C]">₹{tokenAmount}</span> To Avail <br />
                  Your 20% VIP Launch Discount
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#5C3222] font-medium leading-relaxed">
                  Pay a 100% refundable reservation token of <strong>₹{tokenAmount}</strong> to guarantee your Batch 1 allocation and lock in your 20% discount code + free priority delivery.
                </p>
              </div>

              {/* Order Breakdown Box */}
              <div className="p-4 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold pb-2 border-b border-[#3D1F14]/10">
                  <span className="text-[#5C3222]">Selected Blend:</span>
                  <span className="text-[#27140C] uppercase font-black">
                    {flavorPreference === "mocha"
                      ? "Rich Mocha (100g)"
                      : flavorPreference === "hazelnut"
                      ? "Roasted Hazelnut (100g)"
                      : "Twin Pack (Mocha + Hazelnut)"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#5C3222]">Standard Launch Price:</span>
                  <span className="line-through text-red-500 font-bold">₹{regularPrice}</span>
                </div>

                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#456254]">VIP 20% Discounted Price:</span>
                  <span className="text-[#456254] font-black text-sm">₹{discountedPrice}</span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#C57D4C] font-semibold">
                  <span>Your VIP Instant Savings:</span>
                  <span>Save ₹{savings}</span>
                </div>

                <div className="pt-2 border-t border-[#3D1F14]/10 flex items-center justify-between bg-[#FAF6F0] p-2.5 rounded-xl border border-[#D89B52]/30">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#C57D4C] block">
                      Token Amount Due Now
                    </span>
                    <span className="text-[10px] text-[#5C3222] font-medium">
                      (Adjusted in final invoice • 100% Refundable)
                    </span>
                  </div>
                  <span className="text-2xl font-black font-outfit text-[#27140C]">₹{tokenAmount}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#3D1F14] mb-2">
                  Select Instant Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi")}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === "upi"
                        ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-md"
                        : "bg-white text-[#3D1F14] border-[#3D1F14]/20 hover:border-[#C57D4C]"
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-[#D89B52]" />
                    <span>UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("whatsapp")}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === "whatsapp"
                        ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-md"
                        : "bg-white text-[#3D1F14] border-[#3D1F14]/20 hover:border-[#C57D4C]"
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === "card"
                        ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-md"
                        : "bg-white text-[#3D1F14] border-[#3D1F14]/20 hover:border-[#C57D4C]"
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#D89B52]" />
                    <span>Card / Net</span>
                  </button>
                </div>
              </div>

              {/* Action Pay Button */}
              <button
                type="button"
                onClick={handlePayment}
                disabled={isProcessingPay}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#27140C] via-[#3D1F14] to-[#27140C] text-[#FAF6F0] font-black text-sm uppercase tracking-widest shadow-2xl hover:opacity-95 transition-all flex items-center justify-center gap-2 group cursor-pointer border border-[#D89B52]/50 hover:scale-[1.01] active:scale-[0.99]"
              >
                <Lock className="w-4 h-4 text-[#D89B52]" />
                <span>
                  {isProcessingPay ? "Processing Secure Payment..." : `Pay ₹${tokenAmount} & Lock 20% Off`}
                </span>
                {!isProcessingPay && (
                  <ArrowRight className="w-4 h-4 text-[#D89B52] group-hover:translate-x-1 transition-transform" />
                )}
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] text-[#5C3222] font-semibold pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#456254]" />
                  256-Bit SSL Encrypted
                </span>
                <span>•</span>
                <span>100% Refundable Anytime</span>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* ── STEP 3: CONFIRMATION & VIP PASS ───────────────────────────────────── */}
          {/* ========================================================================= */}
          {step === "confirmed" && (
            <div className="py-4 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-[#456254]/15 text-[#456254] flex items-center justify-center mx-auto mb-2 border border-[#456254]/30">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#456254]/15 text-[#456254] text-xs font-bold uppercase tracking-wider">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>₹{tokenAmount} Reservation Paid &amp; Confirmed</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
                You&apos;re Officially On The VIP List!
              </h3>

              <p className="text-sm text-[#5C3222] max-w-sm mx-auto font-medium">
                Welcome, <strong>{name || "Coffee Lover"}</strong>! Your Batch 1 priority reservation is locked in with an exclusive <strong>20% discount</strong>.
              </p>

              {/* Voucher Code & Pass Box */}
              <div className="p-4 rounded-2xl bg-white border-2 border-dashed border-[#C57D4C] max-w-xs mx-auto text-center space-y-2 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-widest text-[#5C3222]">
                  Your VIP Discount Voucher
                </div>
                <div className="text-2xl font-mono font-extrabold text-[#C57D4C] tracking-wider">
                  VIPMYNE20
                </div>
                <button
                  type="button"
                  onClick={copyVoucher}
                  className="text-xs font-bold text-[#27140C] underline hover:text-[#C57D4C] transition-colors cursor-pointer block mx-auto"
                >
                  {copiedCode ? "✓ Copied to Clipboard!" : "Click to Copy Code"}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-white/70 border border-[#3D1F14]/10 text-xs text-[#5C3222] font-medium space-y-1">
                <div>
                  Confirmation sent to: <strong>{email}</strong>
                </div>
                <div className="text-[11px] text-[#456254] font-bold">
                  Your ₹{tokenAmount} deposit will be automatically subtracted when placing your order.
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-4 rounded-xl bg-[#27140C] text-[#FAF6F0] font-black text-xs uppercase tracking-widest hover:bg-[#3D1F14] transition-colors cursor-pointer shadow-lg"
              >
                Done • Back to Exploring Blends
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
