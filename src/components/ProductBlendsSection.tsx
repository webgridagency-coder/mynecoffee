"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ArrowRight, Coffee } from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

interface ProductBlendsSectionProps {
  onOpenWaitlist?: () => void;
}

export default function ProductBlendsSection({ onOpenWaitlist }: ProductBlendsSectionProps) {
  const contextOpenWaitlist = useWaitlist();
  const openWaitlist = onOpenWaitlist ?? contextOpenWaitlist;
  const products = [
    {
      id: "rich-mocha",
      name: "Rich Mocha",
      tagline: "Deep, indulgent cocoa paired with bold roast Arabica coffee",
      description:
        "Deep, indulgent cocoa paired with bold roast Arabica coffee. Formulated with Turkey Tail, Lion's Mane, and Cordyceps for clean energy, sharp focus, and zero stomach bloating.",
      image: "/images/rich mocha front.png",
      netWeight: "100g (30 Servings)",
      servingSize: "1 Teaspoon (~3.3g)",
      caffeine: "~50mg (approx. 50% less than standard coffee)",
      calories: "10.8 kcal",
      flavorProfile: "Rich dark cocoa with roasted chocolate malt undertones",
      ingredients: [
        "Arabica Coffee Powder",
        "Cordyceps Mushroom Extract",
        "Turkey Tail Mushroom Extract",
        "Lion's Mane Mushroom Extract",
        "Natural Identical Mocha Flavors",
      ],
      badge: "Signature Blend",
      color: "#3D1F14",
    },
    {
      id: "roasted-hazelnut",
      name: "Roasted Hazelnut",
      tagline: "Smooth, aromatic roasted hazelnut notes with a rich finish",
      description:
        "Smooth, aromatic roasted hazelnut notes with a rich finish. Your daily functional brew for sustained stamina and smooth digestion.",
      image: "/images/roosted hazelnut front.png",
      netWeight: "100g (30 Servings)",
      servingSize: "1 Teaspoon (~3.3g)",
      caffeine: "~50mg (approx. 50% less than standard coffee)",
      calories: "10.8 kcal",
      flavorProfile: "Toasted hazelnut aromatics with smooth caramel notes",
      ingredients: [
        "Arabica Coffee Powder",
        "Cordyceps Mushroom Extract",
        "Turkey Tail Mushroom Extract",
        "Lion's Mane Mushroom Extract",
        "Natural Identical Hazelnut Flavors",
      ],
      badge: "Customer Favorite",
      color: "#5C3222",
    },
  ];

  return (
    <section id="blends" className="py-20 bg-[#F4EEE5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
            <Coffee className="w-3.5 h-3.5 text-[#D89B52]" />
            <span>Instant Functional Powder Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
            Two Signature Blends. <br />
            <span className="text-[#C57D4C]">Zero Compromise.</span>
          </h2>
          <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
            Engineered for daily convenience. Mixes effortlessly in hot or cold water, oat milk, or almond milk in just 5 seconds.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {products.map((p) => (
            <div
              key={p.id}
              className="group rounded-3xl bg-white border border-[#3D1F14]/15 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Product Header & Visual */}
              <div className="p-8 pb-4 relative bg-gradient-to-b from-[#FAF6F0] to-white flex flex-col items-center">
                {/* Top Badge */}
                <div className="w-full flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-[11px] font-bold uppercase tracking-wider">
                    {p.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#C57D4C]/15 text-[#3D1F14] text-[11px] font-bold uppercase tracking-wider border border-[#C57D4C]/30">
                    Coming Soon • VIP 20% Off
                  </span>
                </div>

                {/* Main Product Render */}
                <div className="relative w-56 sm:w-64 h-64 sm:h-72 my-2 transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={320}
                    height={380}
                    className="w-full h-full object-contain filter drop-shadow-xl"
                  />
                </div>

                {/* Title & Flavor Tagline */}
                <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight text-[#27140C] text-center mt-2">
                  {p.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C3222] font-semibold text-center mt-1 max-w-md">
                  {p.tagline}
                </p>
              </div>

              {/* Specs & Detailed Information */}
              <div className="p-8 pt-4 space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-[#5C3222] leading-relaxed border-t border-[#3D1F14]/10 pt-4">
                    {p.description}
                  </p>

                  {/* Clean Feature Highlights */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#27140C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C57D4C]" />
                      <span>100% Micro-Ground Arabica Coffee</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#27140C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#456254]" />
                      <span>Turkey Tail • Lion&apos;s Mane • Cordyceps</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#27140C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D89B52]" />
                      <span>~50mg Clean Caffeine • Zero Added Sugar</span>
                    </div>
                  </div>
                </div>

                {/* Pre-Order & Detail Action Buttons */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href={`/shop/${p.id}`}
                    className="w-full py-4 rounded-xl bg-white border-2 border-[#27140C] text-[#27140C] text-xs font-black uppercase tracking-widest hover:bg-[#F4EEE5] transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 text-[#C57D4C] group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <button
                    onClick={() => openWaitlist(p.id === "rich-mocha" ? "mocha" : "hazelnut")}
                    className="w-full py-4 rounded-xl bg-[#27140C] text-[#FAF6F0] text-xs font-black uppercase tracking-widest hover:bg-[#3D1F14] transition-all flex items-center justify-center gap-2 group shadow-lg cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#D89B52] group-hover:rotate-12 transition-transform" />
                    <span>Join Waitlist</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
