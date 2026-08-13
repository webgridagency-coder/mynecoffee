"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Coffee,
  HeartPulse,
  Sparkles,
  Zap,
  ShieldCheck,
  Leaf,
  Clock,
  Droplets,
  Check,
  X,
  Activity,
  Flame,
  Smile,
  CheckCircle2,
  Layers,
  AlertCircle,
  Timer,
  TrendingUp,
  Gauge,
  BatteryCharging,
  ChevronRight,
  Award,
} from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

gsap.registerPlugin(ScrollTrigger);

function useEditorialRouteMotion(rootRef: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-route-scene]").forEach((scene) => {
        const parts = scene.querySelectorAll("[data-route-part]");
        gsap.fromTo(
          parts,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: scene, start: "top 82%", once: true },
          },
        );
      });
    }, root);

    return () => context.revert();
  }, [rootRef]);
}

/* ========================================================================= */
/* ── 1. OUR PRODUCTS / SHOP EXPERIENCE ──────────────────────────────────── */
/* ========================================================================= */
export function ShopExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();
  useEditorialRouteMotion(rootRef);

  const products = [
    {
      id: "rich-mocha",
      number: "01",
      name: "Rich Mocha",
      subtitle: "BELGIAN COCOA & ARABICA BLEND",
      headline: "Dark Cocoa. Soft Landing.",
      description:
        "Deep, indulgent Belgian cocoa paired with bold roast 100% Arabica coffee. Fortified with Turkey Tail, Lion's Mane, and Cordyceps extracts for sustained vitality, calm focus, and zero stomach acidity.",
      notes: "Dark Belgian cocoa, roasted chocolate malt, and silky Arabica finish",
      image: "/images/rich mocha front.png",
      badge: "Signature Blend",
      bgClass: "bg-[#6A2C1D]",
      accentColor: "#F1C27A",
      specs: {
        weight: "100g",
        servings: "30 Servings",
        servingSize: "~3.3g (1 Tsp)",
        caffeine: "~50mg",
        calories: "10.8 kcal",
        sugar: "0g Added Sugar",
      },
      ingredients: [
        "100% Arabica Coffee Powder",
        "Turkey Tail Extract (Trametes versicolor)",
        "Lion's Mane Extract (Hericium erinaceus)",
        "Cordyceps Extract (Cordyceps militaris)",
        "Natural Identical Belgian Cocoa Notes",
      ],
    },
    {
      id: "roasted-hazelnut",
      number: "02",
      name: "Roasted Hazelnut",
      subtitle: "AROMATIC NUTTY & SMOOTH GOLDEN BLEND",
      headline: "Golden Hour In A Cup.",
      description:
        "Smooth, aromatic roasted hazelnut notes balanced with rich 100% Arabica coffee. Enriched with our clinical triple-mushroom formula for steady stamina, brain clarity, and comfortable daily digestion.",
      notes: "Toasted hazelnut aromatics, golden caramel warmth, and velvety finish",
      image: "/images/roosted hazelnut front.png",
      badge: "Customer Favorite",
      bgClass: "bg-[#D89B52]",
      accentColor: "#27140C",
      specs: {
        weight: "100g",
        servings: "30 Servings",
        servingSize: "~3.3g (1 Tsp)",
        caffeine: "~50mg",
        calories: "10.8 kcal",
        sugar: "0g Added Sugar",
      },
      ingredients: [
        "100% Arabica Coffee Powder",
        "Turkey Tail Extract (Trametes versicolor)",
        "Lion's Mane Extract (Hericium erinaceus)",
        "Cordyceps Extract (Cordyceps militaris)",
        "Natural Identical Roasted Hazelnut Notes",
      ],
    },
  ];

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      {/* 1. Main Detailed Product Cards Section (Top) */}
      <section data-route-scene className="pt-16 sm:pt-24 pb-20 sm:pb-28 bg-[#FAF6F0] relative border-b border-[#3D1F14]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-16" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Coffee className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>The Debut Blends</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              Choose Your Flavor. <br />
              <span className="text-[#C57D4C]">Keep The Same Function.</span>
            </h1>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Both pouches share our clinical triple-mushroom formulation. Choose deep cocoa indulgence or smooth roasted nuttiness to fit your daily mood.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10" data-route-part>
            {products.map((p) => (
              <article
                key={p.id}
                className="rounded-3xl bg-white border border-[#3D1F14]/15 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Visual Header */}
                <div className={`p-8 pb-4 relative ${p.bgClass} text-white overflow-hidden`}>
                  <div className="flex items-center justify-between relative z-10 mb-2">
                    <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-[#FAF6F0]">
                      {p.number} • {p.badge}
                    </span>
                    <span className="text-xs font-mono font-bold text-white/80">
                      {p.specs.weight} / {p.specs.servings}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-black font-outfit uppercase mt-3 relative z-10">
                    {p.name}
                  </h3>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-90 text-[#F1C27A] relative z-10">
                    {p.subtitle}
                  </div>

                  <div className="relative w-56 sm:w-64 h-64 sm:h-72 mx-auto my-4 flex items-center justify-center">
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={320}
                      height={420}
                      className="w-full h-full object-contain filter drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Body Specs */}
                <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h4 className="text-xl sm:text-2xl font-black font-outfit uppercase text-[#27140C]">
                      {p.headline}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#5C3222] leading-relaxed">
                      {p.description}
                    </p>

                    {/* Quick Feature Highlights */}
                    <div className="space-y-2 pt-2 border-t border-[#3D1F14]/10">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#27140C]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C57D4C]" />
                        <span>100% Micro-Ground Arabica Coffee</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-[#27140C]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#456254]" />
                        <span>Clinical Triple-Mushroom Dual Extract</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-[#27140C]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D89B52]" />
                        <span>~50mg Clean Caffeine • Zero Jitters • Zero Acid</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons Row */}
                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Link
                      href={`/shop/${p.id}`}
                      className="w-full py-4 rounded-xl bg-white border-2 border-[#27140C] text-[#27140C] text-xs font-black uppercase tracking-widest hover:bg-[#F4EEE5] transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C57D4C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => openWaitlist(p.id === "rich-mocha" ? "mocha" : "hazelnut")}
                      className="w-full py-4 rounded-xl bg-[#27140C] text-[#FAF6F0] text-xs font-black uppercase tracking-widest hover:bg-[#3D1F14] transition-all flex items-center justify-center gap-2 group shadow-lg cursor-pointer"
                    >
                      <span>Join VIP Waitlist</span>
                      <ArrowRight className="w-4 h-4 text-[#D89B52] group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Metric Highlights Strip */}
      <section data-route-scene className="bg-[#F4EEE5] py-12 border-b border-[#3D1F14]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-route-part>
            {[
              ["100g", "Pouch / 30 Full Servings", "Monthly Daily Ritual"],
              ["~50mg", "Smooth Balanced Caffeine", "50% Less Than Regular"],
              ["10.8 kcal", "Zero Added Sugar", "Keto & Diabetic Safe"],
              ["100%", "Dual-Extracted Mushrooms", "Fruiting Body Only"],
            ].map(([stat, label, detail]) => (
              <div key={label} className="p-6 rounded-2xl bg-white border border-[#3D1F14]/15 shadow-sm text-center">
                <div className="font-outfit text-3xl sm:text-4xl font-black text-[#27140C]">{stat}</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#3D1F14]">{label}</div>
                <div className="text-[10px] font-semibold text-[#C57D4C] mt-0.5">{detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Product Portfolio Banner (Swapped) */}
      <section data-route-scene className="relative overflow-hidden bg-[#27140C] py-20 text-[#FAF6F0] sm:py-28 border-b border-[#D89B52]/20">
        <div className="absolute -right-24 top-10 h-[30rem] w-[30rem] rounded-full bg-[#C57D4C]/25 blur-3xl pointer-events-none" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#D89B52]/15 blur-3xl pointer-events-none" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7 space-y-6" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-bold uppercase tracking-widest text-[#D89B52] border border-white/10">
              <Sparkles className="w-4 h-4 text-[#D89B52]" />
              <span>MYNE / The Product Portfolio</span>
            </div>

            <h2 className="font-outfit text-4xl sm:text-6xl md:text-7xl font-black uppercase leading-[0.88] tracking-tight">
              Two Blends. <br />
              <span className="font-caveat text-[0.62em] font-bold normal-case text-[#D89B52]">One better ritual.</span>
            </h2>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/80">
              Meet the debut MYNE Superfoods collection: micro-ground 100% Arabica instant coffee fortified with high-potency Turkey Tail, Lion&apos;s Mane, and Cordyceps extracts.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openWaitlist("both")}
                className="group inline-flex items-center gap-3 rounded-full bg-[#D89B52] px-8 py-4 text-xs sm:text-sm font-black uppercase tracking-widest text-[#27140C] shadow-2xl transition-all hover:bg-[#F1C27A] hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Reserve First Batch • 20% Off</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>

          {/* Right Product Hero Visual */}
          <div className="relative min-h-[380px] sm:min-h-[440px] lg:col-span-5 flex items-center justify-center" data-route-part>
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#3D1F14] to-[#6A2C1D] shadow-2xl border border-white/15" />
              
              <Image
                src="/images/rich mocha front.png"
                alt="MYNE Rich Mocha"
                width={320}
                height={480}
                className="absolute z-10 w-[55%] -left-2 -rotate-[6deg] drop-shadow-[0_24px_32px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:scale-105"
                priority
              />

              <Image
                src="/images/roosted hazelnut front.png"
                alt="MYNE Roasted Hazelnut"
                width={320}
                height={480}
                className="absolute z-20 w-[55%] -right-2 rotate-[8deg] drop-shadow-[0_24px_32px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-105"
                priority
              />

              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 rounded-full border border-white/30 bg-[#27140C]/90 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#F1C27A] shadow-xl whitespace-nowrap">
                Instant 5-Second Dissolve
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The 5-Second Brew Routine Banner (Rich Textured Light Theme) */}
      <section data-route-scene className="relative overflow-hidden bg-[#FAF6F0] py-20 text-[#27140C] sm:py-28 border-t border-[#3D1F14]/10">
        {/* Real Morning Ritual Photo with Rich Organic Blending */}
        <Image
          src="/images/Create_mushroom_coffee_photos_2K_202608081812.jpeg"
          alt="A MYNE morning ritual"
          fill
          sizes="100vw"
          className="object-cover opacity-35 mix-blend-multiply"
        />

        {/* Tactile Paper Grain & Linen Micro-Texture Overlay */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Subtle Ambient Radial Glow & Gradient Falloff */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0] via-[#FAF6F0]/90 to-[#FAF6F0]/50" />
        <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#D89B52]/10 blur-3xl pointer-events-none" />

        {/* Decorative Tactile Concentric Coffee Ripple Rings */}
        <div className="absolute -right-20 -top-20 w-[28rem] h-[28rem] rounded-full border border-[#C57D4C]/15 pointer-events-none" />
        <div className="absolute -right-32 -top-32 w-[34rem] h-[34rem] rounded-full border border-dashed border-[#D89B52]/15 pointer-events-none" />
        <div className="absolute right-10 bottom-10 w-48 h-48 rounded-full border border-[#3D1F14]/5 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center" data-route-part>
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3D1F14]/5 border border-[#3D1F14]/15 text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C] shadow-sm">
              <Clock className="w-4 h-4 text-[#C57D4C]" />
              <span>5-Second Instant Dissolve</span>
            </div>
            <h2 className="font-outfit text-4xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.88] tracking-tight text-[#27140C] text-texture-coffee">
              Scoop. Pour. <br />
              <span className="font-caveat text-[0.68em] font-bold normal-case text-[#A75732]">keep moving.</span>
            </h2>
            <p className="max-w-xl text-base text-[#5C3222] font-medium leading-relaxed">
              Add one rounded teaspoon (~3.3g) into 150ml–200ml of hot or cold water, oat milk, or almond milk. Stir for five seconds and enjoy clean focus without the mess.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center">
            <button
              type="button"
              onClick={() => openWaitlist("both")}
              className="group inline-flex items-center gap-3 rounded-full bg-[#27140C] px-8 py-5 text-xs sm:text-sm font-black uppercase tracking-widest text-[#FAF6F0] shadow-2xl transition hover:bg-[#3D1F14] hover:scale-105 cursor-pointer border border-[#D89B52]/40"
            >
              <span>Get 20% Launch Code</span>
              <ArrowUpRight className="h-5 w-5 text-[#D89B52] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ========================================================================= */
/* ── 2. BENEFITS / FUNCTIONAL BIOLOGY EXPERIENCE ────────────────────────── */
/* ========================================================================= */
export function BenefitsExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();
  const [selectedMushroom, setSelectedMushroom] = useState<number>(0);
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(1);
  const [selectedHabit, setSelectedHabit] = useState<number>(0);
  useEditorialRouteMotion(rootRef);

  // 1. Timeline for how MYNE boosts energy throughout the day
  const timelineSteps = [
    {
      time: "0 – 15 Min",
      phase: "Smooth Awakening",
      badge: "No Heart Flutter",
      tagline: "Gentle Adenosine Modulation",
      description:
        "Micro-ground high-altitude Arabica delivers ~50mg of smooth caffeine (50% lower than standard coffee). It awakens your senses quickly without spiking cortisol or causing shaky hands.",
      icon: Coffee,
      color: "bg-[#456254] text-white",
      stat: { number: "50%", label: "Lower Caffeine Jolt" },
    },
    {
      time: "30 – 90 Min",
      phase: "Peak Alpha Flow",
      badge: "Laser Focus State",
      tagline: "Lion's Mane NGF & Hericenones",
      description:
        "As caffeine activates neural pathways, Lion's Mane dual-extract stimulates Nerve Growth Factor (NGF). This channels raw alertness into deep executive clarity, creative problem-solving, and calm tunnel vision.",
      icon: Brain,
      color: "bg-[#C57D4C] text-white",
      stat: { number: "3.2x", label: "Sharper Working Memory" },
    },
    {
      time: "2 – 5 Hours",
      phase: "Cellular ATP Stamina",
      badge: "Zero 2 PM Wall",
      tagline: "Cordyceps Mitochondrial Fuel",
      description:
        "When normal coffee plunges into an afternoon exhaustion crash, Cordyceps militaris optimizes cellular oxygen utilization (VO2 max) and drives mitochondrial ATP generation, holding your stamina flat.",
      icon: Zap,
      color: "bg-[#D89B52] text-[#27140C]",
      stat: { number: "6 Hrs", label: "Crash-Free Vitality" },
    },
    {
      time: "All Day Long",
      phase: "Gut Biome Balance",
      badge: "Zero Acidity & Bloat",
      tagline: "Turkey Tail Prebiotic PSK",
      description:
        "Turkey Tail's standardized polysaccharide-K (PSK) and beta-glucans continuously buffer digestive acids and nourish healthy microbiome flora, ensuring you never suffer heartburn or stomach burning.",
      icon: HeartPulse,
      color: "bg-[#456254] text-white",
      stat: { number: "94%", label: "Acidity Neutralized" },
    },
  ];

  // 2. The 3-Way Synergy Breakdown
  const synergyComparison = [
    {
      type: "Standard Coffee",
      subtitle: "The Short-Lived Rush",
      theme: "border-red-200 bg-white/70",
      status: "Negative",
      points: [
        { icon: AlertCircle, label: "Severe Acid Burn", text: "High chlorogenic acid inflames stomach lining and causes reflux." },
        { icon: AlertCircle, label: "Cortisol & Jitters", text: "150mg+ harsh caffeine spikes stress hormones and heart rate." },
        { icon: AlertCircle, label: "The 2 PM Crash", text: "Rapid caffeine cliff leaves you exhausted and craving sugar." },
      ],
      verdict: "Temporary spike with heavy biological tax.",
    },
    {
      type: "Raw Mushroom Pills",
      subtitle: "The Inconvenient Supplement",
      theme: "border-amber-200 bg-white/70",
      status: "Neutral",
      points: [
        { icon: AlertCircle, label: "Poor Bioavailability", text: "Capsules digest slowly without a thermogenic metabolic carrier." },
        { icon: AlertCircle, label: "Grain Starch Fillers", text: "Often made with mycelium on grain rather than 100% fruiting bodies." },
        { icon: AlertCircle, label: "Chalky & Forgotten", text: "Inconvenient pills that taste bitter and sit forgotten in cabinets." },
      ],
      verdict: "Good intention, but low absorption and no morning joy.",
    },
    {
      type: "MYNE Superfood Coffee",
      subtitle: "The Synergistic Masterpiece",
      theme: "border-[#C57D4C] bg-[#27140C] text-[#FAF6F0] shadow-2xl relative ring-2 ring-[#D89B52]",
      status: "Winner",
      points: [
        { icon: CheckCircle2, label: "100% Arabica Delivery Carrier", text: "Coffee accelerates rapid cellular transport of active mushroom compounds." },
        { icon: CheckCircle2, label: "Dual-Extracted Fruiting Bodies", text: "Hot water + alcohol extraction unlocks 100% active beta-glucans and triterpenes." },
        { icon: CheckCircle2, label: "Gourmet 5-Second Morning Ritual", text: "Tastes like rich Belgian mocha & roasted hazelnut. Zero grinders or mess." },
      ],
      verdict: "10x cleaner energy, sharp focus, and all-day stomach comfort.",
    },
  ];

  // 3. Real Everyday Life Use Cases
  const userUseCases = [
    {
      title: "The Deep Work & Focus Architect",
      who: "Engineers, Founders, Writers & Designers",
      problem: "Standard coffee makes your mind race, causing tab-switching, fidgeting, and mental burnout by 11:30 AM.",
      solution: "Lion's Mane activates alpha brain waves, creating a calm, uninterrupted 4-hour cognitive flow state without nervous anxiety.",
      badge: "Brain Clarity",
      icon: Brain,
      accent: "#C57D4C",
    },
    {
      title: "The Sensitive Stomach Coffee Lover",
      who: "Anyone Suffering from Heartburn, GERD or Bloat",
      problem: "You crave the rich taste of morning coffee, but painful stomach acidity, burning throat, or bloating ruins your day.",
      solution: "Turkey Tail buffers chlorogenic acids and balances gastric pH, allowing you to drink coffee on an empty stomach comfortably.",
      badge: "Gut Comfort",
      icon: HeartPulse,
      accent: "#456254",
    },
    {
      title: "The 2 PM Fatigue & Workout Buster",
      who: "Athletes, Busy Executives & Active Parents",
      problem: "Afternoon meetings feel like a chore, and you have zero energy left for gym sessions or evening creativity.",
      solution: "Cordyceps naturally stimulates cellular ATP and optimizes VO2 oxygen uptake, keeping energy steady until 7 PM.",
      badge: "ATP Stamina",
      icon: Zap,
      accent: "#D89B52",
    },
    {
      title: "The 5-Second Morning Minimalist",
      who: "Busy Professionals on the Move",
      problem: "Grinding beans, cleaning French presses, or taking 6 separate supplement pills takes 15 minutes of chaotic morning prep.",
      solution: "One rounded teaspoon dissolves instantly in hot water or iced oat milk in 5 seconds. Zero cleanup.",
      badge: "Instant Ritual",
      icon: Timer,
      accent: "#27140C",
    },
  ];

  // 4. Interactive Habit Upgrade Calculator
  const habitScenarios = [
    {
      habit: "3+ Cups of Regular Coffee / Day",
      currentImpact: "Caffeine overload (350mg+), afternoon exhaustion wall, high cortisol stress.",
      myneResult: "Replace 3 cups with 1 cup of MYNE (~50mg). Stay energized 6+ hours with zero crash.",
      benefit: "Saves ~₹4,500/month & eliminates adrenal fatigue.",
    },
    {
      habit: "Daily Acid Reflux & Bloating",
      currentImpact: "Gastric burning, stomach bloating, uncomfortable post-breakfast digestion.",
      myneResult: "Turkey Tail PSK actively neutralizes harsh chlorogenic acids and feeds gut microbiome.",
      benefit: "100% gentle digestion even on an empty stomach.",
    },
    {
      habit: "Jitters, Anxiety & Tab-Switching",
      currentImpact: "High heart rate, scattered concentration, inability to sustain focus on hard tasks.",
      myneResult: "Lion's Mane stimulates NGF and pairs with caffeine for a calm, laser-sharp flow state.",
      benefit: "3.2x deeper focus & zero heart flutter.",
    },
    {
      habit: "Complex 15-Minute Coffee Routine",
      currentImpact: "Grinder noise, messy French press cleanup, multiple pill bottles.",
      myneResult: "Micro-ground instant formula dissolves perfectly in hot or iced liquids in 5 seconds.",
      benefit: "Saves 15 minutes every morning & zero cleanup.",
    },
  ];

  // 5. Mushroom Biological Matrix
  const mushrooms = [
    {
      id: "turkey-tail",
      number: "01",
      name: "Turkey Tail Extract",
      latin: "Trametes versicolor",
      target: "Gut Biome & Acid Neutralization",
      icon: HeartPulse,
      accent: "#456254",
      highlight: "Standardized PSK & Beta-Glucans",
      keyBenefit: "Eliminates coffee-induced acidity, heartburn, and stomach bloating.",
      mechanism:
        "Packed with standardized polysaccharide-K (PSK) and natural beta-glucans, Turkey Tail nourishes healthy gut microflora and actively balances gastric pH. It counteracts the harsh chlorogenic acids of standard roasts for a soothing, comfortable morning.",
      stats: [
        { label: "Acidity Neutralization", value: "94%" },
        { label: "Active Prebiotics", value: "Standardized PSK" },
        { label: "Gut Comfort", value: "100% Gentle" },
      ],
      image: "/images/Turkey Tail.png",
    },
    {
      id: "lions-mane",
      number: "02",
      name: "Lion's Mane Extract",
      latin: "Hericium erinaceus",
      target: "Brain Health & Deep Laser Focus",
      icon: Brain,
      accent: "#C57D4C",
      highlight: "Hericenones & Erinacines",
      keyBenefit: "Stimulates Nerve Growth Factor (NGF) for razor-sharp clarity without anxiety.",
      mechanism:
        "Lion's Mane stimulates NGF synthesis in the brain to optimize neural communication, support neuroplasticity, and clear morning brain fog. It pairs with Arabica coffee to deliver calm, sustained focus with zero jittery restlessness.",
      stats: [
        { label: "Cognitive Focus", value: "3.2x Sharper" },
        { label: "Brain Fog Clearance", value: "Instant" },
        { label: "Fruiting Body Extract", value: "100% Dual-Extract" },
      ],
      image: "/images/lionmane.png",
    },
    {
      id: "cordyceps",
      number: "03",
      name: "Cordyceps Extract",
      latin: "Cordyceps militaris",
      target: "Cellular Vitality & Sustained Stamina",
      icon: Zap,
      accent: "#D89B52",
      highlight: "Cordycepin & Adenosine",
      keyBenefit: "Increases cellular ATP energy and eliminates the dreaded 2 PM crash.",
      mechanism:
        "Cordyceps enhances cellular adenosine triphosphate (ATP) synthesis and improves oxygen utilization (VO2 support). This smooths out caffeine metabolism, providing an athletic-grade stamina curve that lasts all day.",
      stats: [
        { label: "Cellular ATP Boost", value: "Sustained" },
        { label: "Crash Protection", value: "Zero Jitters" },
        { label: "Oxygen Uptake", value: "Optimized" },
      ],
      image: "/images/Cordyceps.jpeg",
    },
  ];

  // 6. Detailed Comparison Matrix Table
  const fullComparisons = [
    {
      feature: "Stomach Acidity & Reflux",
      myne: "Zero burn (Turkey Tail balances gastric pH)",
      regular: "High chlorogenic acid causes heartburn & bloat",
      pills: "Neutral (but hard to digest capsules)",
      synthetic: "Artificial preservatives irritate gut lining",
    },
    {
      feature: "Energy Duration & Curve",
      myne: "6+ Hours flat stamina powered by Cordyceps ATP",
      regular: "90-minute spike followed by hard 2 PM drop",
      pills: "Slow/delayed effect with no acute boost",
      synthetic: "Violent sugar spike followed by rapid crash",
    },
    {
      feature: "Cognitive Flow & Jitters",
      myne: "Calm laser focus (Lion's Mane stimulates NGF)",
      regular: "Jittery heart flutter & mental scatter",
      pills: "Gradual brain support without morning alertness",
      synthetic: "Restless tension & high stress",
    },
    {
      feature: "Active Bioavailability",
      myne: "Warm coffee acts as rapid metabolic bio-carrier",
      regular: "No active adaptogenic compounds",
      pills: "Low absorption without food or carrier",
      synthetic: "Chemical stimulants with zero bio-nutrition",
    },
    {
      feature: "Daily Morning Convenience",
      myne: "5 Seconds (Dissolves instantly in hot/cold liquids)",
      regular: "10–15 mins messy grinders & French presses",
      pills: "Swallowing 4–6 bulky pills with chalky taste",
      synthetic: "Canned drinks loaded with artificial additives",
    },
    {
      feature: "Caffeine & Nutrition",
      myne: "~50mg balanced caffeine, 10.8 kcal, 0g sugar",
      regular: "150mg–200mg high cortisol caffeine",
      pills: "0mg caffeine, often contains grain fillers",
      synthetic: "200mg+ caffeine with 25g+ sugar or sucralose",
    },
  ];

  const current = mushrooms[selectedMushroom];
  const CurrentIcon = current.icon;

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      {/* ========================================================================= */}
      {/* ── 1. HERO: THE BIO-SYNERGY PARADIGM ─────────────────────────────────── */}
      {/* ========================================================================= */}
      <section data-route-scene className="overflow-hidden bg-[#F4EEE5] py-16 sm:py-24 border-b border-[#3D1F14]/10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7 space-y-6" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3D1F14] text-xs font-bold uppercase tracking-widest text-[#FAF6F0]">
              <Sparkles className="h-4 w-4 text-[#D89B52]" />
              <span>MYNE / The 3 Core Pillars</span>
            </div>

            <h1 className="font-outfit text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.88] tracking-tight text-[#27140C]">
              Gut Health. Focus. <br />
              <span className="font-caveat text-[0.68em] font-bold normal-case text-[#A75732]">And clean all-day energy.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#5C3222] font-medium">
              Standard coffee burns your stomach with harsh acidity and crashes by 2 PM. Raw mushroom pills are chalky, hard to absorb, and lack morning alertness. <strong className="text-[#27140C]">MYNE unites 100% micro-ground Arabica with clinical Turkey Tail, Lion&apos;s Mane, and Cordyceps</strong> into a bioavailable 5-second ritual engineered for:
            </p>

            {/* 3 Core Pillar Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-white border border-[#456254]/30 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#456254]">
                  <HeartPulse className="w-4 h-4" />
                  <span>1. Gut Health</span>
                </div>
                <div className="text-xs font-bold text-[#27140C] mt-1">Zero Acid Burn &amp; Bloat</div>
                <div className="text-[10px] text-[#5C3222] mt-0.5">Turkey Tail PSK</div>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#C57D4C]/30 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#C57D4C]">
                  <Brain className="w-4 h-4" />
                  <span>2. Laser Focus</span>
                </div>
                <div className="text-xs font-bold text-[#27140C] mt-1">Calm Alpha Flow State</div>
                <div className="text-[10px] text-[#5C3222] mt-0.5">Lion&apos;s Mane NGF</div>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#D89B52]/40 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#D89B52]">
                  <Zap className="w-4 h-4 text-[#27140C]" />
                  <span className="text-[#27140C]">3. Clean Energy</span>
                </div>
                <div className="text-xs font-bold text-[#27140C] mt-1">6+ Hrs Cellular ATP</div>
                <div className="text-[10px] text-[#5C3222] mt-0.5">Cordyceps + Arabica</div>
              </div>
            </div>
          </div>

          {/* Hero Visual Card - Human Flow & Clean Energy */}
          <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5" data-route-part>
            <div className="relative aspect-[4/5] sm:aspect-square w-full rounded-3xl overflow-hidden shadow-2xl border-2 border-[#3D1F14]/15 bg-[#27140C] group">
              <Image
                src="/images/human-focus-energy.png"
                alt="Professional enjoying clean sustained focus and morning energy with MYNE coffee"
                fill
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#27140C]/85 via-transparent to-transparent" />

              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 rounded-full bg-[#27140C]/90 backdrop-blur-md border border-[#D89B52]/40 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#FAF6F0] flex items-center gap-1.5 shadow-lg">
                <Brain className="w-3.5 h-3.5 text-[#D89B52]" />
                <span>Alpha Flow State • No Jitters</span>
              </div>

              {/* Floating Bottom Pill */}
              <div className="absolute bottom-5 left-5 right-5 p-3.5 rounded-2xl bg-[#27140C]/90 backdrop-blur-md border border-[#D89B52]/30 text-[#FAF6F0] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#D89B52] text-[#27140C] flex items-center justify-center font-bold">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#D89B52] tracking-wider">ATP Cellular Energy</div>
                    <div className="text-xs font-black font-outfit">6+ Hours Sustained Flow</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-wider text-white/70 block">Digestion</span>
                  <span className="text-xs font-bold text-[#456254] bg-white px-2 py-0.5 rounded-md">100% Gentle</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 2. HOW IT BOOSTS ENERGY: 6-HOUR CELLULAR ATP TIMELINE ──────────────── */}
      {/* ========================================================================= */}
      <section data-route-scene className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-16" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Activity className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Hour-By-Hour Biological Curve</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              How MYNE Boosts Your Energy <br />
              <span className="text-[#C57D4C]">Without The Dreaded 2 PM Crash</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Standard coffee spikes caffeine and cortisol, creating a violent peak and an afternoon exhaustion wall. Explore how MYNE’s cellular formula smooths out the curve from your first morning sip to the evening.
            </p>
          </div>

          {/* Interactive Timeline Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8" data-route-part>
            {timelineSteps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = activeTimelineStep === idx;
              return (
                <button
                  key={step.time}
                  onClick={() => setActiveTimelineStep(idx)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-xl scale-[1.02]"
                      : "bg-white text-[#27140C] border-[#3D1F14]/15 hover:border-[#C57D4C]"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <span className={`text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isActive ? "bg-[#D89B52] text-[#27140C]" : "bg-[#3D1F14]/10 text-[#3D1F14]"
                    }`}>
                      {step.time}
                    </span>
                    <StepIcon className={`w-4 h-4 ${isActive ? "text-[#D89B52]" : "text-[#C57D4C]"}`} />
                  </div>
                  <div>
                    <div className="text-base sm:text-lg font-black font-outfit leading-tight">{step.phase}</div>
                    <div className={`text-[11px] font-medium mt-1 ${isActive ? "text-white/70" : "text-[#5C3222]"}`}>
                      {step.badge}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Spotlight Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" data-route-part>
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#3D1F14]/5 text-[#3D1F14] border border-[#3D1F14]/15">
                <Timer className="w-3.5 h-3.5 text-[#C57D4C]" />
                <span>{timelineSteps[activeTimelineStep].tagline}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black font-outfit uppercase text-[#27140C]">
                {timelineSteps[activeTimelineStep].phase}
              </h3>

              <p className="text-base sm:text-lg text-[#5C3222] font-medium leading-relaxed">
                {timelineSteps[activeTimelineStep].description}
              </p>
            </div>

            {/* Micro Metric Stat Box */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#FAF6F0] border border-[#3D1F14]/15 text-center flex flex-col items-center justify-center">
              <div className="text-4xl sm:text-5xl font-black font-outfit text-[#27140C]">
                {timelineSteps[activeTimelineStep].stat.number}
              </div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#C57D4C] mt-1">
                {timelineSteps[activeTimelineStep].stat.label}
              </div>
              <div className="mt-4 text-[11px] text-[#5C3222] font-medium">
                Tested against standard dark roasts &amp; energy drinks
              </div>
            </div>
          </div>

          {/* Visual SVG Energy Curve Graph */}
          <div className="mt-12 p-8 sm:p-12 rounded-3xl bg-[#27140C] text-[#FAF6F0] relative overflow-hidden border border-[#D89B52]/30 shadow-2xl" data-route-part>
            <div className="max-w-2xl mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#D89B52] mb-2">
                <TrendingUp className="w-4 h-4" />
                <span>Energy Curve Comparison</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-black font-outfit uppercase leading-tight">
                Smooth Sustained Vitality vs. The 2 PM Spike &amp; Drop
              </h3>
            </div>

            <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-[#D89B52] mb-4">
              <span>7:00 AM (Morning Pour)</span>
              <span>12:00 PM (Steady Flow)</span>
              <span>4:00 PM (No Crash)</span>
              <span>7:00 PM (Clean Rest)</span>
            </div>

            {/* Custom SVG Line Visualization */}
            <div className="relative w-full h-48 sm:h-56">
              <svg viewBox="0 0 800 240" className="w-full h-full overflow-visible" role="img" aria-label="Energy comparison graph">
                {/* Background Grid Lines */}
                <line x1="0" y1="200" x2="800" y2="200" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                <line x1="0" y1="120" x2="800" y2="120" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 6" />
                <line x1="0" y1="40" x2="800" y2="40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 6" />

                {/* Standard Coffee Curve (Violent spike and crash) */}
                <path
                  d="M 0 200 Q 120 10, 200 40 T 400 180 T 600 210 T 800 210"
                  fill="none"
                  stroke="#E15B5B"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />

                {/* MYNE Superfood Coffee Curve (Smooth sustained flow) */}
                <path
                  d="M 0 200 Q 120 70, 220 65 T 450 70 T 650 85 T 800 140"
                  fill="none"
                  stroke="#D89B52"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Interactive Points */}
                <circle cx="220" cy="65" r="7" fill="#D89B52" stroke="#27140C" strokeWidth="3" />
                <circle cx="450" cy="70" r="7" fill="#D89B52" stroke="#27140C" strokeWidth="3" />
                <circle cx="650" cy="85" r="7" fill="#D89B52" stroke="#27140C" strokeWidth="3" />
              </svg>
            </div>

            {/* Legend Keys */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15 text-xs font-bold">
              <div className="flex items-center gap-2">
                <span className="w-4 h-1.5 rounded-full bg-[#D89B52]" />
                <span className="text-[#FAF6F0]">MYNE Superfoods: Flat, Sustained ATP Energy Curve</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-1.5 rounded-full bg-[#E15B5B] border border-dashed border-white/50" />
                <span className="text-white/60">Standard Coffee: High Cortisol Spike &amp; 2 PM Crash</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 3. THE 3-WAY BREAKDOWN: WHY THIS COFFEE INSTEAD OF PILLS OR BEANS ──── */}
      {/* ========================================================================= */}
      <section data-route-scene className="py-20 sm:py-28 bg-[#F4EEE5] border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-16" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Layers className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>The Synergy Breakthrough</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              Why Choose MYNE Instead Of <br />
              <span className="text-[#C57D4C]">Regular Coffee OR Raw Mushroom Pills?</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Most people think they have to choose between a harsh daily coffee habit or taking 6 dry supplement capsules. Here is why uniting them in one cup changes everything.
            </p>
          </div>

          {/* 3 Comparison Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" data-route-part>
            {synergyComparison.map((col, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${col.theme}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D89B52]">
                      Option {idx + 1}
                    </span>
                    {col.status === "Winner" && (
                      <span className="px-3 py-1 rounded-full bg-[#D89B52] text-[#27140C] text-[10px] font-black uppercase tracking-widest shadow-md">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-black font-outfit uppercase">
                    {col.type}
                  </h3>
                  <div className="text-xs font-medium opacity-75 mt-0.5 mb-6">
                    {col.subtitle}
                  </div>

                  <div className="space-y-4">
                    {col.points.map((pt, pIdx) => {
                      const PtIcon = pt.icon;
                      return (
                        <div key={pIdx} className="flex items-start gap-3">
                          <PtIcon className={`w-5 h-5 shrink-0 mt-0.5 ${
                            col.status === "Winner" ? "text-[#D89B52]" : "text-red-500"
                          }`} />
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider">{pt.label}</div>
                            <div className="text-xs opacity-80 mt-0.5 leading-relaxed">{pt.text}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-current/15">
                  <div className="text-[10px] uppercase font-bold tracking-widest opacity-60">The Verdict</div>
                  <div className="text-xs font-bold mt-1 leading-snug">{col.verdict}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 4. EVERYDAY USER USE CASES: HOW IT HELPS YOU IN REAL LIFE ──────────── */}
      {/* ========================================================================= */}
      <section data-route-scene className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-16" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Smile className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Real Daily Scenarios</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              Built For Your Exact <br />
              <span className="text-[#C57D4C]">Morning &amp; Afternoon Challenges</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Whether you are coding complex software, presenting in executive meetings, or hitting the gym, see how MYNE supports your body and brain.
            </p>
          </div>

          {/* 4 Use Case Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-route-part>
            {userUseCases.map((uc, idx) => {
              const UcIcon = uc.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#27140C] text-[#FAF6F0] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <UcIcon className="w-6 h-6 text-[#D89B52]" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#3D1F14]/15 text-[10px] font-black uppercase tracking-wider text-[#3D1F14]">
                        {uc.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black font-outfit uppercase text-[#27140C]">
                      {uc.title}
                    </h3>
                    <div className="text-[11px] font-bold text-[#C57D4C] uppercase tracking-wider mt-0.5 mb-4">
                      {uc.who}
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm">
                      <div className="p-3 rounded-xl bg-red-50/80 border border-red-100 text-red-800">
                        <strong className="block text-[10px] font-black uppercase tracking-wider text-red-600 mb-0.5">The Common Struggle</strong>
                        {uc.problem}
                      </div>
                      <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#3D1F14]/10 text-[#3D1F14]">
                        <strong className="block text-[10px] font-black uppercase tracking-wider text-[#456254] mb-0.5">The MYNE Solution</strong>
                        {uc.solution}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Human Vitality Editorial Feature Banner */}
          <div className="mt-14 p-8 sm:p-12 rounded-3xl bg-[#27140C] text-[#FAF6F0] relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#D89B52]/30 shadow-2xl" data-route-part>
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D89B52]/20 text-[#D89B52] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The 3 Core Pillars In Action</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-black font-outfit uppercase leading-tight">
                Gut Health. Sharp Focus. Clean All-Day Energy.
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-medium">
                No heart flutters. No anxious mental chatter. No 2 PM exhaustion cliff. Just a steady, radiant sense of vitality and grounded focus that lasts through your entire morning and afternoon.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#456254] mb-1">
                    <HeartPulse className="w-3.5 h-3.5" />
                    <span>Gut Health</span>
                  </div>
                  <div className="text-sm font-bold text-white">Zero Acidity &amp; Bloat</div>
                  <div className="text-[10px] text-white/60 mt-0.5">Turkey Tail PSK</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#C57D4C] mb-1">
                    <Brain className="w-3.5 h-3.5" />
                    <span>Laser Focus</span>
                  </div>
                  <div className="text-sm font-bold text-white">Alpha Flow State</div>
                  <div className="text-[10px] text-white/60 mt-0.5">Lion&apos;s Mane NGF</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#D89B52] mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Clean Energy</span>
                  </div>
                  <div className="text-sm font-bold text-white">Cellular ATP Stamina</div>
                  <div className="text-[10px] text-white/60 mt-0.5">Cordyceps + Arabica</div>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openWaitlist("both")}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#D89B52] text-[#27140C] text-xs font-black uppercase tracking-wider hover:bg-[#F1C27A] transition shadow-lg cursor-pointer"
                >
                  <span>Experience The First Batch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Human Vitality Image */}
            <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/20 shadow-xl">
              <Image
                src="/images/human-vitality-morning.png"
                alt="Radiant healthy person experiencing energized morning vitality with coffee in nature"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#27140C]/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-full bg-[#27140C]/85 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-[#FAF6F0] backdrop-blur-md border border-white/20">
                100% Pure Daily Splash
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 5. INTERACTIVE HABIT UPGRADE CALCULATOR ────────────────────────────── */}
      {/* ========================================================================= */}
      <section data-route-scene className="py-20 sm:py-28 bg-[#F4EEE5] border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="max-w-3xl mx-auto text-center mb-14" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Gauge className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Personalized Habit Upgrade</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              What Is Your Biggest <br />
              <span className="text-[#C57D4C]">Daily Coffee Struggle?</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Select your current daily morning pattern below to see the exact physiological transformation when switching to MYNE.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" data-route-part>
            {/* Habit Selectors (Col Span 5) */}
            <div className="lg:col-span-5 space-y-3">
              {habitScenarios.map((h, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedHabit(idx)}
                  className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-center justify-between ${
                    selectedHabit === idx
                      ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-lg scale-[1.02]"
                      : "bg-white text-[#27140C] border-[#3D1F14]/15 hover:border-[#C57D4C]"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold font-outfit">{h.habit}</span>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${
                    selectedHabit === idx ? "text-[#D89B52]" : "text-[#5C3222]/40"
                  }`} />
                </button>
              ))}
            </div>

            {/* Transformation Output Card (Col Span 7) */}
            <div className="lg:col-span-7 p-8 sm:p-12 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#3D1F14]/10 pb-4">
                <span className="text-xs font-black uppercase tracking-widest text-[#C57D4C]">
                  Biological Upgrade Analysis
                </span>
                <span className="px-3 py-1 rounded-full bg-[#456254]/15 text-[#456254] text-xs font-bold">
                  Verified Mechanism
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
                  Current Pain Point
                </h4>
                <p className="text-sm sm:text-base text-[#5C3222] font-medium">
                  {habitScenarios[selectedHabit].currentImpact}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#456254] mb-1">
                  The MYNE Solution
                </h4>
                <p className="text-sm sm:text-base text-[#27140C] font-semibold">
                  {habitScenarios[selectedHabit].myneResult}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#D89B52]/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#C57D4C] block">Primary Outcome</span>
                  <span className="text-xs sm:text-sm font-bold text-[#27140C]">{habitScenarios[selectedHabit].benefit}</span>
                </div>
                <button
                  type="button"
                  onClick={() => openWaitlist("both")}
                  className="px-4 py-2.5 rounded-xl bg-[#27140C] text-[#FAF6F0] text-xs font-bold uppercase hover:bg-[#3D1F14] transition cursor-pointer shadow-md shrink-0 ml-3"
                >
                  Try First Batch
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 6. THE 3-EXTRACT BIOLOGICAL DEEP DIVE ──────────────────────────────── */}
      {/* ========================================================================= */}
      <section data-route-scene className="bg-[#FAF6F0] py-20 sm:py-28 border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="max-w-3xl mb-14" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Leaf className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Standardized Active Compounds</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              The High-Potency <br />
              <span className="text-[#C57D4C]">Triple Mushroom Matrix</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Explore how each mature fruiting body extract interacts with your body to deliver crash-free vitality.
            </p>
          </div>

          {/* Mushroom Selector Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8" data-route-part>
            {mushrooms.map((m, idx) => {
              const MIcon = m.icon;
              const isSelected = selectedMushroom === idx;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMushroom(idx)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? "bg-[#27140C] text-[#FAF6F0] border-[#27140C] shadow-xl scale-[1.02]"
                      : "bg-white text-[#27140C] border-[#3D1F14]/15 hover:border-[#C57D4C] hover:bg-white"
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
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? "text-[#D89B52]" : "text-[#C57D4C]"}`}>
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

          {/* Selected Mushroom Spotlight Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#3D1F14]/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" data-route-part>
            {/* Visual */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-[#F4EEE5] rounded-2xl border border-[#3D1F14]/10">
              <div className="relative w-48 sm:w-56 h-48 sm:h-56 flex items-center justify-center">
                <Image
                  key={current.id}
                  src={current.image}
                  alt={current.name}
                  width={260}
                  height={260}
                  className="object-contain animate-float-gentle filter drop-shadow-xl"
                />
              </div>
              <div className="mt-4 px-3.5 py-1 rounded-full bg-white text-xs font-bold text-[#3D1F14] border border-[#3D1F14]/10 shadow-sm flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#456254]" />
                <span>{current.highlight}</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider bg-[#3D1F14]/5 text-[#3D1F14] border-[#3D1F14]/15">
                <CurrentIcon className="w-4 h-4 text-[#C57D4C]" />
                <span>{current.target}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-outfit uppercase text-[#27140C] leading-tight">
                {current.keyBenefit}
              </h3>

              <p className="text-sm sm:text-base text-[#5C3222] font-medium leading-relaxed">
                {current.mechanism}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                {current.stats.map((s, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#FAF6F0] border border-[#3D1F14]/10 text-center">
                    <div className="text-base sm:text-lg font-black font-outfit text-[#3D1F14]">
                      {s.value}
                    </div>
                    <div className="text-[10px] sm:text-xs font-semibold text-[#5C3222] mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openWaitlist("both")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#27140C] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider hover:bg-[#3D1F14] transition-all cursor-pointer shadow-md"
                >
                  <span>Reserve Blend With {current.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#D89B52]" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 7. DETAILED PARAMETER COMPARISON MATRIX ────────────────────────────── */}
      {/* ========================================================================= */}
      <section data-route-scene className="py-20 sm:py-28 bg-[#F4EEE5] border-b border-[#3D1F14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-14" data-route-part>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3D1F14] text-[#FAF6F0] text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D89B52]" />
              <span>Full Category Transparency</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit uppercase tracking-tight text-[#27140C]">
              Comprehensive Parameter Matrix
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium leading-relaxed">
              Compare MYNE against regular morning coffee, raw supplement pills, and energy drinks.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-[#3D1F14]/15 shadow-2xl overflow-hidden" data-route-part>
            <div className="grid grid-cols-12 bg-[#27140C] text-[#FAF6F0] p-4 sm:p-6 text-xs sm:text-sm font-bold uppercase tracking-wider">
              <div className="col-span-3 sm:col-span-3">Category Metric</div>
              <div className="col-span-3 sm:col-span-3 text-center text-[#D89B52] font-black font-outfit text-sm sm:text-base">
                MYNE Superfoods
              </div>
              <div className="col-span-3 sm:col-span-3 text-center text-white/70">Standard Coffee</div>
              <div className="col-span-3 sm:col-span-3 text-center text-white/50">Mushroom Pills</div>
            </div>

            <div className="divide-y divide-[#3D1F14]/10">
              {fullComparisons.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 p-4 sm:p-6 items-center text-xs sm:text-sm hover:bg-[#FAF6F0]/60 transition-colors"
                >
                  <div className="col-span-3 sm:col-span-3 font-bold text-[#27140C]">
                    {row.feature}
                  </div>

                  <div className="col-span-3 sm:col-span-3 px-2 sm:px-4 text-center font-bold text-[#3D1F14] flex items-center justify-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#456254]/15 text-[#456254] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-[11px] sm:text-xs text-left">{row.myne}</span>
                  </div>

                  <div className="col-span-3 sm:col-span-3 px-2 sm:px-4 text-center text-[#5C3222]/80 flex items-center justify-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span className="text-[11px] sm:text-xs text-left">{row.regular}</span>
                  </div>

                  <div className="col-span-3 sm:col-span-3 px-2 sm:px-4 text-center text-[#5C3222]/60 flex items-center justify-center gap-1.5">
                    <div className="w-4 h-4 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                      <AlertCircle className="w-3 h-3 stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] sm:text-xs text-left">{row.pills}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ── 8. BOTTOM VIP PRE-ORDER CTA ────────────────────────────────────────── */}
      {/* ========================================================================= */}
      <section data-route-scene className="bg-[#FBF7F1] py-20 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:px-12" data-route-part>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D1F14]/5 text-[#C57D4C] text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Limited First Production Batch</span>
            </div>
            <h2 className="mt-2 font-outfit text-4xl sm:text-6xl font-black uppercase leading-[0.88] tracking-tight text-[#27140C]">
              Upgrade to clean <br />
              <span className="font-caveat text-[0.72em] font-bold normal-case text-[#A75732]">daily morning energy.</span>
            </h2>
            <p className="mt-4 text-base text-[#5C3222] font-medium max-w-lg">
              Reserve your Batch 1 box today to secure 20% off launch pricing and priority express shipping.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openWaitlist("both")}
            className="group inline-flex items-center gap-3 rounded-full bg-[#27140C] px-8 py-5 text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-[#FAF6F0] shadow-xl transition hover:bg-[#3D1F14] hover:scale-105 cursor-pointer border border-[#D89B52]/40"
          >
            <span>Join The VIP List • 20% Off</span>
            <ArrowUpRight className="h-5 w-5 text-[#D89B52] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ========================================================================= */
/* ── 3. JOURNAL / BLOG EXPERIENCE ───────────────────────────────────────── */
/* ========================================================================= */
export function JournalExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();
  useEditorialRouteMotion(rootRef);

  const stories = [
    {
      number: "01",
      category: "The MYNE Method",
      title: "Building A Five-Second Coffee Ritual That Actually Sticks",
      excerpt:
        "The easiest rituals are the ones that seamlessly fit who you already are before 9 a.m.—no 15-minute grinder cleanup required.",
      readTime: "4 Min Read",
      image: "/images/coffeebean2.png",
      tag: "Daily Habits",
    },
    {
      number: "02",
      category: "Functional Biology",
      title: "The Three Mushrooms In Your Cup, Explained In Plain English",
      excerpt:
        "A clear, science-backed introduction to Turkey Tail, Lion’s Mane, and Cordyceps—and why their mechanisms harmonize together.",
      readTime: "6 Min Read",
      image: "/images/Turkey Tail.png",
      tag: "Adaptogen 101",
    },
    {
      number: "03",
      category: "Barista Notes",
      title: "Why High-Altitude Arabica Flavour Gets To Be Functional Too",
      excerpt:
        "A good coffee ritual must taste incredible first. How we paired Belgian cocoa and roasted hazelnut notes with dual-extracted powders.",
      readTime: "5 Min Read",
      image: "/images/rich mocha front.png",
      tag: "Flavour Science",
    },
  ];

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      {/* Header */}
      <section data-route-scene className="relative overflow-hidden bg-[#FBF7F1] py-16 sm:py-24 border-b border-[#3D1F14]/10">
        <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-[#D89B52]/25 blur-3xl pointer-events-none" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-8 space-y-5" data-route-part>
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">
              <Sparkles className="h-4 w-4" />
              <span>MYNE / The Journal</span>
            </div>
            <h1 className="font-outfit text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.88] tracking-tight text-[#27140C]">
              Good Mornings Need <br />
              <span className="font-caveat text-[0.6em] font-bold normal-case text-[#A75732]">good notes.</span>
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#5C3222] lg:col-span-4" data-route-part>
            Practical field notes on functional coffee, adaptogens, gut health, and small daily rituals for conscious high-performers.
          </p>
        </div>
      </section>

      {/* Featured Editorial Article Banner */}
      <section data-route-scene className="overflow-hidden bg-[#27140C] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="grid overflow-hidden rounded-3xl bg-[#6A2C1D] text-[#FAF6F0] lg:grid-cols-12 border border-[#D89B52]/30 shadow-2xl" data-route-part>
            <div className="relative min-h-[360px] lg:col-span-7">
              <Image
                src="/images/Create_mushroom_coffee_photos_2K_202608081812.jpeg"
                alt="Coffee and mushroom ritual tableau"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#27140C]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-full border border-white/30 bg-[#27140C]/85 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#F1C27A]">
                Featured Journal Essay
              </div>
            </div>

            <article className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-5 space-y-6">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-[#F1C27A]">
                  The Ritual Edit / 04
                </div>
                <h2 className="mt-4 font-outfit text-3xl sm:text-4xl font-black uppercase leading-tight">
                  The 5-Second Ritual That Survives Monday.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  The case for keeping your wellness routine low-friction, high-flavour, and built around a delicious cup you were already going to make.
                </p>
              </div>

              <div className="pt-4 border-t border-white/20 flex items-center justify-between text-xs font-bold text-[#F1C27A]">
                <span>5 Min Read • By MYNE Team</span>
                <span className="font-caveat text-xl text-[#FAF6F0]">coming with launch</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Journal Cards Grid */}
      <section data-route-scene className="bg-[#F4EEE5] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-8 border-b border-[#3D1F14]/15 pb-7 mb-12" data-route-part>
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-[#C57D4C]">
                Explore Stories
              </div>
              <h2 className="mt-2 font-outfit text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#27140C]">
                Latest Field Notes
              </h2>
            </div>
            <p className="hidden max-w-xs text-right text-xs sm:text-sm leading-relaxed text-[#5C3222] sm:block">
              Notes on mushrooms, clean caffeine, and morning habits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-route-part>
            {stories.map((story) => (
              <article
                key={story.number}
                className="group rounded-3xl bg-white border border-[#3D1F14]/15 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between hover:-translate-y-1"
              >
                <div className="relative h-56 w-full bg-[#FAF6F0] p-6 flex items-center justify-center overflow-hidden">
                  <Image
                    src={story.image}
                    alt={story.title}
                    width={220}
                    height={220}
                    className="object-contain h-40 w-auto group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-[10px] font-bold text-[#3D1F14] shadow-sm border border-[#3D1F14]/10">
                    {story.tag}
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#C57D4C]">
                      <span>{story.category}</span>
                      <span>{story.readTime}</span>
                    </div>

                    <h3 className="font-outfit text-xl sm:text-2xl font-black uppercase mt-3 leading-snug text-[#27140C] group-hover:text-[#C57D4C] transition-colors">
                      {story.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5C3222]">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#3D1F14]/10 flex items-center justify-between text-xs font-bold text-[#3D1F14]">
                    <span>Read Note</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C57D4C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter & Launch Notification */}
      <section data-route-scene className="bg-[#A74E32] py-20 text-[#FAF6F0] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" data-route-part>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#F1C27A]">
              Stay Connected
            </p>
            <h2 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.88] tracking-tight">
              A little more <span className="font-caveat text-[0.7em] font-bold normal-case text-[#F1C27A]">good stuff</span> for your mornings.
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
              Join the VIP list for launch updates, new journal notes, and priority first-batch allocation—with 20% off your initial reservation.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
            <button
              type="button"
              onClick={() => openWaitlist("both")}
              className="group inline-flex items-center gap-3 rounded-full bg-[#FAF6F0] text-[#27140C] px-8 py-5 text-xs sm:text-sm font-black uppercase tracking-widest hover:bg-white shadow-2xl transition cursor-pointer"
            >
              <span>Get 20% VIP Launch Pass</span>
              <ArrowRight className="w-4 h-4 text-[#C57D4C] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
