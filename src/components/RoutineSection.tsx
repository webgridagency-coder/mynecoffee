"use client";

import React from "react";
import { Sparkles, Coffee, Droplets, Heart, Check, Clock } from "lucide-react";

export default function RoutineSection() {
  const steps = [
    {
      step: "01",
      name: "Scoop",
      icon: Coffee,
      title: "Add 1 Teaspoon (~3.3g)",
      description:
        "Add 1 rounded teaspoon of MYNE instant functional powder into your favorite mug or tumbler.",
      tag: "100g / 30 Servings",
    },
    {
      step: "02",
      name: "Pour",
      icon: Droplets,
      title: "150ml - 200ml Liquid",
      description:
        "Pour hot or cold water, dairy milk, or your favorite plant-based milk (oat, almond, or soy milk).",
      tag: "Hot or Iced Brew",
    },
    {
      step: "03",
      name: "Sweeten",
      icon: Heart,
      title: "Optional Natural Sweetener",
      description:
        "MYNE has zero sugar naturally. Add raw honey, maple syrup, or monk fruit to suit your sweet preference.",
      tag: "Zero Added Sugar",
    },
    {
      step: "04",
      name: "Stir & Enjoy",
      icon: Clock,
      title: "Ready in 5 Seconds",
      description:
        "Stir thoroughly for 5 seconds until fully dissolved. Experience smooth focus, zero acidity, and no crash.",
      tag: "No Bloat Guarantee",
    },
  ];

  return (
    <section id="routine" className="py-20 bg-[#FAF6F0] border-t border-[#3D1F14]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D89B52]" />
            <span>Effortless Daily Preparation</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
            Your 4-Step <br />
            <span className="text-[#C57D4C]">Morning Functional Ritual</span>
          </h2>
          <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
            No espresso machine, no French press, and no mess. Ultra-fine micro-ground Arabica and dual-extracted mushroom powders dissolve seamlessly in seconds.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => {
            const SIcon = s.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black font-outfit text-[#C57D4C]/40 group-hover:text-[#C57D4C] transition-colors">
                      {s.step}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#FAF6F0] text-[#3D1F14] flex items-center justify-center border border-[#3D1F14]/10 group-hover:bg-[#3D1F14] group-hover:text-[#FAF6F0] transition-colors">
                      <SIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-outfit text-[#27140C] uppercase">
                    {s.name}
                  </h3>
                  <div className="text-xs font-bold text-[#C57D4C] mt-0.5">
                    {s.title}
                  </div>

                  <p className="text-xs text-[#5C3222] mt-3 leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#3D1F14]/10 flex items-center gap-1.5 text-[10px] font-bold text-[#456254] uppercase">
                  <Check className="w-3.5 h-3.5 text-[#456254]" />
                  <span>{s.tag}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
