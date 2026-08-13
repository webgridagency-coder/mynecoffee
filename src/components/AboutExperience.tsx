"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  HeartPulse,
  Brain,
  Zap,
  ShieldCheck,
  Leaf,
  Coffee,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  RotateCw,
  Award,
  Flame,
  Clock,
  ChevronRight,
  Smile,
  Layers,
  MapPin,
} from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

export default function AboutExperience() {
  const openWaitlist = useWaitlist();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activePillar, setActivePillar] = useState<number>(0);
  const heroRef = useRef<HTMLDivElement>(null);

  // Mouse parallax for 3D depth in hero
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      setMousePos({
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const pillars = [
    {
      number: "01",
      title: "Flavour First, Always",
      subtitle: "Because good habits only stick if they taste exceptional",
      description:
        "Most functional superfood drinks taste like bitter soil, grassy supplements, or chalky pills. We refused that compromise. MYNE is built on artisan 100% Arabica coffee, naturally balanced with real Belgian cocoa and aromatic roasted hazelnut. It tastes like a warm, comforting gourmet café pour.",
      icon: Coffee,
      badge: "Gourmet Standard",
      highlight: "100% Specialty Arabica",
    },
    {
      number: "02",
      title: "Real Functional Bio-Integrity",
      subtitle: "Dual-extracted 100% mushroom fruiting bodies, zero mycelial filler",
      description:
        "Every batch is crafted exclusively from 100% mature mushroom fruiting bodies. We never use oat or grain-grown mycelial starch. Our dual hot-water and alcohol extraction unlocks both water-soluble beta-glucans and alcohol-soluble triterpenes for maximum bioavailability.",
      icon: Brain,
      badge: "Pure Potency",
      highlight: "Triple Dual-Extract",
    },
    {
      number: "03",
      title: "Soft on the Gut & pH Balanced",
      subtitle: "Zero acid reflux, zero morning cramps, zero bloated stomach",
      description:
        "Traditional dark roasts carry harsh chlorogenic acid levels that trigger heartburn and indigestion. Turkey Tail’s standardized prebiotic polysaccharide-K (PSK) profile actively nourishes gut microflora and balances digestive pH for a gentle, comfortable morning on an empty stomach.",
      icon: HeartPulse,
      badge: "No Acidity",
      highlight: "94% Gut Comfort",
    },
    {
      number: "04",
      title: "Clean Stamina, Zero 2 PM Crash",
      subtitle: "50% less caffeine with cellular ATP optimization",
      description:
        "Standard commercial coffee spikes 150mg+ of unbuffered caffeine, causing cortisol surges, shaky hands, and a steep 2 PM crash. MYNE delivers ~50mg of smooth caffeine paired with Cordyceps to optimize cellular oxygen uptake and mitochondrial ATP for steady all-day vitality.",
      icon: Zap,
      badge: "Sustained ATP",
      highlight: "Zero Jitters",
    },
  ];

  const milestones = [
    {
      year: "The Problem",
      title: "The Morning Tax",
      copy: "We loved our morning coffee, but hated the acid burn, jittery heart flutter, and 2 PM exhaustion wall. Mushroom pills were inconvenient, chalky, and lacked morning joy.",
    },
    {
      year: "14 Months R&D",
      title: "The Bio-Synergy Formula",
      copy: "Tested over 40+ Arabica micro-grind profiles and dual-extracted mushroom combinations to find the exact ratio where rich café flavour and clinical adaptogenic potency unite.",
    },
    {
      year: "The Debut",
      title: "Two Signature Blends",
      copy: "Launched Rich Mocha (Belgian Cocoa) and Roasted Hazelnut: instant 5-second dissolvability in hot or cold liquids with zero added sugar and 100% plant-based ingredients.",
    },
    {
      year: "Our Mission",
      title: "A Conscious Daily Ritual",
      copy: "Empowering creators, founders, executives, and mindful coffee lovers across India and beyond to start every morning with calm clarity, deep focus, and zero stomach discomfort.",
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* ========================================================================= */}
      {/* ── 1. SPLIT-SCREEN BRAND MANIFESTO HERO ─────────────────────────────────── */}
      {/* ========================================================================= */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[88vh] lg:min-h-[94vh] overflow-hidden flex flex-col justify-between select-none border-b border-black/5"
      >
        {/* Split Background Canvas */}
        <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-12 pointer-events-none -z-20">
          {/* Left Warm Oat Canvas */}
          <div className="lg:col-span-7 bg-[#FAF6F0] h-full w-full relative">
            <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#27140C_1px,transparent_1px)] [background-size:20px_20px]" />
          </div>

          {/* Right Deep Roasted Espresso */}
          <div className="lg:col-span-5 bg-[#27140C] h-full w-full relative overflow-hidden">
            <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#C57D4C]/25 blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-[#D89B52]/20 blur-2xl pointer-events-none" />
            <div className="absolute top-1/2 -right-10 -translate-y-1/2 rotate-90 text-[130px] font-black uppercase tracking-[0.2em] text-white/[0.04] font-outfit select-none whitespace-nowrap">
              MYNE SUPERFOODS
            </div>
          </div>
        </div>

        {/* Hero Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 flex-1 items-center py-12 sm:py-20 gap-12 relative z-10">
          {/* Left Column: Brand Identity & Manifesto */}
          <div className="lg:col-span-7 flex flex-col justify-center items-start text-left pr-0 lg:pr-6 space-y-6">
            {/* Brand Origin & Category Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#27140C] text-xs font-black uppercase tracking-[0.22em] text-[#FAF6F0] shadow-md border border-[#D89B52]/30">
              <Sparkles className="w-4 h-4 text-[#D89B52]" />
              <span>MYNE SUPERFOODS • BRAND STORY</span>
            </div>

            {/* Giant Editorial Headline with Authentic Coffee Grain Texture */}
            <div
              className="flex flex-col tracking-tight leading-[0.88] select-none"
              style={{
                transform: `translate3d(${mousePos.x * -6}px, ${mousePos.y * -4}px, 0)`,
              }}
            >
              <span className="text-4xl sm:text-6xl md:text-7xl lg:text-[82px] font-black uppercase font-outfit tracking-tight leading-[0.88] text-texture-coffee">
                REINVENTING
              </span>
              <span className="text-4xl sm:text-6xl md:text-7xl lg:text-[82px] font-black uppercase font-outfit tracking-tight leading-[0.88] mt-1 text-texture-coffee">
                THE MORNING
              </span>
              <span className="text-4xl sm:text-6xl md:text-7xl lg:text-[82px] font-black uppercase font-outfit tracking-tight leading-[0.88] mt-1 text-[#C57D4C]">
                COFFEE RITUAL.
              </span>
            </div>

            {/* Handwritten script callout */}
            <div className="font-caveat text-2xl sm:text-3xl font-bold text-[#A75732] tracking-wide -rotate-1">
              Your daily caffeine should fuel your life—not tax your biology.
            </div>

            {/* Narrative paragraph */}
            <p className="text-sm sm:text-base font-medium leading-relaxed text-[#5C3222] max-w-xl">
              Born in Hyderabad, India, <strong className="text-[#27140C]">MYNE Superfoods</strong> was created to resolve the ultimate morning contradiction: we loved the rich, soul-warming taste of specialty coffee, but hated the painful acid reflux, jittery anxiety, and afternoon crash. We spent 14 months formulating a 5-second ritual where 100% specialty Arabica and clinical functional mushrooms work in perfect harmony.
            </p>

            {/* Brand Quality Seals */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full pt-1">
              <div className="p-3 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-sm text-center">
                <Coffee className="w-4 h-4 text-[#C57D4C] mx-auto mb-1" />
                <div className="text-[11px] font-bold text-[#27140C]">100% Arabica</div>
                <div className="text-[9px] text-[#5C3222]/80">Specialty Micro-Grind</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-sm text-center">
                <HeartPulse className="w-4 h-4 text-[#456254] mx-auto mb-1" />
                <div className="text-[11px] font-bold text-[#27140C]">Gut Comfort</div>
                <div className="text-[9px] text-[#5C3222]/80">Turkey Tail PSK</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-sm text-center">
                <Brain className="w-4 h-4 text-[#C57D4C] mx-auto mb-1" />
                <div className="text-[11px] font-bold text-[#27140C]">Laser Focus</div>
                <div className="text-[9px] text-[#5C3222]/80">Lion&apos;s Mane NGF</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-sm text-center">
                <Zap className="w-4 h-4 text-[#D89B52] mx-auto mb-1" />
                <div className="text-[11px] font-bold text-[#27140C]">Clean ATP</div>
                <div className="text-[9px] text-[#5C3222]/80">Cordyceps Stamina</div>
              </div>
            </div>

            {/* CTA Row */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openWaitlist("both")}
                className="group inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-full bg-[#27140C] text-[#FAF6F0] font-black text-xs sm:text-sm uppercase tracking-widest shadow-xl shadow-[#27140C]/25 hover:bg-[#3D1F14] transition-all duration-300 hover:scale-105 active:scale-95 border border-[#D89B52]/40 cursor-pointer"
              >
                <span>Join VIP Launch Batch • 20% Off</span>
                <ArrowRight className="w-4 h-4 text-[#D89B52] group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#5C3222]">
                <MapPin className="w-4 h-4 text-[#C57D4C]" />
                <span>Crafted in Hyderabad, India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Craftsmanship Card & Floating Extracts */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
            {/* Floating Roasted Bean */}
            <div
              className="absolute -top-6 right-4 w-20 sm:w-24 z-20 pointer-events-auto hover:scale-110 transition-transform duration-300 cursor-pointer"
              style={{
                transform: `translate3d(${mousePos.x * -20}px, ${mousePos.y * 18}px, 0) rotate(-24deg)`,
              }}
            >
              <div className="animate-float-gentle filter drop-shadow-[0_16px_24px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/coffeebean2.png"
                  alt="Roasted Arabica Bean"
                  width={140}
                  height={140}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </div>

            {/* Floating Turkey Tail Mushroom */}
            <div
              className="absolute bottom-4 -left-6 w-24 sm:w-30 z-20 pointer-events-auto hover:scale-110 transition-transform duration-300 cursor-pointer"
              style={{
                transform: `translate3d(${mousePos.x * 18}px, ${mousePos.y * -14}px, 0) rotate(16deg)`,
              }}
            >
              <div className="animate-float-delayed filter drop-shadow-[0_16px_24px_rgba(0,0,0,0.5)]">
                <Image
                  src="/images/Turkey Tail.png"
                  alt="Turkey Tail Mushroom Extract"
                  width={150}
                  height={150}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </div>

            {/* Center Brand Visual Card */}
            <div className="relative z-10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 bg-[#27140C] group">
              <div className="relative aspect-[4/5] sm:aspect-square w-full overflow-hidden">
                <Image
                  src="/images/brand-craftsmanship.png"
                  alt="Artisanal roasted Arabica beans, Lion's Mane, and Turkey Tail mushrooms beside coffee cup"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#27140C]/90 via-transparent to-transparent" />

                {/* Rotating Official Brand Stamp */}
                <div className="absolute top-4 right-4 z-30 pointer-events-none">
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full animate-spin-slow fill-[#FAF6F0] select-none drop-shadow-md"
                    >
                      <path
                        id="circlePathAboutHero"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                      />
                      <text className="text-[9.5px] font-black uppercase tracking-[0.22em] fill-[#FAF6F0]">
                        <textPath href="#circlePathAboutHero" startOffset="0%">
                          • MYNE SUPERFOODS • EST. 2026 •
                        </textPath>
                      </text>
                    </svg>
                    <div className="absolute w-7 h-7 rounded-full bg-[#FAF6F0] text-[#241209] flex items-center justify-center shadow-lg border border-[#D89B52]">
                      <RotateCw className="w-3.5 h-3.5 text-[#C57D4C] animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white z-20 space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D89B52]">
                    Hyderabad, India • Small Batch
                  </div>
                  <div className="font-outfit text-xl sm:text-2xl font-black uppercase leading-tight">
                    Pure Daily Splash
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed line-clamp-2">
                    Crafted for creators, founders, and every coffee lover who asks more from their morning cup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Values Marquee Ticker Strip */}
        <div className="w-full bg-[#27140C] text-[#FAF6F0] py-3.5 border-t border-[#D89B52]/30 relative overflow-hidden">
          <div className="flex items-center animate-marquee whitespace-nowrap">
            {[
              "MYNE SUPERFOODS",
              "100% Specialty Arabica",
              "Turkey Tail (Gut Comfort & pH Balance)",
              "Lion's Mane (NGF Focus & Clarity)",
              "Cordyceps (Cellular ATP Stamina)",
              "~50mg Clean Caffeine (No Jitters)",
              "10.8 kcal • Zero Sugar",
              "100% Vegan • FSSAI Certified",
              "MYNE SUPERFOODS",
              "100% Specialty Arabica",
              "Turkey Tail (Gut Comfort & pH Balance)",
              "Lion's Mane (NGF Focus & Clarity)",
              "Cordyceps (Cellular ATP Stamina)",
              "~50mg Clean Caffeine (No Jitters)",
              "10.8 kcal • Zero Sugar",
              "100% Vegan • FSSAI Certified",
            ].map((item, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-3 mx-6 text-xs font-black uppercase tracking-[0.22em] text-[#FAF6F0]"
              >
                <span className="text-[#D89B52]">✦</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 2. THE BRAND CONTRAST: COMMERCIAL COFFEE VS MYNE SUPERFOODS ────────── */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F4EEE5] relative border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Flame className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Why MYNE Exists</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-outfit uppercase tracking-tight text-[#27140C] leading-[0.92]">
              Traditional Coffee Needed An Upgrade. <br />
              <span className="text-[#C57D4C]">So We Re-Engineered It.</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Millions of people drink 2 to 3 cups of coffee daily to stay productive—only to endure acidic stomach burn, heart palpitations, nervous jitters, and a steep 2 PM crash.
            </p>
          </div>

          {/* Contrast 2-Column Comparison Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* The Old Way */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-xl relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider">
                  <span>❌ The Standard Coffee Trap</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase text-[#27140C]">
                  High Acidity &amp; Afternoon Crashes
                </h3>
                <p className="text-sm text-[#5C3222] leading-relaxed font-medium">
                  Commercial instant coffees and heavy dark roasts are loaded with harsh chlorogenic acids and 150mg+ of unbuffered caffeine.
                </p>

                <ul className="space-y-3 pt-2 text-xs sm:text-sm font-semibold text-[#5C3222]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold mt-0.5">•</span>
                    <span>Stomach irritation, acid reflux, and uncomfortable morning bloating.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold mt-0.5">•</span>
                    <span>Rapid spike in cortisol leading to nervous fidgeting and heart flutter.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold mt-0.5">•</span>
                    <span>Brutal 2 PM energy cliff demanding more caffeine or sugar rushes.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-500 font-bold mt-0.5">•</span>
                    <span>Messy 15-minute brewing with filters, grinders, and endless cleanup.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#3D1F14]/10 text-xs font-bold text-red-600 uppercase tracking-wider">
                Result: Short-lived spike followed by biological exhaustion
              </div>
            </div>

            {/* The MYNE Way */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#27140C] text-[#FAF6F0] border border-[#D89B52]/40 shadow-2xl relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C57D4C]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D89B52]/20 border border-[#D89B52]/40 text-[#D89B52] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>The MYNE Superfoods Standard</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase text-white">
                  100% Arabica × Triple Functional Mushrooms
                </h3>
                <p className="text-sm text-white/80 leading-relaxed font-medium">
                  We micro-ground smooth, low-acidity Arabica beans and infused dual-extracted Turkey Tail, Lion&apos;s Mane, and Cordyceps.
                </p>

                <ul className="space-y-3 pt-2 text-xs sm:text-sm font-semibold text-white/90">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D89B52] shrink-0 mt-0.5" />
                    <span><strong>Turkey Tail PSK</strong> balances gastric pH and prevents acid reflux.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D89B52] shrink-0 mt-0.5" />
                    <span><strong>Lion&apos;s Mane NGF</strong> channels calm, laser-sharp 4-hour cognitive flow.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D89B52] shrink-0 mt-0.5" />
                    <span><strong>Cordyceps ATP</strong> increases cellular energy for steady all-day stamina.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D89B52] shrink-0 mt-0.5" />
                    <span><strong>Instant 5-Second Ritual</strong>: Dissolves in hot or iced liquids with zero mess.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 text-xs font-bold text-[#D89B52] uppercase tracking-wider relative z-10 flex items-center justify-between">
                <span>Result: Clean energy &amp; comfort all day</span>
                <span className="font-caveat text-xl text-[#FAF6F0]">pure daily splash</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 3. TRANSPARENT SOURCING: THE 4-INGREDIENT MASTER MATRIX ─────────────── */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FAF6F0] relative overflow-hidden border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Leaf className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Full Ingredient Transparency</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              What Goes Into Every Single <br />
              <span className="text-[#C57D4C]">MYNE Superfoods Scoop</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Four powerhouse ingredients. Zero synthetic additives. Zero maltodextrin. Zero artificial creamers.
            </p>
          </div>

          {/* 4 Core Ingredients Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Arabica Coffee */}
            <div className="p-6 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div>
                <div className="relative w-full h-32 mb-3 flex items-center justify-center bg-[#FAF6F0] rounded-2xl overflow-hidden p-3 border border-[#3D1F14]/10">
                  <Image
                    src="/images/coffeebean2.png"
                    alt="100% Arabica Coffee Bean"
                    width={110}
                    height={110}
                    className="object-contain h-full w-auto group-hover:scale-110 transition-transform duration-300 filter drop-shadow-md"
                  />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#C57D4C]">
                  The Delivery Carrier
                </div>
                <h3 className="text-xl font-black font-outfit uppercase text-[#27140C] mt-1">
                  100% Arabica Coffee
                </h3>
                <p className="text-xs text-[#5C3222] mt-2 leading-relaxed font-medium">
                  High-altitude specialty beans micro-ground to preserve smooth chocolate and caramel notes while minimizing acidity.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#3D1F14]/10 flex items-center justify-between text-[11px] font-bold text-[#3D1F14]">
                <span>Caffeine: ~50mg</span>
                <span className="text-[#C57D4C]">Micro-Grind</span>
              </div>
            </div>

            {/* 2. Turkey Tail */}
            <div className="p-6 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div>
                <div className="relative w-full h-32 mb-3 flex items-center justify-center bg-[#FAF6F0] rounded-2xl overflow-hidden p-3 border border-[#3D1F14]/10">
                  <Image
                    src="/images/Turkey Tail.png"
                    alt="Turkey Tail Mushroom Extract"
                    width={110}
                    height={110}
                    className="object-contain h-full w-auto group-hover:scale-110 transition-transform duration-300 filter drop-shadow-md"
                  />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#456254]">
                  Gut Comfort &amp; Digestion
                </div>
                <h3 className="text-xl font-black font-outfit uppercase text-[#27140C] mt-1">
                  Turkey Tail Extract
                </h3>
                <div className="text-[10px] italic text-[#5C3222]/70">Trametes versicolor</div>
                <p className="text-xs text-[#5C3222] mt-2 leading-relaxed font-medium">
                  Abundant in standardized PSK and beta-glucan prebiotics that balance digestive pH and eliminate coffee-induced acid reflux.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#3D1F14]/10 flex items-center justify-between text-[11px] font-bold text-[#456254]">
                <span>Gut Flora Support</span>
                <span>Zero Bloat</span>
              </div>
            </div>

            {/* 3. Lion's Mane */}
            <div className="p-6 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div>
                <div className="relative w-full h-32 mb-3 flex items-center justify-center bg-[#FAF6F0] rounded-2xl overflow-hidden p-3 border border-[#3D1F14]/10">
                  <Image
                    src="/images/lionmane.png"
                    alt="Lion's Mane Mushroom Extract"
                    width={110}
                    height={110}
                    className="object-contain h-full w-auto group-hover:scale-110 transition-transform duration-300 filter drop-shadow-md"
                  />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#C57D4C]">
                  Brain Health &amp; Clarity
                </div>
                <h3 className="text-xl font-black font-outfit uppercase text-[#27140C] mt-1">
                  Lion&apos;s Mane Extract
                </h3>
                <div className="text-[10px] italic text-[#5C3222]/70">Hericium erinaceus</div>
                <p className="text-xs text-[#5C3222] mt-2 leading-relaxed font-medium">
                  Stimulates nerve growth factor (NGF) synthesis to boost neural plasticity, clear brain fog, and lock in calm laser focus.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#3D1F14]/10 flex items-center justify-between text-[11px] font-bold text-[#C57D4C]">
                <span>Laser Focus</span>
                <span>No Brain Fog</span>
              </div>
            </div>

            {/* 4. Cordyceps */}
            <div className="p-6 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
              <div>
                <div className="relative w-full h-32 mb-3 flex items-center justify-center bg-[#FAF6F0] rounded-2xl overflow-hidden p-3 border border-[#3D1F14]/10">
                  <Image
                    src="/images/Cordyceps.jpeg"
                    alt="Cordyceps Mushroom Extract"
                    width={110}
                    height={110}
                    className="object-contain h-full w-auto rounded-xl group-hover:scale-110 transition-transform duration-300 filter drop-shadow-md"
                  />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-[#D89B52]">
                  Cellular Vitality &amp; ATP
                </div>
                <h3 className="text-xl font-black font-outfit uppercase text-[#27140C] mt-1">
                  Cordyceps Extract
                </h3>
                <div className="text-[10px] italic text-[#5C3222]/70">Cordyceps militaris</div>
                <p className="text-xs text-[#5C3222] mt-2 leading-relaxed font-medium">
                  Improves cellular oxygen utilization (VO2) and drives mitochondrial ATP generation to eliminate the afternoon crash completely.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#3D1F14]/10 flex items-center justify-between text-[11px] font-bold text-[#D89B52]">
                <span>ATP Stamina</span>
                <span>No Jitters</span>
              </div>
            </div>
          </div>

          {/* Dual-Extraction Quality Assurance Card */}
          <div className="mt-12 p-8 sm:p-12 rounded-3xl bg-[#27140C] text-[#FAF6F0] relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#D89B52]/30 shadow-2xl">
            <div className="lg:col-span-7 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-[#D89B52]">
                <Award className="w-3.5 h-3.5" />
                <span>The Dual-Extraction Difference</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black font-outfit uppercase leading-tight">
                Why 100% Fruiting Bodies Matter
              </h3>
              <p className="text-sm text-white/80 leading-relaxed font-medium">
                Many mushroom products on the market use mycelium grown on grains (rice or oats), meaning you are paying for grain starch fillers. At MYNE, we exclusively use mature fruiting bodies undergoing dual hot-water and alcohol extraction to unlock both water-soluble beta-glucans and alcohol-soluble triterpenes.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#D89B52]">100%</div>
                  <div className="text-[10px] uppercase font-bold text-white/70">Fruiting Body</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#D89B52]">0g</div>
                  <div className="text-[10px] uppercase font-bold text-white/70">Grain Fillers</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <div className="text-xl sm:text-2xl font-black text-[#D89B52]">30%+</div>
                  <div className="text-[10px] uppercase font-bold text-white/70">Beta-Glucans</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative aspect-square w-full max-w-[340px] rounded-full overflow-hidden border-2 border-[#D89B52]/40 shadow-2xl p-4 bg-[#FAF6F0]">
                <Image
                  src="/images/myne-ingredient-constellation.png"
                  alt="Arabica coffee, Lion's Mane, Turkey Tail, and Cordyceps extracts"
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover p-3 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 4. INTERACTIVE 4 GUIDING BRAND PILLARS ─────────────────────────────── */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F4EEE5] border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Our Non-Negotiables</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C] leading-[0.92]">
              The 4 Pillars That <br />
              <span className="text-[#C57D4C]">Define MYNE Superfoods</span>
            </h2>
          </div>

          {/* Interactive Pillars Tabs & Detail Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Selector Buttons */}
            <div className="lg:col-span-5 space-y-3">
              {pillars.map((p, idx) => {
                const PIcon = p.icon;
                const isSelected = activePillar === idx;
                return (
                  <button
                    key={p.number}
                    onClick={() => setActivePillar(idx)}
                    className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-xl scale-[1.02]"
                        : "bg-white text-[#27140C] border-[#3D1F14]/15 hover:border-[#C57D4C] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-[#D89B52] text-[#27140C]" : "bg-[#3D1F14]/10 text-[#3D1F14]"
                        }`}
                      >
                        <PIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className={`text-[10px] font-bold uppercase tracking-widest ${isSelected ? "text-[#D89B52]" : "text-[#C57D4C]"}`}>
                          Pillar {p.number}
                        </div>
                        <div className="text-base font-black font-outfit mt-0.5">{p.title}</div>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? "text-[#D89B52] translate-x-1" : "text-[#3D1F14]/30"}`} />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Pillar Spotlight */}
            <div className="lg:col-span-7">
              {(() => {
                const currentP = pillars[activePillar];
                const CurrentIcon = currentP.icon;
                return (
                  <div className="h-full p-8 sm:p-12 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-2xl flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider">
                          {currentP.badge}
                        </span>
                        <span className="text-3xl font-black font-outfit text-[#C57D4C]/40">
                          {currentP.number}
                        </span>
                      </div>

                      <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] text-[#27140C] flex items-center justify-center border border-[#3D1F14]/10">
                        <CurrentIcon className="w-7 h-7 text-[#C57D4C]" />
                      </div>

                      <h3 className="text-2xl sm:text-4xl font-black font-outfit uppercase text-[#27140C]">
                        {currentP.title}
                      </h3>

                      <div className="text-sm font-bold text-[#C57D4C]">
                        {currentP.subtitle}
                      </div>

                      <p className="text-sm sm:text-base text-[#5C3222] font-medium leading-relaxed">
                        {currentP.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-[#3D1F14]/10 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#456254]">
                        <CheckCircle2 className="w-4 h-4 text-[#456254]" />
                        <span>Verified Standard • {currentP.highlight}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openWaitlist("both")}
                        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#27140C] hover:text-[#C57D4C] transition-colors cursor-pointer"
                      >
                        <span>Reserve First Batch</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 5. THE BRAND JOURNEY & FOUNDERS' COMMITMENT ─────────────────────────── */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#27140C] text-[#FAF6F0] relative overflow-hidden">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#C57D4C]/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#D89B52]/15 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#D89B52] text-xs font-bold uppercase tracking-widest mb-3 border border-white/10">
              <Clock className="w-3.5 h-3.5" />
              <span>How We Got Here</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-white leading-tight">
              The Journey to a <br />
              <span className="text-[#D89B52]">Better Daily Morning</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed font-medium">
              From our test kitchen in Hyderabad to perfecting the 100% water-soluble Arabica extract.
            </p>
          </div>

          {/* Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#D89B52]/50 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-[#D89B52]">
                    {m.year}
                  </div>
                  <h3 className="text-xl font-black font-outfit uppercase text-white mt-2 group-hover:text-[#D89B52] transition-colors">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 mt-3 leading-relaxed font-medium">
                    {m.copy}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-white/50">
                  <span>Step 0{idx + 1}</span>
                  <span className="text-[#D89B52]">✦</span>
                </div>
              </div>
            ))}
          </div>

          {/* Founder's Letter Quote Card */}
          <div className="mt-14 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#3D1F14] via-[#27140C] to-[#3D1F14] border border-[#D89B52]/30 shadow-2xl relative overflow-hidden max-w-4xl mx-auto text-center">
            <div className="font-caveat text-3xl sm:text-4xl text-[#D89B52] mb-4">
              &ldquo;We didn&apos;t want to make another supplement brand. We just wanted our daily cup of coffee to love us back.&rdquo;
            </div>
            <p className="text-xs sm:text-sm text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Every pouch of MYNE Superfoods is sealed with intention, passion, and scientific bio-integrity in Hyderabad, Telangana. We are honoured to be part of your mornings.
            </p>
            <div className="mt-6 text-xs font-black uppercase tracking-[0.25em] text-[#D89B52]">
              — The MYNE Superfoods Team • Hyderabad
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 6. FINAL LAUNCH ALLOCATION & VIP CTA ───────────────────────────────── */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FAF6F0] relative overflow-hidden border-t border-[#3D1F14]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4 text-[#D89B52]" />
            <span>Limited First-Batch Launch Allocation</span>
          </div>

          <h2 className="text-3xl sm:text-6xl font-black font-outfit uppercase tracking-tight text-[#27140C] max-w-3xl mx-auto leading-[0.92]">
            Ready to Experience <br />
            <span className="text-[#C57D4C]">A Smarter Daily Ritual?</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-[#5C3222] font-medium max-w-xl mx-auto leading-relaxed">
            Join the early VIP reservation list today. Unlock 20% off your first pouch of Rich Mocha or Roasted Hazelnut and get priority access before public release.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openWaitlist("both")}
              className="group inline-flex items-center gap-3 px-10 py-5 rounded-full bg-[#27140C] text-[#FAF6F0] text-xs sm:text-sm font-black uppercase tracking-widest hover:bg-[#3D1F14] transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95 border border-[#D89B52]/40 cursor-pointer"
            >
              <span>Claim VIP 20% Discount Voucher</span>
              <ArrowRight className="w-4 h-4 text-[#D89B52] group-hover:translate-x-1 transition-transform" />
            </button>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-5 rounded-full bg-white border border-[#3D1F14]/20 text-[#27140C] text-xs sm:text-sm font-black uppercase tracking-widest hover:bg-[#F4EEE5] transition-all cursor-pointer shadow-sm"
            >
              <span>Explore The Blends</span>
              <ArrowUpRight className="w-4 h-4 text-[#C57D4C]" />
            </Link>
          </div>

          {/* Guarantees */}
          <div className="mt-10 pt-8 border-t border-[#3D1F14]/10 flex flex-wrap items-center justify-center gap-8 text-xs font-bold text-[#5C3222]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#456254]" />
              <span>FSSAI Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#456254]" />
              <span>100% Vegan &amp; Dairy-Free</span>
            </div>
            <div className="flex items-center gap-2">
              <Coffee className="w-4 h-4 text-[#C57D4C]" />
              <span>Zero Added Sugar (10.8 kcal)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
