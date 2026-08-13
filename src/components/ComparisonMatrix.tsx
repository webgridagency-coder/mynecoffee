"use client";

import React from "react";
import { Check, X, Sparkles } from "lucide-react";

export default function ComparisonMatrix() {
  const comparisons = [
    {
      feature: "Stomach Acidity & Bloating",
      myne: "Neutral & Gentle (Turkey Tail Prebiotics balance gut pH)",
      regular: "High Acidity (Causes heartburn, reflux & bloating)",
      mynePositive: true,
    },
    {
      feature: "Energy Curve & Afternoon Crash",
      myne: "Sustained all-day vitality via Cordyceps ATP release",
      regular: "Rapid spike followed by 2 PM exhaustion & slump",
      mynePositive: true,
    },
    {
      feature: "Caffeine Content Per Cup",
      myne: "~50mg (50% lower, balanced smooth stimulation)",
      regular: "120mg - 160mg (Overstimulating and jitter-prone)",
      mynePositive: true,
    },
    {
      feature: "Brain Clarity & Focus",
      myne: "Lion's Mane stimulates NGF for razor-sharp focus",
      regular: "Zero cognitive support; increases nervous anxiety",
      mynePositive: true,
    },
    {
      feature: "Preparation Time",
      myne: "5 Seconds (Instantly dissolves hot or cold liquid)",
      regular: "10-15 Minutes (Messy grinder, filters, cleanup)",
      mynePositive: true,
    },
    {
      feature: "Dietary & Allergen Profile",
      myne: "100% Vegan, Zero Added Sugar, Dairy-Free, FSSAI Certified",
      regular: "Varies, often laden with dairy creamers and sugars",
      mynePositive: true,
    },
  ];

  return (
    <section className="py-20 bg-[#F4EEE5] border-t border-[#3D1F14]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D89B52]" />
            <span>The Daily Upgrade</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
            MYNE Superfoods vs <br />
            <span className="text-[#C57D4C]">Traditional Coffee</span>
          </h2>
          <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
            See why thousands of health-conscious high performers are ditching standard acidic coffee for MYNE&apos;s functional triple mushroom brew.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-3xl bg-white border border-[#3D1F14]/15 shadow-xl overflow-hidden">
          <div className="grid grid-cols-12 bg-[#27140C] text-[#FAF6F0] p-4 sm:p-6 text-xs sm:text-sm font-bold uppercase tracking-wider">
            <div className="col-span-4 sm:col-span-4 flex items-center">Benefits & Metrics</div>
            <div className="col-span-4 sm:col-span-4 text-center text-[#D89B52] flex items-center justify-center gap-1.5 font-black font-outfit text-sm sm:text-base">
              <span>MYNE Superfoods</span>
            </div>
            <div className="col-span-4 sm:col-span-4 text-center text-white/60">Standard Coffee</div>
          </div>

          <div className="divide-y divide-[#3D1F14]/10">
            {comparisons.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-6 items-center text-xs sm:text-sm hover:bg-[#FAF6F0]/60 transition-colors"
              >
                <div className="col-span-4 sm:col-span-4 font-bold text-[#27140C]">
                  {row.feature}
                </div>

                <div className="col-span-4 sm:col-span-4 px-2 sm:px-4 text-center font-bold text-[#3D1F14] flex items-center justify-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#456254]/15 text-[#456254] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-[11px] sm:text-xs text-left">{row.myne}</span>
                </div>

                <div className="col-span-4 sm:col-span-4 px-2 sm:px-4 text-center text-[#5C3222]/70 flex items-center justify-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                    <X className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-[11px] sm:text-xs text-left">{row.regular}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
