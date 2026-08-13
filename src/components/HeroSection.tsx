"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { RotateCw, Sparkles, ArrowRight, MessageCircle, Share2, Globe } from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

interface HeroSectionProps {
  onOpenWaitlist?: () => void;
}

export default function HeroSection({ onOpenWaitlist }: HeroSectionProps) {
  // Active flavor state: 'mocha' or 'hazelnut'
  const [activeFlavor, setActiveFlavor] = useState<"mocha" | "hazelnut">("mocha");

  // Mouse parallax state for 3D depth
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveringPouch, setIsHoveringPouch] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const contextOpenWaitlist = useWaitlist();
  const openWaitlist = onOpenWaitlist ?? contextOpenWaitlist;

  // Auto-cycle flavor every 7 seconds when not hovered
  useEffect(() => {
    if (isHoveringPouch) return;
    const interval = setInterval(() => {
      setActiveFlavor((curr) => (curr === "mocha" ? "hazelnut" : "mocha"));
    }, 7000);
    return () => clearInterval(interval);
  }, [isHoveringPouch]);

  // Mouse parallax listener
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

  const handlePouchMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      rotateX: -(y / (rect.height / 2)) * 12,
      rotateY: (x / (rect.width / 2)) * 12,
    });
  };

  const productData = {
    mocha: {
      name: "Rich Mocha",
      headlineLine1: "RICH",
      headlineLine2: "MOCHA",
      tagline: "BELGIAN COCOA BLEND",
      description:
        "Deep, indulgent cocoa meets bold 100% Arabica coffee, blended with Cordyceps, Turkey Tail, and Lion’s Mane extracts. A smooth functional brew crafted for clean energy, clear focus, and your daily coffee ritual.",
      subtitle: "100g • 30 Servings",
      notes: "Deep Belgian Cocoa & Bold Arabica",
      image: "/images/rich mocha front.png",
      badgeColor: "#C57D4C",
    },
    hazelnut: {
      name: "Roasted Hazelnut",
      headlineLine1: "ROASTED",
      headlineLine2: "HAZELNUT",
      tagline: "AROMATIC NUTTY BLEND",
      description:
        "Smooth roasted hazelnut meets rich 100% Arabica coffee, blended with Cordyceps, Turkey Tail, and Lion’s Mane extracts. A balanced functional brew crafted for clean energy, clear focus, and a smoother daily coffee ritual.",
      subtitle: "100g • 30 Servings",
      notes: "Aromatic Nutty & Smooth Golden Finish",
      image: "/images/roosted hazelnut front.png",
      badgeColor: "#D89B52",
    },
  };

  const activeProduct = productData[activeFlavor];

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* ========================================================================= */}
      {/* ── SPLIT-SCREEN BACKGROUND (Matching Reference Inspiration) ──────────── */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-12 pointer-events-none -z-20">
        {/* Left Side: Warm Light Sand / Oat Cream */}
        <div className="lg:col-span-7 bg-[#F4EDE4] h-full w-full relative">
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#241209_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>

        {/* Right Side: Deep Roasted Dark Espresso Split */}
        <div className="lg:col-span-5 bg-[#231209] h-full w-full relative overflow-hidden">
          {/* Ambient Warm Golden Sheen */}
          <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#C57D4C]/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-[#D89B52]/15 blur-2xl pointer-events-none" />

          {/* Watermark Vertical Brand Script in Background */}
          <div className="absolute top-1/2 -right-10 -translate-y-1/2 rotate-90 text-[120px] font-black uppercase tracking-[0.2em] text-white/[0.03] font-outfit select-none whitespace-nowrap">
            SUPERFOODS
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ── MAIN CONTENT GRID ─────────────────────────────────────────────────── */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 flex-1 items-center py-6 sm:py-10 gap-8 lg:gap-4 relative z-10">

        {/* ── LEFT COLUMN: EDITORIAL TYPOGRAPHY & BRAND MATTER ────────────────── */}
        <div className="lg:col-span-6 flex flex-col justify-center items-start text-left pr-0 lg:pr-6 space-y-5 sm:space-y-6">

          {/* Top Tag Styled in Handwritten Cursive Font (Straight & Clean Alignment) */}
          <div className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C57D4C] flex-shrink-0" />
            <span className="font-caveat text-2xl sm:text-[28px] text-[#8E4D28] font-bold tracking-wide leading-none">
              100% Arabica × Triple Functional Mushrooms
            </span>
          </div>

          {/* Giant Editorial Headline with Dynamic Product Names & Authentic Roasted Grain Texture */}
          <div
            className="flex flex-col tracking-tight leading-[0.88] select-none"
            style={{
              transform: `translate3d(${mousePos.x * -8}px, ${mousePos.y * -6}px, 0)`,
            }}
          >
            <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[108px] font-black uppercase font-outfit tracking-tight leading-[0.88] transition-all duration-300 text-texture-coffee">
              {activeProduct.headlineLine1}
            </span>

            <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[108px] font-black uppercase font-outfit tracking-tight leading-[0.88] mt-1 sm:mt-2 transition-all duration-300 text-texture-coffee">
              {activeProduct.headlineLine2}
            </span>
          </div>

          {/* Brand Story Matter with Dynamic Product Descriptions */}
          <p className="text-xs sm:text-sm md:text-[15px] font-medium leading-relaxed text-[#5C3222] max-w-lg min-h-[64px] transition-all duration-300">
            {activeProduct.description}
          </p>

          {/* Primary Action Button (Matching Reference 'BUY NOW' Pill) */}
          <div className="flex flex-wrap items-center gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
            <button
              onClick={() => openWaitlist()}
              className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-full bg-[#241209] text-[#FAF6F0] font-black text-xs sm:text-sm uppercase tracking-widest shadow-xl shadow-[#241209]/25 hover:bg-[#3D1F14] transition-all duration-300 hover:scale-105 active:scale-95 border border-[#D89B52]/40 cursor-pointer overflow-hidden"
            >
              {/* Shimmer Light Sweep */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              
              <span>Join VIP List • 20% Off</span>
              <ArrowRight className="w-4 h-4 text-[#D89B52] group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Flavor Switcher Chips */}
            <div className="flex items-center gap-2 bg-[#241209]/5 p-1 rounded-full border border-[#241209]/10">
              <button
                onClick={() => setActiveFlavor("mocha")}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeFlavor === "mocha"
                    ? "bg-[#241209] text-white shadow-sm"
                    : "text-[#241209] hover:bg-black/5"
                }`}
              >
                Mocha
              </button>
              <button
                onClick={() => setActiveFlavor("hazelnut")}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeFlavor === "hazelnut"
                    ? "bg-[#241209] text-white shadow-sm"
                    : "text-[#241209] hover:bg-black/5"
                }`}
              >
                Hazelnut
              </button>
            </div>
          </div>

          {/* Handwritten Cursive Script Accent (Matching Reference: 'wake up and smell the coffee') */}
          <div className="pt-2 sm:pt-4">
            <span className="font-caveat text-2xl sm:text-3xl text-[#8E4D28] tracking-wide transform -rotate-3 inline-block">
              wake up and smell the superfood coffee
            </span>
          </div>

        </div>

        {/* ── RIGHT COLUMN: 3D PRODUCT POUCH & FLOATING BEANS / MUSHROOMS ────── */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">

          {/* ── FLOATING BEANS & LION'S MANE MUSHROOMS (Scattered on Right Side) ── */}

          {/* Bean 1: Top-Right Large Roasted Bean */}
          <div
            className="absolute -top-4 sm:top-2 right-[2%] sm:right-[6%] w-20 sm:w-28 md:w-36 z-20 pointer-events-auto hover:scale-110 transition-transform duration-300 cursor-pointer group"
            style={{
              transform: `translate3d(${mousePos.x * -24}px, ${mousePos.y * 20}px, 0) rotate(-28deg)`,
            }}
          >
            <div className="animate-float-gentle filter drop-shadow-[0_16px_24px_rgba(0,0,0,0.5)]">
              <Image
                src="/images/coffeebean2.png"
                alt="Roasted Arabica Bean"
                width={160}
                height={160}
                className="w-full h-auto object-contain group-hover:rotate-12 transition-transform duration-300"
                priority
              />
            </div>
          </div>

          {/* Lion's Mane Extract 1: Mid-Right Floating Pom-Pom Mushroom */}
          <div
            className="absolute top-[26%] sm:top-[28%] -right-2 sm:right-[2%] w-22 sm:w-30 md:w-36 z-20 pointer-events-auto hover:scale-110 transition-transform duration-300 cursor-pointer group"
            style={{
              transform: `translate3d(${mousePos.x * 20}px, ${mousePos.y * -16}px, 0) rotate(14deg)`,
            }}
          >
            <div className="animate-float-delayed filter drop-shadow-[0_16px_24px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/lionmane.png"
                alt="Lion's Mane Mushroom Extract"
                width={170}
                height={170}
                className="w-full h-auto object-contain group-hover:rotate-6 transition-transform duration-300"
                priority
              />
            </div>
          </div>

          {/* Bean 2: Mid-Right Crisp Floating Bean */}
          <div
            className="absolute top-[60%] sm:top-[62%] right-[4%] sm:right-[8%] w-18 sm:w-24 md:w-30 z-20 pointer-events-auto hover:scale-110 transition-transform duration-300 cursor-pointer group"
            style={{
              transform: `translate3d(${mousePos.x * -18}px, ${mousePos.y * -14}px, 0) rotate(22deg)`,
            }}
          >
            <div className="animate-float-reverse filter drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/coffeebean.png"
                alt="Coffee Bean"
                width={150}
                height={150}
                className="w-full h-auto object-contain group-hover:-rotate-12 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Lion's Mane Extract 2: Mid-Left Floating Extract */}
          <div
            className="absolute top-[18%] left-0 sm:left-[6%] w-18 sm:w-24 md:w-28 z-10 pointer-events-auto hover:scale-110 transition-transform duration-300 cursor-pointer group"
            style={{
              transform: `translate3d(${mousePos.x * -16}px, ${mousePos.y * 14}px, 0) rotate(-18deg)`,
            }}
          >
            <div className="animate-float-gentle filter drop-shadow-[0_12px_18px_rgba(0,0,0,0.3)]">
              <Image
                src="/images/lionmane2.png"
                alt="Lion's Mane Extract"
                width={140}
                height={140}
                className="w-full h-auto object-contain group-hover:rotate-6 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Bean 3: Bottom-Left Crisp Coffee Bean */}
          <div
            className="absolute bottom-2 sm:bottom-6 left-[4%] sm:left-[10%] w-14 sm:w-20 md:w-24 z-10 pointer-events-auto hover:scale-110 transition-transform duration-300 cursor-pointer group"
            style={{
              transform: `translate3d(${mousePos.x * 14}px, ${mousePos.y * 12}px, 0) rotate(32deg)`,
            }}
          >
            <div className="animate-float-delayed filter drop-shadow-lg">
              <Image
                src="/images/coffeebean2.png"
                alt="Arabica Bean"
                width={110}
                height={110}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* ── CENTER 3D PRODUCT POUCH ────────────────────────────────────────── */}
          <div className="relative z-30 flex items-center justify-center">

            {/* Rotating Circular Stamp Badge on Pouch Shoulder */}
            <div
              className="absolute -right-3 sm:right-0 md:right-2 top-4 sm:top-8 z-40 pointer-events-none"
              style={{
                transform: `translate3d(${mousePos.x * -10}px, ${mousePos.y * -8}px, 0)`,
              }}
            >
              <div className="relative w-18 h-18 sm:w-22 sm:h-22 md:w-26 md:h-26 flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full animate-spin-slow fill-[#FAF6F0] select-none drop-shadow-md"
                >
                  <path
                    id="circlePathHeroSplit"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text className="text-[9.5px] font-black uppercase tracking-[0.22em] fill-[#FAF6F0]">
                    <textPath href="#circlePathHeroSplit" startOffset="0%">
                      • EXPLORE BLENDS • EXPLORE BLENDS •
                    </textPath>
                  </text>
                </svg>

                {/* Center Emblem */}
                <div className="absolute w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FAF6F0] text-[#241209] flex items-center justify-center shadow-lg border border-[#D89B52]">
                  <RotateCw className="w-3.5 h-3.5 text-[#C57D4C] animate-pulse" />
                </div>
              </div>
            </div>

            {/* Main Interactive 3D Product Pouch */}
            <div
              className="relative w-56 sm:w-68 md:w-76 lg:w-[320px] cursor-pointer perspective-1000 group"
              onMouseMove={handlePouchMouseMove}
              onMouseEnter={() => setIsHoveringPouch(true)}
              onMouseLeave={() => {
                setTilt({ rotateX: 0, rotateY: 0 });
                setIsHoveringPouch(false);
              }}
              onClick={() => setActiveFlavor(activeFlavor === "mocha" ? "hazelnut" : "mocha")}
              title="Click to toggle signature blend"
            >
              {/* Realistic Ground Shadow onto both backgrounds */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-8 bg-black/60 rounded-full blur-xl transition-all duration-300 group-hover:w-60" />

              {/* 3D Pouch Image Container */}
              <div
                className="relative transition-transform duration-200 ease-out will-change-transform filter drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]"
                style={{
                  transform: isHoveringPouch
                    ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(1.04)`
                    : `translate3d(${mousePos.x * 7}px, ${mousePos.y * 5}px, 0)`,
                }}
              >
                <Image
                  key={activeFlavor}
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  width={420}
                  height={520}
                  className="w-full h-auto object-contain transition-all duration-500 animate-in fade-in zoom-in-95"
                  priority
                />

                {/* Specular Sheen on Hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none bg-gradient-to-tr from-transparent via-white to-transparent" />

                {/* Interactive Bottom Flavor Pill on Pouch */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                  <div className="px-3.5 py-1 rounded-full bg-[#241209]/95 text-[#FAF6F0] text-[10px] sm:text-[11px] font-bold tracking-wide backdrop-blur-md border border-white/25 shadow-xl flex items-center">
                    <span>{activeProduct.name} • 100% Arabica</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Handwritten Cursive Accent */}
          <div className="absolute -bottom-2 right-4 sm:right-8 z-30 hidden sm:block">
            <span className="font-caveat text-xl sm:text-2xl text-[#D89B52] tracking-wide transform rotate-3 inline-block">
              no bloat · no crash
            </span>
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* ── CURVED WAVE MOVING BENEFITS MARQUEE (Matching Reference Inspiration) ── */}
      {/* ========================================================================= */}
      <div className="relative w-full z-20 mt-4 overflow-hidden">
        {/* Curved Wave Container */}
        <div className="w-full bg-[#241209] text-[#FAF6F0] py-3.5 sm:py-4 shadow-2xl border-y border-[#D89B52]/30 group relative overflow-hidden transform -rotate-1 sm:-rotate-0.5 scale-[1.02]">
          
          {/* Ambient Sheen */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#C57D4C]/15 via-transparent to-[#C57D4C]/15 pointer-events-none" />

          {/* Marquee Track (Double duplicate for seamless infinite loop) */}
          <div className="flex items-center animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused] cursor-pointer">
            {[
              "100% Arabica Coffee",
              "Turkey Tail (Zero Bloat & Gut Comfort)",
              "Lion's Mane (Laser Sharp Focus)",
              "Cordyceps (Clean ATP Stamina)",
              "No Acidic Stomach Burn",
              "50% Less Caffeine (~50mg)",
              "10.8 kcal & Zero Sugar",
              "100% Vegan & Plant Based",
              "Crafted in Small Batches",
              "Gluten Free Ingredients",
              "FSSAI Certified",
              "Pure Daily Splash",
              "100% Arabica Coffee",
              "Turkey Tail (Zero Bloat & Gut Comfort)",
              "Lion's Mane (Laser Sharp Focus)",
              "Cordyceps (Clean ATP Stamina)",
              "No Acidic Stomach Burn",
              "50% Less Caffeine (~50mg)",
              "10.8 kcal & Zero Sugar",
              "100% Vegan & Plant Based",
              "Crafted in Small Batches",
              "Gluten Free Ingredients",
              "FSSAI Certified",
              "Pure Daily Splash",
            ].map((benefit, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-3 sm:gap-4 mx-4 sm:mx-6 text-xs sm:text-[13px] font-black uppercase tracking-[0.2em] text-[#FAF6F0] hover:text-[#D89B52] transition-colors duration-200"
              >
                <span className="text-[#D89B52] text-sm sm:text-base font-black">✦</span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* ── FOOTER STATUS / SOCIAL STRIP (Matching Reference) ──────────────────── */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 py-3.5 border-t border-black/5 items-center text-xs relative z-10">
        
        {/* Left: Scroll cue */}
        <div className="lg:col-span-7 flex items-center gap-4 text-[#5C3222]/80 font-bold uppercase tracking-widest text-[10px]">
          <span className="inline-block w-4 h-6 rounded-full border-2 border-[#5C3222]/40 relative">
            <span className="w-1 h-1.5 bg-[#5C3222] rounded-full absolute top-1 left-1/2 -translate-x-1/2 animate-bounce" />
          </span>
          <span>Scroll to explore the science & benefits</span>
        </div>

        {/* Right: Social & Location Meta on Dark Split */}
        <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-6 text-[#FAF6F0]/70 font-semibold text-[11px] pt-2 lg:pt-0">
          <span className="hidden sm:inline text-white/50 text-[10px] uppercase tracking-wider">
            Coffee co. 2026 • Hyderabad
          </span>

          <div className="flex items-center gap-3 text-white/80">
            <span className="text-[10px] uppercase tracking-wider text-white/50">Follow Us On:</span>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D89B52] transition-colors p-1"
              aria-label="Instagram"
              title="Instagram"
            >
              <Share2 className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://wa.me/?text=Hi%20MYNE%20Superfoods%20team,%20I%27d%20like%20to%20learn%20more!"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#25D366] transition-colors p-1 flex items-center justify-center"
              aria-label="WhatsApp"
              title="Chat on WhatsApp"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D89B52] transition-colors p-1"
              aria-label="Global Store"
              title="Global Store"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
