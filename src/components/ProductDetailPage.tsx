"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Star,
  Coffee,
  HeartPulse,
  Brain,
  Zap,
  ShieldCheck,
  Leaf,
  CheckCircle2,
  ArrowRight,
  Droplets,
  Clock,
  Flame,
  Check,
} from "lucide-react";
import { useWaitlist, WaitlistFlavor } from "@/components/WaitlistContext";

export interface ProductData {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  category: string;
  price: string;
  mrp: string;
  discountBadge: string;
  rating: number;
  reviewsCount: number;
  description: string;
  notes: string;
  roastLevel: string;
  aroma: string;
  mouthfeel: string;
  weight: string;
  servings: string;
  servingSize: string;
  caffeine: string;
  calories: string;
  sugar: string;
  gallery: Array<{ src: string; alt: string; label: string }>;
  ingredients: string[];
  mushroomBreakdown: Array<{
    name: string;
    latin: string;
    dose: string;
    role: string;
    icon: typeof HeartPulse;
    color: string;
  }>;
  nutrition: Array<{ label: string; perServing: string; dailyValue: string }>;
  recipes: Array<{ name: string; time: string; steps: string; temp: string }>;
  reviews: Array<{ name: string; role: string; comment: string; rating: number; tag: string }>;
}

export const PRODUCTS_MAP: Record<string, ProductData> = {
  "rich-mocha": {
    slug: "rich-mocha",
    name: "Rich Mocha",
    tagline: "Belgian Cocoa & 100% Arabica Superfood Coffee",
    headline: "Dark Cocoa. Soft Landing.",
    category: "Signature Dark Cocoa Blend",
    price: "₹899",
    mrp: "₹1,199",
    discountBadge: "VIP 20% Off Launch Pass",
    rating: 4.95,
    reviewsCount: 142,
    description:
      "Deep, indulgent Belgian cocoa paired with bold micro-ground 100% Arabica coffee, fortified with dual-extracted Turkey Tail, Lion's Mane, and Cordyceps extracts. A luxurious, comforting cup engineered for all-day focus, clean stamina, and zero stomach acidity.",
    notes: "Deep Belgian cocoa, dark chocolate malt, and velvety Arabica roast",
    roastLevel: "Medium-Dark Artisan Roast",
    aroma: "Rich roasted cocoa nibs with subtle earthy adaptogen undertones",
    mouthfeel: "Silky, full-bodied, and deeply satisfying",
    weight: "100g",
    servings: "30 Full Servings",
    servingSize: "~3.3g (1 Rounded Teaspoon)",
    caffeine: "~50mg (50% less than standard coffee)",
    calories: "10.8 kcal",
    sugar: "0g Added Sugar",
    gallery: [
      { src: "/images/rich mocha front.png", alt: "MYNE Rich Mocha 100g Stand-up Pouch", label: "Pouch Front" },
      { src: "/images/rich_mocha_cup.png", alt: "Prepared Rich Mocha in glass cup with Belgian cocoa dusting", label: "Fresh Brew" },
      { src: "/images/myne-ritual-still-life.png", alt: "MYNE morning ritual setup with beans and mushrooms", label: "Ritual Still Life" },
      { src: "/images/myne-ingredient-constellation.png", alt: "Turkey Tail, Lion's Mane, and Cordyceps extracts", label: "Ingredients" },
    ],
    ingredients: [
      "100% Micro-Ground Arabica Coffee Powder",
      "Turkey Tail Mushroom Extract (Trametes versicolor)",
      "Lion's Mane Mushroom Extract (Hericium erinaceus)",
      "Cordyceps Mushroom Extract (Cordyceps militaris)",
      "Nature Identical Belgian Cocoa Flavour Notes",
    ],
    mushroomBreakdown: [
      {
        name: "Turkey Tail Extract",
        latin: "Trametes versicolor",
        dose: "Standardized Dual Extract",
        role: "Prebiotic PSK neutralizes coffee acidity, soothes gut lining, and prevents bloating.",
        icon: HeartPulse,
        color: "#456254",
      },
      {
        name: "Lion's Mane Extract",
        latin: "Hericium erinaceus",
        dose: "100% Fruiting Body",
        role: "Stimulates Nerve Growth Factor (NGF) for razor-sharp cognitive focus and memory retention.",
        icon: Brain,
        color: "#C57D4C",
      },
      {
        name: "Cordyceps Extract",
        latin: "Cordyceps militaris",
        dose: "High-Potency Bioactive",
        role: "Enhances cellular ATP energy synthesis and oxygen uptake to eliminate the 2 PM crash.",
        icon: Zap,
        color: "#D89B52",
      },
    ],
    nutrition: [
      { label: "Energy / Calories", perServing: "10.8 kcal", dailyValue: "< 1%" },
      { label: "Total Carbohydrates", perServing: "1.8g", dailyValue: "< 1%" },
      { label: "Added Sugars", perServing: "0.0g", dailyValue: "0%" },
      { label: "Total Dietary Fibre", perServing: "0.9g", dailyValue: "3.2%" },
      { label: "Total Fat", perServing: "0.1g", dailyValue: "0%" },
      { label: "Protein", perServing: "0.7g", dailyValue: "1.4%" },
      { label: "Caffeine", perServing: "~50mg", dailyValue: "Balanced" },
      { label: "Standardized Beta-Glucans", perServing: "> 30%", dailyValue: "Clinical" },
    ],
    recipes: [
      {
        name: "Morning Velvet Hot Mocha",
        time: "5 Seconds",
        temp: "Hot Brew",
        steps: "Add 1 rounded teaspoon (3.3g) into 180ml hot water or warm oat milk. Stir vigorously for 5 seconds until silky foam appears.",
      },
      {
        name: "Iced Cocoa Power Brew",
        time: "10 Seconds",
        temp: "Iced Pour",
        steps: "Dissolve 1 teaspoon in 50ml warm water, pour over a tall glass filled with ice cubes, and top with chilled almond or oat milk.",
      },
      {
        name: "Superfood Protein Smoothie",
        time: "60 Seconds",
        temp: "Blended",
        steps: "Blend 1 scoop of Rich Mocha with 1 frozen banana, 1 scoop plant protein, and 250ml plant milk for a pre-workout focus boost.",
      },
    ],
    reviews: [
      {
        name: "Dr. Ananya Rao",
        role: "Functional Nutritionist",
        comment:
          "I usually get severe acid reflux from commercial coffee. MYNE Rich Mocha completely changed my mornings—zero burn, zero bloat, and the Belgian cocoa flavor is remarkably rich.",
        rating: 5,
        tag: "Verified Beta Taster",
      },
      {
        name: "Vikram Mehta",
        role: "Tech Founder & Creator",
        comment:
          "The Lion's Mane and Cordyceps combo is legit. I get 5–6 hours of sustained deep work without the fidgety caffeine crash I used to get from 3 espressos.",
        rating: 5,
        tag: "Verified Early Reservation",
      },
      {
        name: "Pooja Sharma",
        role: "Design Lead",
        comment:
          "It dissolves in seconds in cold oat milk! Tastes like a high-end iced mocha from a specialty café with none of the sugar guilt.",
        rating: 5,
        tag: "First Batch VIP",
      },
    ],
  },
  "roasted-hazelnut": {
    slug: "roasted-hazelnut",
    name: "Roasted Hazelnut",
    tagline: "Aromatic Toasted Nut & 100% Arabica Superfood Coffee",
    headline: "Golden Hour In A Cup.",
    category: "Aromatic Nutty Blend",
    price: "₹899",
    mrp: "₹1,199",
    discountBadge: "VIP 20% Off Launch Pass",
    rating: 4.96,
    reviewsCount: 128,
    description:
      "Smooth, aromatic roasted hazelnut notes paired with rich 100% Arabica coffee, enriched with dual-extracted Turkey Tail, Lion's Mane, and Cordyceps extracts. A balanced functional morning brew designed for calm mental stamina, gut comfort, and a smoother start to the day.",
    notes: "Toasted hazelnut aromatics, golden caramel warmth, and velvety finish",
    roastLevel: "Smooth Golden Medium Roast",
    aroma: "Freshly roasted hazelnuts, warm caramel, and buttery roasted Arabica",
    mouthfeel: "Smooth, velvety, and exceptionally comforting",
    weight: "100g",
    servings: "30 Full Servings",
    servingSize: "~3.3g (1 Rounded Teaspoon)",
    caffeine: "~50mg (50% less than standard coffee)",
    calories: "10.8 kcal",
    sugar: "0g Added Sugar",
    gallery: [
      { src: "/images/roosted hazelnut front.png", alt: "MYNE Roasted Hazelnut 100g Stand-up Pouch", label: "Pouch Front" },
      { src: "/images/roasted_hazelnut_cup.png", alt: "Iced Roasted Hazelnut with oat milk swirls in tall glass", label: "Iced Brew" },
      { src: "/images/Create_mushroom_coffee_photos_2K_202608081812.jpeg", alt: "MYNE coffee ritual and morning ingredients", label: "Ritual Still Life" },
      { src: "/images/myne-ingredient-constellation.png", alt: "Active mushroom extracts and Arabica beans", label: "Extracts" },
    ],
    ingredients: [
      "100% Micro-Ground Arabica Coffee Powder",
      "Turkey Tail Mushroom Extract (Trametes versicolor)",
      "Lion's Mane Mushroom Extract (Hericium erinaceus)",
      "Cordyceps Mushroom Extract (Cordyceps militaris)",
      "Nature Identical Roasted Hazelnut Flavour Notes",
    ],
    mushroomBreakdown: [
      {
        name: "Turkey Tail Extract",
        latin: "Trametes versicolor",
        dose: "Standardized Dual Extract",
        role: "Natural prebiotic polysaccharides neutralize gastric acidity and promote healthy gut flora.",
        icon: HeartPulse,
        color: "#456254",
      },
      {
        name: "Lion's Mane Extract",
        latin: "Hericium erinaceus",
        dose: "100% Fruiting Body",
        role: "Stimulates NGF neurogenesis for mental agility, fast processing speed, and clear thinking.",
        icon: Brain,
        color: "#C57D4C",
      },
      {
        name: "Cordyceps Extract",
        latin: "Cordyceps militaris",
        dose: "High-Potency Bioactive",
        role: "Boosts cellular ATP synthesis and oxygen delivery to provide steady endurance with zero slump.",
        icon: Zap,
        color: "#D89B52",
      },
    ],
    nutrition: [
      { label: "Energy / Calories", perServing: "10.8 kcal", dailyValue: "< 1%" },
      { label: "Total Carbohydrates", perServing: "1.8g", dailyValue: "< 1%" },
      { label: "Added Sugars", perServing: "0.0g", dailyValue: "0%" },
      { label: "Total Dietary Fibre", perServing: "0.9g", dailyValue: "3.2%" },
      { label: "Total Fat", perServing: "0.1g", dailyValue: "0%" },
      { label: "Protein", perServing: "0.7g", dailyValue: "1.4%" },
      { label: "Caffeine", perServing: "~50mg", dailyValue: "Balanced" },
      { label: "Standardized Beta-Glucans", perServing: "> 30%", dailyValue: "Clinical" },
    ],
    recipes: [
      {
        name: "Golden Iced Hazelnut Latte",
        time: "10 Seconds",
        temp: "Iced Pour",
        steps: "Dissolve 1 rounded teaspoon in 40ml warm water, pour over ice cubes, and top with 160ml creamy oat milk or soy milk.",
      },
      {
        name: "Warm Morning Hazelnut Ritual",
        time: "5 Seconds",
        temp: "Hot Brew",
        steps: "Stir 1 teaspoon into 180ml hot water (85°C). Add a drop of raw honey or maple syrup if you prefer a subtle sweetness.",
      },
      {
        name: "Hazelnut Bulletproof Focus Brew",
        time: "30 Seconds",
        temp: "Frothy Warm",
        steps: "Whisk 1 teaspoon with hot water, 1 teaspoon MCT oil, and a splash of coconut cream for sustained morning ketosis.",
      },
    ],
    reviews: [
      {
        name: "Rohan Varma",
        role: "Software Architect",
        comment:
          "The aroma when you open the pouch is incredible. Smells like freshly roasted hazelnuts from an artisan café, but with the functional mental clarity of Lion's Mane.",
        rating: 5,
        tag: "Verified Early Reservation",
      },
      {
        name: "Sneha Nair",
        role: "Yoga & Mindfulness Coach",
        comment:
          "I stopped drinking standard coffee two years ago due to acidity. MYNE Roasted Hazelnut gave me my morning coffee joy back with completely gentle digestion.",
        rating: 5,
        tag: "Verified Beta Taster",
      },
      {
        name: "Amitabh Sen",
        role: "Product Manager",
        comment:
          "The 50mg caffeine dose is perfection. Clean energy that carries through my 2 PM meetings without any afternoon coffee cravings.",
        rating: 5,
        tag: "First Batch VIP",
      },
    ],
  },
};

