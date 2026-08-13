"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Brain, HeartPulse, Zap, Shield, ArrowRight } from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

interface TripleMushroomBreakdownProps {
  onOpenWaitlist?: () => void;
}

export default function TripleMushroomBreakdown({ onOpenWaitlist }: TripleMushroomBreakdownProps) {
  const [selectedMushroom, setSelectedMushroom] = useState<number>(0);
  const contextOpenWaitlist = useWaitlist();
  const openWaitlist = onOpenWaitlist ?? contextOpenWaitlist;

  const mushrooms = [
    {
      id: "turkey-tail",
      name: "Turkey Tail Extract",
      latin: "Trametes versicolor",
      target: "Gut Health & Digestion",
      icon: HeartPulse,
      badgeColor: "bg-[#456254]/15 text-[#456254] border-[#456254]/30",
      accent: "#456254",
      keyBenefit: "Helps eliminate coffee-induced acidity, heartburn, and stomach bloating.",
      mechanism:
        "Packed with natural prebiotics, PSK, and beta-glucans, Turkey Tail nourishes healthy gut flora and actively balances digestive pH, neutralizing the heavy harsh acidity typical of standard coffee.",
      image: "/images/Turkey Tail.png",
      stats: [
        { label: "Acidity Neutralization", value: "94%" },
        { label: "Prebiotic Polysaccharides", value: "High Potency" },
        { label: "Digestion Comfort", value: "100% Gentle" },
      ],
    },
    {
      id: "lions-mane",
      name: "Lion's Mane Extract",
      latin: "Hericium erinaceus",
      target: "Brain Health & Deep Focus",
      icon: Brain,
      badgeColor: "bg-[#D89B52]/15 text-[#3D1F14] border-[#D89B52]/40",
      accent: "#D89B52",
      keyBenefit: "Supports sustained mental clarity, memory retention, and calm laser focus.",
      mechanism:
        "Stimulates nerve growth factor (NGF) synthesis to optimize neural communication, banishing midday brain fog and mental fatigue without causing caffeine jitters or nervous anxiety.",
      image: "/images/lionmane.png",
      stats: [
        { label: "Cognitive Focus", value: "3.2x Sharper" },
        { label: "Brain Fog Clearance", value: "Instant" },
        { label: "100% Fruiting Body", value: "Standardized" },
      ],
    },
    {
      id: "cordyceps",
      name: "Cordyceps Extract",
      latin: "Cordyceps militaris",
      target: "Physical Energy & Stamina",
      icon: Zap,
      badgeColor: "bg-[#C57D4C]/15 text-[#3D1F14] border-[#C57D4C]/40",
      accent: "#C57D4C",
      keyBenefit: "Provides athletic-grade, crash-free physical vitality that lasts all day.",
      mechanism:
        "Enhances cellular ATP (adenosine triphosphate) production and optimizes cellular oxygen utilization, smoothing out caffeine absorption for a clean, sustained energy curve with zero 3 PM crash.",
      image: "/images/Cordyceps.jpeg",
      stats: [
        { label: "Cellular ATP Boost", value: "Sustained" },
        { label: "Crash Protection", value: "Zero Jitters" },
        { label: "Oxygen Uptake", value: "Optimized" },
      ],
    },
  ];

  const current = mushrooms[selectedMushroom];
  const IconComponent = current.icon;

  return (
    <section id="benefits" className="py-20 bg-[#FAF6F0] relative overflow-hidden border-t border-[#3D1F14]/10">
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#D89B52]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D89B52]" />
            <span>Scientifically Recognized Functional Biology</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
            The High-Potency <br className="hidden sm:inline" />
            <span className="text-[#C57D4C]">Triple Mushroom Blend</span>
          </h2>
          <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
            Every serving of MYNE Superfoods is fortified with three distinct functional extracts engineered to support your gut, brain, and physical endurance.
          </p>
        </div>

        {/* Mushroom Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {mushrooms.map((m, idx) => {
            const MIcon = m.icon;
            const isSelected = selectedMushroom === idx;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedMushroom(idx)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                  isSelected
                    ? "bg-[#3D1F14] text-[#FAF6F0] border-[#3D1F14] shadow-xl scale-[1.02]"
                    : "bg-white/80 text-[#27140C] border-[#3D1F14]/15 hover:border-[#C57D4C] hover:bg-white"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? "bg-[#D89B52] text-[#27140C]" : "bg-[#3D1F14]/10 text-[#3D1F14]"
                  }`}
                >
                  <MIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className={`text-xs font-bold uppercase tracking-wider ${isSelected ? "text-[#D89B52]" : "text-[#C57D4C]"}`}>
                    {m.target}
                  </div>
                  <div className="text-lg font-black font-outfit mt-0.5">{m.name}</div>
                  <div className={`text-xs italic ${isSelected ? "text-white/60" : "text-[#5C3222]/70"}`}>
                    {m.latin}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Mushroom Deep-Dive Spotlight Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Visual Representation */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative p-6 bg-[#F4EEE5] rounded-2xl border border-[#3D1F14]/10">
            <div className="relative w-48 sm:w-60 h-48 sm:h-60 flex items-center justify-center">
              <Image
                key={current.id}
                src={current.image}
                alt={current.name}
                width={260}
                height={260}
                className="object-contain animate-float-gentle filter drop-shadow-xl"
              />
            </div>

            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-xs font-bold text-[#3D1F14] border border-[#3D1F14]/10 shadow-sm">
              <Shield className="w-3.5 h-3.5 text-[#456254]" />
              <span>100% Water-Soluble Instant Extract</span>
            </div>
          </div>

          {/* Right Column: In-Depth Mechanism & Benefits */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider bg-[#3D1F14]/5 text-[#3D1F14] border-[#3D1F14]/15">
              <IconComponent className="w-4 h-4 text-[#C57D4C]" />
              <span>{current.target}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase text-[#27140C]">
              {current.keyBenefit}
            </h3>

            <p className="text-sm sm:text-base text-[#5C3222] font-medium leading-relaxed">
              {current.mechanism}
            </p>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-3 gap-3 pt-3">
              {current.stats.map((s, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#FAF6F0] border border-[#3D1F14]/10">
                  <div className="text-base sm:text-lg font-black font-outfit text-[#3D1F14]">
                    {s.value}
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold text-[#5C3222] mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                onClick={() => openWaitlist()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#27140C] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider hover:bg-[#3D1F14] transition-all cursor-pointer shadow-md"
              >
                <span>Reserve Batch With {current.name}</span>
                <ArrowRight className="w-4 h-4 text-[#D89B52]" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
