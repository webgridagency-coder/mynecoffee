"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ShieldCheck, Leaf } from "lucide-react";

export default function BrandStorySection() {
  return (
    <section id="story" className="py-20 bg-[#FAF6F0] relative overflow-hidden border-t border-[#3D1F14]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Story Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden bg-[#27140C] text-[#FAF6F0] p-8 sm:p-10 shadow-2xl border border-[#D89B52]/30">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C57D4C]/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-[#D89B52] mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Daily Mission</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight leading-tight">
                No Bloat. No Crash. <br />
                <span className="text-[#D89B52]">Pure Daily Splash.</span>
              </h3>

              <p className="mt-4 text-xs sm:text-sm text-white/80 leading-relaxed">
                Standard coffee comes with undesirable side effects: acidic stomach burn, bloating, jittery spikes, and mid-afternoon fatigue.
              </p>

              <p className="mt-3 text-xs sm:text-sm text-white/80 leading-relaxed">
                MYNE Superfoods bridges the gap between artisan coffee flavor and high-potency functional wellness, combining pure Arabica beans with Turkey Tail, Lion&apos;s Mane, and Cordyceps.
              </p>

              {/* Quality Compliance Pill */}
              <div className="mt-6 pt-6 border-t border-white/15 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#456254]" />
                  <div>
                    <div className="font-bold text-white">FSSAI Certified</div>
                    <div className="text-[10px] text-white/60">Food-grade sealable pouches</div>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-[#D89B52]/20 text-[#D89B52] font-bold text-[11px]">
                  100% Vegan
                </div>
              </div>
            </div>

            {/* Floating mushroom accent thumbnail */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-white p-3 shadow-xl border border-[#3D1F14]/15">
              <Image
                src="/images/lionmane.png"
                alt="Lion's Mane Extract"
                width={120}
                height={120}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Column: Brand Core Claims & Pillar Cards */}
          <div className="lg:col-span-7 space-y-6">
            
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
                <Leaf className="w-3.5 h-3.5 text-[#D89B52]" />
                <span>The Modern Wellness Standard</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
                Real Coffee Blended With <br />
                <span className="text-[#C57D4C]">Functional Biology</span>
              </h2>
            </div>

            {/* 4 Brand Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-[#3D1F14]/10 shadow-sm space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#456254]/15 text-[#456254] flex items-center justify-center font-bold">
                  🌿
                </div>
                <h4 className="text-sm font-bold uppercase text-[#27140C]">100% Vegan & Plant-Based</h4>
                <p className="text-xs text-[#5C3222] leading-relaxed">
                  Cruelty-free, dairy-free, and formulated exclusively with sustainably harvested Arabica beans and mushroom fruiting bodies.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#3D1F14]/10 shadow-sm space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#C57D4C]/15 text-[#C57D4C] flex items-center justify-center font-bold">
                  🚫
                </div>
                <h4 className="text-sm font-bold uppercase text-[#27140C]">Zero Added Sugar</h4>
                <p className="text-xs text-[#5C3222] leading-relaxed">
                  Only 10.8 kcal per serving with 0g sugars and 0g fat. Completely keto, paleo, and diabetic friendly.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#3D1F14]/10 shadow-sm space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#D89B52]/15 text-[#3D1F14] flex items-center justify-center font-bold">
                  🛡️
                </div>
                <h4 className="text-sm font-bold uppercase text-[#27140C]">Stomach-Friendly & Low-Acidity</h4>
                <p className="text-xs text-[#5C3222] leading-relaxed">
                  Turkey Tail extract neutralizes coffee acidity, delivering all the flavor with zero morning heartburn or acid reflux.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#3D1F14]/10 shadow-sm space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#3D1F14]/10 text-[#3D1F14] flex items-center justify-center font-bold">
                  ⚡
                </div>
                <h4 className="text-sm font-bold uppercase text-[#27140C]">Clean Sustained Stamina</h4>
                <p className="text-xs text-[#5C3222] leading-relaxed">
                  Cordyceps increases cellular ATP and oxygen delivery, eliminating caffeine spikes and post-coffee afternoon crashes.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