export default function ProductDetailPage({ productSlug }: { productSlug: string }) {
  const product = PRODUCTS_MAP[productSlug] || PRODUCTS_MAP["rich-mocha"];
  const otherProduct =
    product.slug === "rich-mocha" ? PRODUCTS_MAP["roasted-hazelnut"] : PRODUCTS_MAP["rich-mocha"];

  const openWaitlist = useWaitlist();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"flavor" | "science" | "nutrition" | "recipes">("flavor");
  const [selectedPack, setSelectedPack] = useState<"single" | "twin">("single");

  const waitlistFlavor: WaitlistFlavor =
    selectedPack === "twin"
      ? "both"
      : product.slug === "rich-mocha"
      ? "mocha"
      : "hazelnut";

  return (
    <div className="bg-[#FAF6F0] min-h-screen text-[#27140C] overflow-x-hidden">
      {/* Breadcrumb Navigation */}
      <div className="border-b border-[#3D1F14]/10 bg-[#F4EEE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-3 flex items-center gap-2 text-xs font-bold text-[#5C3222]">
          <Link href="/" className="hover:text-[#C57D4C] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#C57D4C] transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-[#27140C] font-black uppercase">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* ========================================================================= */}
          {/* ── LEFT COLUMN: INTERACTIVE PRODUCT GALLERY ──────────────────────────── */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 space-y-4 sticky top-24">
            {/* Main Active Image Display */}
            <div className="relative aspect-square w-full rounded-3xl bg-white border border-[#3D1F14]/15 shadow-2xl p-8 flex items-center justify-center overflow-hidden group">
              <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#27140C] text-[#FAF6F0] text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-[#D89B52]" />
                <span>{product.gallery[activeImageIndex].label}</span>
              </div>

              <Image
                key={activeImageIndex}
                src={product.gallery[activeImageIndex].src}
                alt={product.gallery[activeImageIndex].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-6 sm:p-10 transition-transform duration-500 group-hover:scale-105"
                priority
              />

              <div className="absolute bottom-4 right-4 z-20 px-3 py-1 rounded-full bg-[#FAF6F0]/90 backdrop-blur-md border border-[#3D1F14]/10 text-[10px] font-bold text-[#5C3222]">
                100% Arabica Micro-Grind
              </div>
            </div>

            {/* Thumbnail Gallery Strip */}
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-square rounded-2xl p-2 bg-white border transition-all cursor-pointer overflow-hidden ${
                    activeImageIndex === idx
                      ? "border-[#27140C] ring-2 ring-[#C57D4C]/30 shadow-md scale-105"
                      : "border-[#3D1F14]/15 hover:border-[#C57D4C] opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="120px" className="object-contain p-1.5" />
                </button>
              ))}
            </div>

            {/* Quality Assurance Badges */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-bold text-[#5C3222]">
              <div className="p-3 rounded-2xl bg-white border border-[#3D1F14]/10 shadow-sm flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#456254]" />
                <span className="text-[10px] uppercase">FSSAI Certified</span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#3D1F14]/10 shadow-sm flex flex-col items-center gap-1">
                <Leaf className="w-4 h-4 text-[#456254]" />
                <span className="text-[10px] uppercase">100% Vegan</span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#3D1F14]/10 shadow-sm flex flex-col items-center gap-1">
                <Coffee className="w-4 h-4 text-[#C57D4C]" />
                <span className="text-[10px] uppercase">Zero Sugar</span>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* ── RIGHT COLUMN: PRODUCT BUY BOX & FORMULATION ───────────────────────── */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 space-y-6">
            {/* Category & Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 text-[#D89B52]" />
                <span>{product.category}</span>
              </div>

              <div className="flex items-center gap-1 text-xs font-bold text-[#3D1F14]">
                <div className="flex text-[#D89B52]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D89B52]" />
                  ))}
                </div>
                <span>{product.rating}</span>
                <span className="text-[#5C3222]/70">({product.reviewsCount} Beta Reviews)</span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div>
              <h1 className="text-4xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C] leading-none">
                {product.name}
              </h1>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#C57D4C] mt-2">
                {product.tagline}
              </p>
            </div>

            {/* Pricing Card with VIP Pass Prompt */}
            <div className="p-5 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-md flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C3222]/70">
                  Pre-Order Reservation
                </div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-3xl font-black font-outfit text-[#27140C]">{product.price}</span>
                  <span className="text-sm font-semibold text-[#5C3222]/50 line-through">{product.mrp}</span>
                </div>
                <div className="text-[11px] font-bold text-[#456254] mt-0.5">
                  ✓ Free First-Batch Shipping & Priority Pass
                </div>
              </div>

              <div className="text-right">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C57D4C]/15 border border-[#C57D4C]/40 text-[#3D1F14] text-[11px] font-black uppercase tracking-wider">
                  {product.discountBadge}
                </span>
                <div className="text-[10px] text-[#5C3222]/70 mt-1">Code VIPMYNE20</div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-[#5C3222] leading-relaxed font-medium">
              {product.description}
            </p>

            {/* Inspo Box 1: FLAVOR PROFILE Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F4EDE4] border border-[#3D1F14]/15 shadow-sm space-y-1">
              <div className="text-[11px] font-black uppercase tracking-widest text-[#3D1F14]">
                FLAVOR PROFILE:
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#5C3222] leading-relaxed">
                {product.notes}
              </div>
            </div>

            {/* Inspo Box 2: 3 Metric Pill Boxes Row */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 text-center text-xs">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F4EDE4] border border-[#3D1F14]/15 shadow-sm flex flex-col justify-center">
                <div className="text-[10px] uppercase font-black tracking-widest text-[#5C3222]/70">
                  SERVING SIZE
                </div>
                <div className="text-xs sm:text-base font-black text-[#27140C] mt-0.5">
                  {product.servingSize}
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F4EDE4] border border-[#3D1F14]/15 shadow-sm flex flex-col justify-center">
                <div className="text-[10px] uppercase font-black tracking-widest text-[#5C3222]/70">
                  CAFFEINE
                </div>
                <div className="text-xs sm:text-base font-black text-[#27140C] mt-0.5">
                  {product.caffeine.split(" ")[0]}
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F4EDE4] border border-[#3D1F14]/15 shadow-sm flex flex-col justify-center">
                <div className="text-[10px] uppercase font-black tracking-widest text-[#5C3222]/70">
                  NUTRITION
                </div>
                <div className="text-xs sm:text-base font-black text-[#27140C] mt-0.5">
                  {product.calories}
                </div>
              </div>
            </div>

            {/* Inspo Box 3: ACTIVE FORMULA INGREDIENTS Tags */}
            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-black uppercase tracking-widest text-[#3D1F14]">
                ACTIVE FORMULA INGREDIENTS:
              </div>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-[#FAF6F0] text-xs font-semibold text-[#5C3222] border border-[#3D1F14]/12 shadow-sm"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Pack Selector */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-black uppercase tracking-wider text-[#3D1F14]">
                Choose Your Launch Allocation:
              </label>

              <div className="grid grid-cols-2 gap-3">
                {/* Single Pouch */}
                <button
                  type="button"
                  onClick={() => setSelectedPack("single")}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedPack === "single"
                      ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-lg scale-[1.02]"
                      : "bg-white text-[#27140C] border-[#3D1F14]/15 hover:border-[#C57D4C]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase">Single Pouch</span>
                    <span className={`text-xs font-bold ${selectedPack === "single" ? "text-[#D89B52]" : "text-[#27140C]"}`}>
                      {product.price}
                    </span>
                  </div>
                  <div className={`text-[10px] mt-1 ${selectedPack === "single" ? "text-white/70" : "text-[#5C3222]"}`}>
                    100g • 30 Servings (1 Month Supply)
                  </div>
                </button>

                {/* Twin Pack Bundle */}
                <button
                  type="button"
                  onClick={() => setSelectedPack("twin")}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                    selectedPack === "twin"
                      ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-lg scale-[1.02]"
                      : "bg-white text-[#27140C] border-[#3D1F14]/15 hover:border-[#C57D4C]"
                  }`}
                >
                  <span className="absolute top-0 right-0 px-2 py-0.5 rounded-bl-lg bg-[#D89B52] text-[#27140C] text-[8px] font-black uppercase tracking-wider">
                    Best Value
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase">Twin Pack Box</span>
                    <span className={`text-xs font-bold ${selectedPack === "twin" ? "text-[#D89B52]" : "text-[#27140C]"}`}>
                      ₹1,599
                    </span>
                  </div>
                  <div className={`text-[10px] mt-1 ${selectedPack === "twin" ? "text-white/70" : "text-[#5C3222]"}`}>
                    200g • Mocha + Hazelnut (60 Servings)
                  </div>
                </button>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={() => openWaitlist(waitlistFlavor)}
                className="w-full py-4 sm:py-5 rounded-2xl bg-[#27140C] text-[#FAF6F0] font-black text-xs sm:text-sm uppercase tracking-widest hover:bg-[#3D1F14] transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 group hover:scale-[1.02] active:scale-98 border border-[#D89B52]/40 cursor-pointer"
              >
                <span>Claim VIP 20% Discount Voucher</span>
                <ArrowRight className="w-4 h-4 text-[#D89B52] group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] font-bold text-[#5C3222]/80">
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#456254]" /> Zero Risk
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#456254]" /> Priority Batch Allocation
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#456254]" /> Instant Voucher
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── INTERACTIVE PRODUCT DETAILS TABS SECTION ───────────────────────────── */}
      {/* ========================================================================= */}
      <section className="bg-white border-y border-[#3D1F14]/15 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Tabs Navigation Header */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 border-b border-[#3D1F14]/10 pb-6 mb-12">
            {[
              { key: "flavor", label: "Flavour Profile & Notes" },
              { key: "science", label: "Triple Mushroom Formula" },
              { key: "nutrition", label: "Supplement Facts & Dosing" },
              { key: "recipes", label: "3 Signature Brew Recipes" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as "flavor" | "science" | "nutrition" | "recipes")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab.key
                    ? "bg-[#27140C] text-[#FAF6F0] shadow-md scale-105"
                    : "bg-[#FAF6F0] text-[#5C3222] hover:bg-[#F4EEE5]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: Flavor Profile */}
          {activeTab === "flavor" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-[#C57D4C]">
                    Artisan Barista Standard
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black font-outfit uppercase text-[#27140C] mt-1">
                    {product.notes}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#5C3222] leading-relaxed">
                  We refused to make a functional mushroom powder that tastes like soil or earthy bitterness. {product.name} marries specialty-grade 100% Arabica beans with gourmet culinary notes for an authentic, full-bodied café experience.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#3D1F14]/10 flex items-start gap-3">
                    <Coffee className="w-5 h-5 text-[#C57D4C] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-xs uppercase font-bold text-[#27140C] block">Roast Level:</strong>
                      <span className="text-xs text-[#5C3222]">{product.roastLevel}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#3D1F14]/10 flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#D89B52] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-xs uppercase font-bold text-[#27140C] block">Aroma Notes:</strong>
                      <span className="text-xs text-[#5C3222]">{product.aroma}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#3D1F14]/10 flex items-start gap-3">
                    <Droplets className="w-5 h-5 text-[#456254] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-xs uppercase font-bold text-[#27140C] block">Mouthfeel:</strong>
                      <span className="text-xs text-[#5C3222]">{product.mouthfeel}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative aspect-square w-full rounded-3xl overflow-hidden shadow-2xl border border-[#3D1F14]/15">
                <Image
                  src={product.gallery[1]?.src || product.gallery[0].src}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Triple Mushroom Science */}
          {activeTab === "science" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="max-w-3xl">
                <div className="text-xs font-black uppercase tracking-widest text-[#C57D4C]">
                  High-Potency Dual-Extracts
                </div>
                <h2 className="text-3xl sm:text-4xl font-black font-outfit uppercase text-[#27140C] mt-1">
                  100% Mature Fruiting Bodies. Zero Grain Fillers.
                </h2>
                <p className="mt-2 text-sm text-[#5C3222] leading-relaxed">
                  Every serving of {product.name} contains three standardized functional mushroom extracts undergoing both hot-water and alcohol extraction for maximum bioavailability.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product.mushroomBreakdown.map((m, idx) => {
                  const MIcon = m.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-3xl bg-[#FAF6F0] border border-[#3D1F14]/15 shadow-md flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                          style={{ backgroundColor: m.color }}
                        >
                          <MIcon className="w-6 h-6" />
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-wider text-[#C57D4C]">
                          {m.dose}
                        </div>
                        <h3 className="text-xl font-black font-outfit uppercase text-[#27140C]">
                          {m.name}
                        </h3>
                        <div className="text-xs italic text-[#5C3222]/70">{m.latin}</div>
                        <p className="text-xs text-[#5C3222] leading-relaxed pt-1">{m.role}</p>
                      </div>

                      <div className="mt-6 pt-3 border-t border-[#3D1F14]/10 text-[11px] font-bold text-[#456254] flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Fruiting Body Extract</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: Nutrition & Supplement Facts */}
          {activeTab === "nutrition" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
              <div className="lg:col-span-7">
                <div className="text-xs font-black uppercase tracking-widest text-[#C57D4C]">
                  Full Nutritional Breakdown
                </div>
                <h2 className="text-3xl sm:text-4xl font-black font-outfit uppercase text-[#27140C] mt-1 mb-6">
                  Supplement & Nutrition Facts
                </h2>

                <div className="rounded-2xl border border-[#3D1F14]/20 overflow-hidden shadow-md">
                  <div className="bg-[#27140C] text-white p-4 font-black uppercase text-xs tracking-wider grid grid-cols-12">
                    <div className="col-span-6">Nutritional Parameter</div>
                    <div className="col-span-3 text-center">Per Serving (~3.3g)</div>
                    <div className="col-span-3 text-center">% Daily Value*</div>
                  </div>

                  <div className="divide-y divide-[#3D1F14]/10 bg-[#FAF6F0] text-xs">
                    {product.nutrition.map((item, i) => (
                      <div key={i} className="grid grid-cols-12 p-3.5 font-semibold text-[#27140C]">
                        <div className="col-span-6">{item.label}</div>
                        <div className="col-span-3 text-center font-bold text-[#C57D4C]">
                          {item.perServing}
                        </div>
                        <div className="col-span-3 text-center text-[#5C3222]/80">
                          {item.dailyValue}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] text-[#5C3222]/70 mt-3 italic">
                  *Percent Daily Values are based on a 2,000 calorie diet. Prepared with water. No dairy or added sugar included naturally.
                </div>
              </div>

              <div className="lg:col-span-5 p-6 rounded-3xl bg-[#FAF6F0] border border-[#3D1F14]/15 space-y-4">
                <h3 className="font-outfit text-xl font-black uppercase text-[#27140C]">
                  Full Active Ingredients:
                </h3>
                <ul className="space-y-2 text-xs font-medium text-[#5C3222]">
                  {product.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#456254] shrink-0 mt-0.5" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#3D1F14]/10">
                  <div className="text-xs font-bold text-[#27140C] uppercase mb-1">
                    Allergen Statement:
                  </div>
                  <p className="text-[11px] text-[#5C3222] leading-relaxed">
                    100% Vegan, Dairy-Free, Gluten-Free, Non-GMO, and Free From Added Sugars, Artificial Sweeteners, or Synthetic Fillers.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Recipes */}
          {activeTab === "recipes" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="max-w-3xl">
                <div className="text-xs font-black uppercase tracking-widest text-[#C57D4C]">
                  Effortless Ritual
                </div>
                <h2 className="text-3xl sm:text-4xl font-black font-outfit uppercase text-[#27140C] mt-1">
                  3 Ways To Enjoy {product.name}
                </h2>
                <p className="mt-2 text-sm text-[#5C3222] leading-relaxed">
                  No espresso machine or complicated tools required. Micro-ground Arabica dissolves seamlessly in 5 seconds in hot or cold liquids.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product.recipes.map((rec, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-[#FAF6F0] border border-[#3D1F14]/15 shadow-md flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[#C57D4C] mb-2">
                        <span>{rec.temp}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {rec.time}
                        </span>
                      </div>
                      <h3 className="font-outfit text-2xl font-black uppercase text-[#27140C]">
                        {rec.name}
                      </h3>
                      <p className="text-xs text-[#5C3222] mt-3 leading-relaxed">{rec.steps}</p>
                    </div>

                    <div className="pt-3 border-t border-[#3D1F14]/10 text-[10px] font-bold text-[#456254] uppercase flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Ready in seconds</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── BETA TASTER REVIEWS SECTION ────────────────────────────────────────── */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F4EEE5] border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Star className="w-3.5 h-3.5 text-[#D89B52] fill-[#D89B52]" />
              <span>Real Beta Taster Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              What Early Drinkers Are Saying
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C3222] font-medium">
              Over 250+ founders, nutritionists, and daily coffee lovers tested the MYNE first-batch formula.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.reviews.map((rev, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-xl flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-[#D89B52]">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-[#D89B52]" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-[#456254] bg-[#456254]/10 px-2.5 py-0.5 rounded-full">
                      {rev.tag}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#27140C] leading-relaxed italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#3D1F14]/10">
                  <div className="font-outfit text-base font-black text-[#27140C] uppercase">
                    {rev.name}
                  </div>
                  <div className="text-[11px] font-semibold text-[#C57D4C]">{rev.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── RELATED BLEND SWITCHER CAROUSEL ────────────────────────────────────── */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#27140C] text-[#FAF6F0] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#D89B52]/30 shadow-2xl relative overflow-hidden">
            <div className="lg:col-span-7 space-y-4 relative z-10">
              <div className="text-xs font-black uppercase tracking-widest text-[#D89B52]">
                Explore The Companion Blend
              </div>
              <h3 className="font-outfit text-3xl sm:text-5xl font-black uppercase text-white leading-tight">
                Also Meet: {otherProduct.name}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
                {otherProduct.description}
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href={`/shop/${otherProduct.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D89B52] text-[#27140C] text-xs font-black uppercase tracking-widest hover:bg-[#F1C27A] transition-all"
                >
                  <span>View {otherProduct.name} Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => openWaitlist("both")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-white text-xs font-black uppercase tracking-widest hover:bg-white/20 transition-all border border-white/20 cursor-pointer"
                >
                  <span>Reserve Twin Pack Box (Both)</span>
                  <Sparkles className="w-4 h-4 text-[#D89B52]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-56 sm:w-64 h-64 sm:h-72">
                <Image
                  src={otherProduct.gallery[0].src}
                  alt={otherProduct.name}
                  width={280}
                  height={380}
                  className="w-full h-full object-contain filter drop-shadow-[0_20px_28px_rgba(0,0,0,0.6)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
