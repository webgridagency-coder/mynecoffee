"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Sparkles, Coffee, Brain, HeartPulse, Zap, MapPin } from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

export default function Footer() {
  const openWaitlist = useWaitlist();

  return (
    <footer className="bg-[#FAF6F0] text-[#27140C] border-t-2 border-[#3D1F14]/15 relative overflow-hidden font-sans">
      {/* Subtle Warm Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#D89B52]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#C57D4C]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative z-10">
        {/* ========================================================================= */}
        {/* ── 1. MAIN 5-COLUMN DIRECTORY ─────────────────────────────────────────── */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-8 lg:gap-6 pb-10 border-b border-[#3D1F14]/10">
          
          {/* Brand Identity & Summary (Col Span 4) */}
          <div className="col-span-2 md:col-span-3 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 sm:gap-3.5 group" aria-label="MYNE Superfoods Homepage">
              <div className="relative flex items-center justify-center">
                <Image
                  src="/images/icon png.png"
                  alt="MYNE Emblem"
                  width={44}
                  height={44}
                  className="object-contain h-10 sm:h-11 w-auto group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="relative flex items-center">
                <Image
                  src="/images/new logo.png"
                  alt="MYNE Superfoods"
                  width={160}
                  height={46}
                  className="object-contain h-8 sm:h-8.5 w-auto"
                />
              </div>
            </Link>

            <p className="text-xs text-[#5C3222] leading-relaxed max-w-xs font-sans font-medium">
              100% micro-ground Arabica infused with clinical Turkey Tail, Lion&apos;s Mane, and Cordyceps extracts for sustained ATP energy, focus, and zero stomach acidity.
            </p>

            {/* Official Social Channels */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] font-black uppercase tracking-wider text-[#3D1F14] font-outfit">
                Official Channels
              </div>
              <div className="flex items-center gap-2.5">
                {/* Instagram Real Logo */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#27140C] text-[#FAF6F0] hover:bg-[#E1306C] transition-all flex items-center justify-center shadow-sm hover:scale-110"
                  aria-label="Instagram"
                  title="Follow us on Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* WhatsApp Real Logo */}
                <a
                  href="https://wa.me/?text=Hi%20MYNE%20Superfoods%20team,%20I'd%20like%20to%20connect%20with%20customer%20care!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#27140C] text-[#FAF6F0] hover:bg-[#25D366] transition-all flex items-center justify-center shadow-sm hover:scale-110"
                  aria-label="WhatsApp"
                  title="Chat on WhatsApp"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </a>

                {/* Email Real Logo */}
                <a
                  href="mailto:support@mynesuperfoods.com"
                  className="w-8 h-8 rounded-full bg-[#27140C] text-[#FAF6F0] hover:bg-[#C57D4C] transition-all flex items-center justify-center shadow-sm hover:scale-110"
                  aria-label="Email"
                  title="Send us an email"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-[#5C3222] font-semibold pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#456254]" />
              <span>FSSAI Registered &amp; Lab Tested</span>
            </div>
          </div>

          {/* Column 2: Signature Blends (Col Span 2) */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-wider font-outfit text-[#27140C] flex items-center gap-1">
              <Coffee className="w-3 h-3 text-[#C57D4C]" />
              <span>Signature Blends</span>
            </h4>
            <ul className="space-y-2 text-xs text-[#5C3222] font-medium">
              <li>
                <Link href="/shop/rich-mocha" className="hover:text-[#27140C] transition-colors">
                  Rich Mocha (100g)
                </Link>
              </li>
              <li>
                <Link href="/shop/roasted-hazelnut" className="hover:text-[#27140C] transition-colors">
                  Roasted Hazelnut (100g)
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#27140C] transition-colors">
                  Twin Pack Ritual Box
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openWaitlist()}
                  className="hover:text-[#27140C] text-left transition-colors cursor-pointer text-[#C57D4C] font-bold flex items-center gap-1"
                >
                  <span>VIP 20% Pre-Order</span>
                  <Sparkles className="w-2.5 h-2.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Extracts Science (Col Span 2) */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-wider font-outfit text-[#27140C] flex items-center gap-1">
              <Brain className="w-3 h-3 text-[#C57D4C]" />
              <span>Extracts</span>
            </h4>
            <ul className="space-y-2 text-xs text-[#5C3222] font-medium">
              <li>
                <Link href="/benefits#turkey-tail" className="hover:text-[#27140C] transition-colors">
                  Turkey Tail (Gut pH)
                </Link>
              </li>
              <li>
                <Link href="/benefits#lions-mane" className="hover:text-[#27140C] transition-colors">
                  Lion&apos;s Mane (Focus)
                </Link>
              </li>
              <li>
                <Link href="/benefits#cordyceps" className="hover:text-[#27140C] transition-colors">
                  Cordyceps (ATP Energy)
                </Link>
              </li>
              <li>
                <Link href="/benefits" className="hover:text-[#27140C] transition-colors">
                  100% Arabica (Low Acid)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Experience & Story (Col Span 2) */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-wider font-outfit text-[#27140C] flex items-center gap-1">
              <HeartPulse className="w-3 h-3 text-[#C57D4C]" />
              <span>Experience</span>
            </h4>
            <ul className="space-y-2 text-xs text-[#5C3222] font-medium">
              <li>
                <Link href="/about" className="hover:text-[#27140C] transition-colors">
                  Our Story &amp; Purpose
                </Link>
              </li>
              <li>
                <Link href="/#routine" className="hover:text-[#27140C] transition-colors">
                  5-Second Routine
                </Link>
              </li>
              <li>
                <Link href="/benefits" className="hover:text-[#27140C] transition-colors">
                  Coffee vs. MYNE
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#27140C] transition-colors">
                  The MYNE Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Concierge & Support (Col Span 2) */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-wider font-outfit text-[#27140C] flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#C57D4C]" />
              <span>Concierge</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-[#5C3222] font-medium">
              <li>
                <a
                  href="mailto:support@mynesuperfoods.com"
                  className="hover:text-[#C57D4C] transition-colors block text-[11px] underline break-all text-[#27140C] font-semibold"
                >
                  support@mynesuperfoods.com
                </a>
              </li>
              <li className="flex items-center gap-1 text-[11px] text-[#5C3222]">
                <MapPin className="w-3 h-3 text-[#C57D4C] shrink-0" />
                <span>Hyderabad, India</span>
              </li>
              <li className="pt-0.5">
                <a
                  href="https://wa.me/?text=Hi%20MYNE%20Superfoods%20team,%20I'd%20like%20to%20connect%20with%20customer%20care!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-white hover:bg-[#1EBE5D] text-[10px] font-black uppercase tracking-wider transition-all shadow-sm group"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>WhatsApp Care</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* ── 2. BOTTOM LEGAL & DISCLAIMER ───────────────────────────────────────── */}
        {/* ========================================================================= */}
        <div className="pt-6 space-y-2.5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#5C3222]/80">
            <div>
              © {new Date().getFullYear()} MYNE Superfoods. Marketed by MYNE Superfoods. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium">
              <Link href="/privacy-policy" className="hover:text-[#27140C] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#27140C] transition-colors">
                Terms of Service
              </Link>
              <Link href="/refunds" className="hover:text-[#27140C] transition-colors">
                Refund Policy
              </Link>
              <Link href="/contact" className="hover:text-[#27140C] transition-colors">
                Contact Concierge
              </Link>
            </div>
          </div>

          <p className="text-[9px] text-[#5C3222]/60 leading-tight text-center sm:text-left">
            Disclaimer: Functional mushroom statements have not been evaluated by FSSAI/FDA. Products are food supplements formulated for daily vitality and not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>

      </div>
    </footer>
  );
}
