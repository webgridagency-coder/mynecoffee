"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowUpRight,
  Brain,
  HeartPulse,
  Sparkles,
  Zap,
} from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

gsap.registerPlugin(ScrollTrigger);

function useRouteMotion(rootRef: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-route-scene]").forEach((section) => {
        gsap.fromTo(
          section.querySelectorAll("[data-route-part]"),
          { autoAlpha: 0, y: 38 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
          },
        );
      });
    }, root);

    return () => context.revert();
  }, [rootRef]);
}

const ingredients = [
  ["01", "100% Arabica Coffee", "Smooth coffee as the foundation of MYNE."],
  ["02", "Turkey Tail", "A functional mushroom included in MYNE’s blend."],
  ["03", "Lion’s Mane", "A functional mushroom included in MYNE’s blend."],
  ["04", "Cordyceps", "A functional mushroom included in MYNE’s blend."],
];

const preparation = [
  ["01", "Scoop", "Add one serving of MYNE."],
  ["02", "Pour", "Add hot or cold water, or your preferred milk."],
  ["03", "Sweeten", "Add your preferred sweetener or sugar if you like.", "Optional"],
  ["04", "Stir", "Mix until smooth."],
  ["05", "Enjoy", "That’s it. One simple drink. Made your way."],
];

const shopProducts = [
  {
    id: "rich-mocha",
    number: "01",
    badge: "Signature blend",
    name: "Rich Mocha",
    blend: "Deep cocoa & smooth Arabica blend",
    headline: "Dark cocoa. Soft landing.",
    description:
      "A rich mocha experience pairing deep cocoa character with smooth 100% Arabica coffee and MYNE’s functional mushroom blend.",
    image: "/images/rich mocha front.png",
    stage: "bg-[#6A2C1D]",
    accent: "text-[#F1C27A]",
    preference: "mocha" as const,
    features: [
      ["bg-[#C57D4C]", "100% Arabica coffee foundation"],
      ["bg-[#456254]", "Turkey Tail, Lion’s Mane & Cordyceps"],
      ["bg-[#D89B52]", "Designed around digestion, focus & steady energy"],
    ],
  },
  {
    id: "roasted-hazelnut",
    number: "02",
    badge: "Warm & aromatic",
    name: "Roasted Hazelnut",
    blend: "Roasted-nut & smooth golden blend",
    headline: "Golden hour in a cup.",
    description:
      "A comforting hazelnut experience with warm roasted-nut flavour, smooth 100% Arabica coffee, and MYNE’s functional mushroom blend.",
    image: "/images/roosted hazelnut front.png",
    stage: "bg-[#D89B52]",
    accent: "text-[#F7D59E]",
    preference: "hazelnut" as const,
    features: [
      ["bg-[#C57D4C]", "100% Arabica coffee foundation"],
      ["bg-[#456254]", "Turkey Tail, Lion’s Mane & Cordyceps"],
      ["bg-[#6A2C1D]", "Designed around digestion, focus & steady energy"],
    ],
  },
];

export function ShopExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();
  useRouteMotion(rootRef);

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      <div className="flex flex-col">
      <section data-route-scene className="order-2 relative overflow-hidden bg-[#27140C] py-20 text-[#FAF6F0] sm:py-28">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#C57D4C]/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7" data-route-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#D89B52]">Our products</p>
            <h2 className="mt-5 font-outfit text-[clamp(3.8rem,9vw,8.4rem)] font-black uppercase leading-[0.79] tracking-[-0.075em]">
              Meet your new
              <span className="block font-caveat text-[0.62em] font-bold normal-case tracking-normal text-[#D89B52]">daily drink.</span>
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Functional does not have to taste boring. Discover two instant mushroom coffee flavours designed to make everyday wellness easier to enjoy.
            </p>
          </div>
          <div className="relative min-h-[470px] lg:col-span-5" data-route-part>
            <div className="absolute inset-8 rounded-full bg-[#6A2C1D] shadow-2xl" />
            <Image src="/images/rich mocha front.png" alt="MYNE Rich Mocha pouch" width={360} height={520} priority className="absolute bottom-0 left-[5%] z-10 w-[58%] -rotate-[7deg] drop-shadow-[0_28px_38px_rgba(0,0,0,.5)]" />
            <Image src="/images/roosted hazelnut front.png" alt="MYNE Roasted Hazelnut pouch" width={360} height={520} priority className="absolute bottom-2 right-0 z-20 w-[58%] rotate-[7deg] drop-shadow-[0_28px_38px_rgba(0,0,0,.5)]" />
          </div>
        </div>
      </section>

      <section data-route-scene className="order-1 relative overflow-hidden bg-[#F4EEE5] py-20 sm:py-28">
        <div className="absolute -left-32 top-36 h-96 w-96 rounded-full bg-[#C57D4C]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-[#D89B52]/15 blur-3xl" />
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-12 grid items-end gap-7 lg:grid-cols-12" data-route-part>
            <div className="lg:col-span-8">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">The debut collection</p>
              <h1 className="mt-5 font-outfit text-[clamp(3.4rem,8vw,7.2rem)] font-black uppercase leading-[0.81] tracking-[-0.07em] text-[#27140C]">
                Pick the flavour that
                <span className="font-caveat text-[0.66em] font-bold normal-case tracking-normal text-[#A75732]"> feels like yours.</span>
              </h1>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C3222] lg:col-span-4">
              The same simple functional format in two distinct flavour moods—one cocoa-deep, one warm and roasted.
            </p>
          </div>

          <div className="relative grid gap-7 lg:grid-cols-2" data-route-part>
            {shopProducts.map((product) => (
              <article
                id={product.id}
                key={product.id}
                className="group overflow-hidden rounded-[2rem] border border-[#3D1F14]/10 bg-white shadow-[0_24px_70px_rgba(61,31,20,0.12)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_85px_rgba(61,31,20,0.18)]"
              >
                <div className={`relative min-h-[500px] overflow-hidden p-6 text-white sm:min-h-[610px] sm:p-9 ${product.stage}`}>
                  <div className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-white/12 blur-3xl" />
                  <div className="absolute -bottom-24 left-1/2 h-64 w-[85%] -translate-x-1/2 rounded-full bg-black/25 blur-3xl" />
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <span className="rounded-full border border-white/15 bg-[#27140C]/45 px-4 py-2 text-[10px] font-black uppercase tracking-[0.19em] text-white backdrop-blur-sm">
                      {product.number} · {product.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-white/75">100g</span>
                  </div>
                  <div className="relative z-20 mt-7">
                    <h3 className="max-w-[95%] font-outfit text-4xl font-black uppercase leading-[0.84] tracking-[-0.055em] sm:text-[3.35rem] lg:text-[3.15rem] xl:text-[3.55rem]">
                      {product.name}
                    </h3>
                    <p className={`mt-3 max-w-[78%] text-[9px] font-black uppercase leading-relaxed tracking-[0.17em] sm:text-[11px] ${product.accent}`}>
                      {product.blend}
                    </p>
                  </div>
                  <Image
                    src={product.image}
                    alt={`MYNE ${product.name} pouch`}
                    width={470}
                    height={660}
                    className="absolute bottom-[-1.2rem] left-1/2 z-10 h-[70%] w-auto -translate-x-1/2 object-contain drop-shadow-[0_34px_35px_rgba(0,0,0,0.45)] transition duration-700 group-hover:scale-[1.045] group-hover:-rotate-1"
                  />
                  <span className="absolute bottom-6 left-6 z-20 font-caveat text-2xl text-white/75 sm:left-9">instant · easy · delicious</span>
                </div>

                <div className="flex min-h-[500px] flex-col p-6 sm:p-9">
                  <h3 className="font-outfit text-3xl font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#27140C] sm:text-4xl">
                    {product.headline}
                  </h3>
                  <p className="mt-6 text-sm leading-relaxed text-[#5C3222] sm:text-base">
                    {product.description}
                  </p>

                  <div className="mt-7 space-y-3 border-t border-[#3D1F14]/12 pt-6">
                    {product.features.map(([dot, feature]) => (
                      <div key={feature} className="flex items-start gap-3 text-xs font-bold leading-relaxed text-[#27140C] sm:text-sm">
                        <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto grid gap-3 pt-9 sm:grid-cols-2">
                    <Link
                      href={`/shop/${product.id}`}
                      className="group/link inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#27140C] px-5 py-4 text-xs font-black uppercase tracking-[0.16em] text-[#27140C] transition hover:bg-[#F4EEE5]"
                    >
                      View details
                      <ArrowUpRight className="h-4 w-4 text-[#C57D4C] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openWaitlist(product.preference)}
                      className="group/button inline-flex items-center justify-center gap-2 rounded-xl bg-[#27140C] px-5 py-4 text-xs font-black uppercase tracking-[0.16em] text-white shadow-lg transition hover:bg-[#3D1F14]"
                    >
                      Get early access
                      <ArrowUpRight className="h-4 w-4 text-[#D89B52] transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      </div>

      <section data-route-scene className="overflow-hidden bg-[#FBF7F1] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5" data-route-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">What’s inside MYNE?</p>
            <h2 className="mt-5 font-outfit text-[clamp(3.4rem,7vw,6.8rem)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-[#27140C]">Four things worth knowing.</h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#5C3222]">Product ingredients belong here. The deeper feeling-led story lives on the Benefits page.</p>
          </div>
          <div className="divide-y divide-[#3D1F14]/15 lg:col-span-7" data-route-part>
            {ingredients.map(([number, name, copy]) => (
              <div key={name} className="grid gap-4 py-7 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-xs text-[#C57D4C]">{number}</span>
                <div><h3 className="font-outfit text-2xl font-black uppercase text-[#27140C] sm:text-3xl">{name}</h3><p className="mt-2 text-sm leading-relaxed text-[#5C3222]">{copy}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="preparation" data-route-scene className="bg-[#A74E32] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 border-b border-white/20 pb-10 lg:grid-cols-12" data-route-part>
            <div className="lg:col-span-8"><p className="text-xs font-black uppercase tracking-[0.22em] text-[#F1C27A]">How to make MYNE</p><h2 className="mt-5 font-outfit text-[clamp(3.5rem,8vw,7rem)] font-black uppercase leading-[0.81] tracking-[-0.07em]">Your daily drink <span className="font-caveat text-[0.67em] font-bold normal-case tracking-normal text-[#F1C27A]">in seconds.</span></h2></div>
            <p className="max-w-sm text-sm leading-relaxed text-white/70 lg:col-span-4">Hot or cold, with water or your preferred milk. Keep it simple—or make it entirely yours.</p>
          </div>
          <div className="grid divide-y divide-white/20 lg:grid-cols-5 lg:divide-x lg:divide-y-0" data-route-part>
            {preparation.map(([number, title, copy, badge]) => (
              <article key={number} className="relative min-h-72 px-0 py-8 lg:px-6">
                <div className="font-outfit text-6xl font-black text-[#F1C27A]/45">{number}</div>
                <div className="mt-9 flex items-center gap-2"><h3 className="font-outfit text-2xl font-black uppercase">{title}</h3>{badge && <span className="rounded-full bg-[#F1C27A] px-2 py-1 text-[9px] font-black uppercase tracking-wider text-[#6A2C1D]">{badge}</span>}</div>
                <p className="mt-3 max-w-[13rem] text-sm leading-relaxed text-white/70">{copy}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-[1.5rem] border border-white/20 bg-[#27140C]/25 p-6" data-route-part>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F1C27A]">Nutrition information</p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/75">Exact nutrition and caffeine information will be displayed only after it is confirmed against the final approved MYNE pouch.</p>
          </div>
        </div>
      </section>

      <EarlyAccessBand onOpen={() => openWaitlist("both")} />
    </div>
  );
}

const benefitStories = [
  {
    number: "01",
    label: "Digestion",
    title: "Want to feel better after you eat?",
    copy: "Bloating and digestive discomfort can affect how you feel throughout your day. MYNE is designed to support everyday digestive wellness.",
    feeling: "More comfortable",
    moment: "After meals · through the day",
    image: "/images/myne-problem-digestion.png",
    icon: HeartPulse,
  },
  {
    number: "02",
    label: "Focus",
    title: "Need to stay focused?",
    copy: "Whether you are studying, working, building a business, or getting through a busy day, staying focused matters. MYNE is designed to support focus and mental alertness.",
    feeling: "More present",
    moment: "Work · study · create",
    image: "/images/myne-problem-focus.png",
    icon: Brain,
  },
  {
    number: "03",
    label: "Steady energy",
    title: "Need more from your day?",
    copy: "Your day does not stop when your first burst of energy does. MYNE is designed to support steady energy as part of an active daily routine.",
    feeling: "More consistent",
    moment: "Morning · afternoon · beyond",
    image: "/images/myne-problem-energy.png",
    icon: Zap,
  },
];

export function BenefitsExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();
  const [activeBenefit, setActiveBenefit] = useState(0);
  useRouteMotion(rootRef);

  const selectedBenefit = benefitStories[activeBenefit];
  const SelectedBenefitIcon = selectedBenefit.icon;

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      <section data-route-scene className="overflow-hidden bg-[#F4EEE5] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7" data-route-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#A75732]">Benefits</p>
            <h1 className="mt-5 font-outfit text-[clamp(3.8rem,9vw,8.4rem)] font-black uppercase leading-[0.79] tracking-[-0.075em] text-[#27140C]">Feel better. Think clearer. <span className="block font-caveat text-[0.62em] font-bold normal-case tracking-normal text-[#A75732]">Keep going.</span></h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#5C3222] sm:text-lg">Feeling bloated? Finding it hard to stay focused? Running out of energy halfway through your day? MYNE is designed around the way you want to feel.</p>
            <div className="mt-7 flex flex-wrap gap-2">{["Digestion", "Focus", "Steady energy"].map((label) => <span key={label} className="rounded-full border border-[#3D1F14]/15 bg-white/55 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#27140C]">{label}</span>)}</div>
            <a href="#benefit-story" className="mt-8 inline-flex items-center gap-2 border-b border-[#A75732] pb-2 text-xs font-black uppercase tracking-[0.16em] text-[#27140C]">Discover MYNE <ArrowDownRight className="h-4 w-4 text-[#A75732]" /></a>
          </div>
          <div className="relative min-h-[520px] lg:col-span-5" data-route-part>
            <div className="absolute left-[5%] top-[6%] h-64 w-48 rotate-[-7deg] overflow-hidden rounded-[1.5rem] shadow-2xl"><Image src="/images/myne-problem-digestion.png" alt="Digestive comfort" fill sizes="192px" loading="eager" className="object-cover" /></div>
            <div className="absolute right-[2%] top-[24%] z-10 h-64 w-48 rotate-[8deg] overflow-hidden rounded-[1.5rem] shadow-2xl"><Image src="/images/myne-problem-focus.png" alt="Everyday focus" fill sizes="192px" loading="eager" className="object-cover" /></div>
            <div className="absolute bottom-[2%] left-[24%] z-20 h-64 w-48 rotate-[-2deg] overflow-hidden rounded-[1.5rem] shadow-2xl"><Image src="/images/myne-problem-energy.png" alt="Everyday energy" fill sizes="192px" loading="eager" className="object-cover" /></div>
          </div>
        </div>
      </section>

      <section data-route-scene className="relative overflow-hidden border-y border-[#3D1F14]/10 bg-[#E8D5BE] py-12 sm:py-18">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,#A75732_1px,transparent_1px),linear-gradient(to_bottom,#A75732_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-route-part>
            <div className="lg:col-span-5">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#A75732]">The feeling we are building around</p>
              <h2 className="mt-4 font-outfit text-[clamp(3rem,6vw,5.8rem)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-[#27140C]">A better day, <span className="block font-caveat text-[0.66em] font-bold normal-case tracking-normal text-[#A75732]">in three acts.</span></h2>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-[#5C3222] lg:col-span-5 lg:col-start-8">Not a promise to transform everything overnight. Just a simple daily drink designed around three ways people want to move through their day.</p>
          </div>

          <div className="mt-9 grid overflow-hidden rounded-[1.75rem] border border-[#3D1F14]/15 bg-[#F4EEE5] shadow-[0_20px_60px_rgba(61,31,20,0.1)] md:grid-cols-3" data-route-part>
            {[
              ["01", "After eating", "Feel more comfortable", "Support everyday digestive wellness as you move through the rest of your day.", HeartPulse],
              ["02", "When it is time to do", "Feel more present", "Support focus and mental alertness for work, study, business, and everyday responsibilities.", Brain],
              ["03", "When the day keeps going", "Feel more consistent", "Support steady energy as part of an active daily routine.", Zap],
            ].map(([number, moment, feeling, copy, Icon], index) => {
              const FeelingIcon = Icon as typeof HeartPulse;
              return (
                <article key={number as string} className={`relative min-h-[250px] p-6 sm:p-7 ${index < 2 ? "border-b border-[#3D1F14]/15 md:border-b-0 md:border-r" : ""}`}>
                  <div className="flex items-center justify-between"><span className="font-mono text-[10px] text-[#A75732]">{number as string}</span><FeelingIcon className="h-5 w-5 text-[#A75732]" /></div>
                  <p className="mt-10 text-[9px] font-black uppercase tracking-[0.19em] text-[#A75732]">{moment as string}</p>
                  <h3 className="mt-2 max-w-xs font-outfit text-3xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-[#27140C] sm:text-[2rem]">{feeling as string}</h3>
                  <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-[#5C3222]">{copy as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="benefit-story" data-route-scene className="relative scroll-mt-24 overflow-hidden bg-[#27140C] py-20 text-white sm:py-28">
        <div className="absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-[#C57D4C]/20 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#D89B52]/15 blur-3xl" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12" data-route-part>
            <div className="lg:col-span-8">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#D89B52]">Choose what your day needs</p>
              <h2 className="mt-5 font-outfit text-[clamp(3.5rem,8vw,7.5rem)] font-black uppercase leading-[0.81] tracking-[-0.07em]">
                One drink.
                <span className="block font-caveat text-[0.62em] font-bold normal-case tracking-normal text-[#D89B52]">Three ways to feel supported.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/60 lg:col-span-4">
              Start with the part of your day that feels familiar. MYNE is built around all three, without adding another complicated routine.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-12" data-route-part>
            <div className="grid gap-3 lg:col-span-4 lg:self-stretch">
              {benefitStories.map((story, index) => {
                const Icon = story.icon;
                const isActive = activeBenefit === index;
                return (
                  <button
                    key={story.number}
                    type="button"
                    onClick={() => setActiveBenefit(index)}
                    aria-pressed={isActive}
                    className={`group flex min-h-32 items-center gap-5 rounded-[1.5rem] border p-5 text-left transition-all duration-300 sm:p-6 ${isActive ? "border-[#D89B52] bg-[#D89B52] text-[#27140C] shadow-2xl" : "border-white/15 bg-white/[0.045] text-white hover:border-white/30 hover:bg-white/[0.075]"}`}
                  >
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border ${isActive ? "border-[#27140C]/20 bg-[#27140C] text-[#F1C27A]" : "border-white/20 text-[#D89B52]"}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-mono text-[10px] ${isActive ? "text-[#6A2C1D]" : "text-white/45"}`}>{story.number}</span>
                      <span className="mt-1 block font-outfit text-2xl font-black uppercase tracking-[-0.035em]">{story.label}</span>
                      <span className={`mt-1 block text-[10px] font-black uppercase tracking-[0.16em] ${isActive ? "text-[#6A2C1D]" : "text-white/45"}`}>{story.feeling}</span>
                    </span>
                    <ArrowUpRight className={`h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isActive ? "text-[#27140C]" : "text-white/35"}`} />
                  </button>
                );
              })}
            </div>

            <div className="relative min-h-[620px] overflow-hidden rounded-[2rem] lg:col-span-8" aria-live="polite">
              <Image
                key={selectedBenefit.image}
                src={selectedBenefit.image}
                alt={selectedBenefit.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover animate-in fade-in zoom-in-95 duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#27140C] via-[#27140C]/15 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/25 bg-[#27140C]/70 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#F1C27A] backdrop-blur-md sm:left-7 sm:top-7">
                <SelectedBenefitIcon className="h-4 w-4" />
                {selectedBenefit.moment}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D89B52]">{selectedBenefit.label} support</p>
                <h3 className="mt-3 max-w-3xl font-outfit text-[clamp(2.8rem,6vw,6rem)] font-black uppercase leading-[0.83] tracking-[-0.06em]">
                  {selectedBenefit.title}
                </h3>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/72 sm:text-base">{selectedBenefit.copy}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="functional-blend" data-route-scene className="overflow-hidden bg-[#F4EEE5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12" data-route-part>
            <div className="lg:col-span-8">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">The functional blend</p>
              <h2 className="mt-5 font-outfit text-[clamp(3.5rem,8vw,7.2rem)] font-black uppercase leading-[0.81] tracking-[-0.07em] text-[#27140C]">Three mushrooms. <span className="font-caveat text-[0.65em] font-bold normal-case tracking-normal text-[#A75732]">One delicious drink.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C3222] lg:col-span-4">A purposeful blend without the complicated science lesson. Each functional mushroom has a place in the daily experience.</p>
          </div>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-12" data-route-part>
            <div className="relative mx-auto aspect-square w-full max-w-[640px] lg:col-span-7">
              <div className="absolute inset-0 rounded-full bg-[#EACDAE]" />
              <div className="absolute inset-5 rounded-full border border-dashed border-[#A75732]/35" />
              <Image src="/images/myne-ingredient-constellation.png" alt="MYNE functional mushroom blend" fill sizes="(max-width: 1024px) 100vw, 58vw" className="rounded-full object-cover p-7 sm:p-12" />
              <span className="absolute bottom-[8%] left-[2%] rounded-full bg-[#27140C] px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#F1C27A] shadow-xl">Coffee + function</span>
            </div>
            <div className="divide-y divide-[#3D1F14]/15 lg:col-span-5">
              {[
                ["01", "Turkey Tail", "Included as part of MYNE’s functional mushroom blend."],
                ["02", "Lion’s Mane", "Included as part of MYNE’s functional mushroom blend."],
                ["03", "Cordyceps", "Included as part of MYNE’s functional mushroom blend."],
              ].map(([number, name, copy]) => (
                <article key={name} className="grid grid-cols-[3rem_1fr] gap-4 py-7 sm:py-9">
                  <span className="font-mono text-xs text-[#C57D4C]">{number}</span>
                  <div><h3 className="font-outfit text-3xl font-black uppercase tracking-[-0.04em] text-[#27140C] sm:text-4xl">{name}</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5C3222]">{copy}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-route-scene className="relative overflow-hidden bg-[#A74E32] py-20 text-white sm:py-28">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#F1C27A_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5" data-route-part><p className="text-xs font-black uppercase tracking-[0.22em] text-[#F1C27A]">The MYNE energy experience</p><h2 className="mt-6 font-outfit text-[clamp(4rem,10vw,9rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]">Less jolt. <span className="block font-caveat text-[0.64em] font-bold normal-case tracking-normal text-[#F1C27A]">More day.</span></h2><p className="mt-7 max-w-md text-base leading-relaxed text-white/72">MYNE is designed to fit into the rhythm of a full day—giving you a simple coffee experience alongside its functional mushroom blend.</p></div>
            <div className="relative lg:col-span-7" data-route-part>
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.18em] text-[#F1C27A]"><span>Start</span><span>Middle</span><span>Keep going</span></div>
              <svg viewBox="0 0 720 330" className="mt-5 w-full overflow-visible" role="img" aria-label="An illustrative steady day rhythm">
                <path d="M8 275 C82 270 95 188 164 170 C240 150 292 145 360 148 C452 152 505 137 582 143 C646 148 684 145 712 140" fill="none" stroke="#27140C" strokeOpacity=".24" strokeWidth="22" strokeLinecap="round" />
                <path d="M8 275 C82 270 95 188 164 170 C240 150 292 145 360 148 C452 152 505 137 582 143 C646 148 684 145 712 140" fill="none" stroke="#F1C27A" strokeWidth="7" strokeLinecap="round" />
                {[164, 360, 582].map((x) => <circle key={x} cx={x} cy={x === 164 ? 170 : x === 360 ? 148 : 143} r="11" fill="#F1C27A" stroke="#A74E32" strokeWidth="5" />)}
                <line x1="8" x2="712" y1="275" y2="275" stroke="#F1C27A" strokeOpacity=".35" strokeDasharray="6 10" />
              </svg>
              <div className="grid grid-cols-3 gap-3 border-t border-white/25 pt-5 text-center">
                {["Simple start", "Supported focus", "Steady rhythm"].map((label) => <div key={label} className="text-[10px] font-black uppercase tracking-[0.16em] text-white/65">{label}</div>)}
              </div>
              <Link href="/shop" className="mt-10 inline-flex items-center gap-2 border-b border-[#F1C27A] pb-2 text-xs font-black uppercase tracking-[0.16em] text-[#F1C27A]">Discover MYNE <ArrowDownRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section data-route-scene className="overflow-hidden bg-[#F4EEE5] py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="relative min-h-[440px] overflow-hidden rounded-[1.75rem] lg:col-span-7" data-route-part>
            <Image src="/images/myne-ritual-still-life.png" alt="A simple MYNE coffee ritual" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#27140C]/85 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F1C27A]">Taste is part of the benefit</p>
              <h2 className="mt-3 max-w-2xl font-outfit text-[clamp(2.8rem,5vw,5rem)] font-black uppercase leading-[0.84] tracking-[-0.06em]">Support should taste <span className="font-caveat text-[0.68em] font-bold normal-case tracking-normal text-[#F1C27A]">delicious.</span></h2>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[1.75rem] bg-[#E8D5BE] p-6 sm:p-8 lg:col-span-5" data-route-part>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#A75732]">Built for real life</p>
              <h3 className="mt-4 font-outfit text-[clamp(2.5rem,4.4vw,4.2rem)] font-black uppercase leading-[0.84] tracking-[-0.06em] text-[#27140C]">A routine you will actually want to repeat.</h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#5C3222]">Smooth instant coffee, functional mushrooms, and two comforting flavour moods. Make it hot or cold, your way.</p>
            </div>

            <div className="mt-8">
              <div className="grid grid-cols-3 border-y border-[#3D1F14]/15 py-5">
                {[["01", "Mix"], ["02", "Stir"], ["03", "Enjoy"]].map(([number, label]) => <div key={number} className="text-center"><span className="block font-mono text-[10px] text-[#A75732]">{number}</span><span className="mt-2 block text-xs font-black uppercase tracking-[0.16em] text-[#27140C]">{label}</span></div>)}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/shop#rich-mocha" className="rounded-full bg-[#6A2C1D] px-5 py-3 text-[10px] font-black uppercase tracking-[0.16em] text-[#F1C27A]">Rich Mocha</Link>
                <Link href="/shop#roasted-hazelnut" className="rounded-full bg-[#D89B52] px-5 py-3 text-[10px] font-black uppercase tracking-[0.16em] text-[#27140C]">Roasted Hazelnut</Link>
              </div>
              <Link href="/shop" className="mt-6 inline-flex items-center gap-2 border-b border-[#A75732] pb-2 text-xs font-black uppercase tracking-[0.16em] text-[#27140C]">Meet the products <ArrowUpRight className="h-4 w-4 text-[#A75732]" /></Link>
            </div>
          </div>
        </div>
      </section>
      <EarlyAccessBand onOpen={() => openWaitlist("both")} />
    </div>
  );
}

const journalGroups = [
  { category: "Digestion", image: "/images/myne-problem-digestion.png", articles: ["Why Do I Feel Bloated?", "What Causes Daily Bloating?", "Foods That Can Make You Feel Bloated", "How to Build a Better Daily Digestion Routine"] },
  { category: "Focus", image: "/images/myne-problem-focus.png", articles: ["Why Is It So Hard to Focus?", "How to Stay Focused While Studying", "How to Stay Focused During Long Work Hours"] },
  { category: "Energy", image: "/images/myne-problem-energy.png", articles: ["Why Does Your Energy Drop During the Day?", "How to Maintain Energy Throughout the Day", "Understanding Caffeine and Energy"] },
  { category: "Functional Mushrooms", image: "/images/myne-ingredient-constellation.png", articles: ["What Is Lion’s Mane?", "What Is Cordyceps?", "What Is Turkey Tail?", "What Are Functional Mushrooms?"] },
  { category: "MYNE", image: "/images/myne-ritual-still-life.png", articles: ["Why We Created MYNE", "What’s Inside MYNE?", "How to Prepare MYNE", "How MYNE Is Being Developed"] },
];

export function JournalExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();
  useRouteMotion(rootRef);

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      <section data-route-scene className="bg-[#F4EEE5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9" data-route-part><p className="text-xs font-black uppercase tracking-[0.22em] text-[#A75732]">Read what your day is asking</p><h1 className="mt-5 font-outfit text-[clamp(4rem,11vw,10rem)] font-black uppercase leading-[0.76] tracking-[-0.08em] text-[#27140C]">The MYNE <span className="font-caveat text-[0.58em] font-bold normal-case tracking-normal text-[#A75732]">Journal.</span></h1></div>
            <p className="max-w-sm text-base leading-relaxed text-[#5C3222] lg:col-span-3" data-route-part>Simple answers for better everyday wellness. Built around the questions people are already asking.</p>
          </div>
        </div>
      </section>

      <section data-route-scene className="bg-[#27140C] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="relative min-h-[480px] overflow-hidden rounded-[2rem] lg:col-span-7" data-route-part><Image src="/images/myne-ritual-still-life.png" alt="MYNE journal still life" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#27140C]/35" /></div>
          <div className="lg:col-span-5" data-route-part><p className="text-xs font-black uppercase tracking-[0.22em] text-[#D89B52]">The editorial promise</p><h2 className="mt-5 font-outfit text-5xl font-black uppercase leading-[0.84] tracking-[-0.06em] sm:text-7xl">Start with the question. <span className="font-caveat text-[0.65em] font-bold normal-case tracking-normal text-[#D89B52]">Keep the answer useful.</span></h2><p className="mt-7 max-w-md text-base leading-relaxed text-white/65">Digestion, focus, energy, functional mushrooms, and the making of MYNE—explained simply, without turning everyday wellness into homework.</p></div>
        </div>
      </section>

      <section data-route-scene className="bg-[#FBF7F1] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-12 flex items-end justify-between gap-6" data-route-part><div><p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">Planned reading</p><h2 className="mt-4 font-outfit text-4xl font-black uppercase tracking-[-0.05em] text-[#27140C] sm:text-6xl">Five shelves. Real questions.</h2></div><span className="hidden text-[10px] font-black uppercase tracking-[0.18em] text-[#A75732] sm:block">Articles coming soon</span></div>
          <div className="divide-y divide-[#3D1F14]/15 border-y border-[#3D1F14]/15" data-route-part>
            {journalGroups.map((group, index) => (
              <article key={group.category} className="group grid gap-6 py-8 sm:grid-cols-[5rem_1fr] lg:grid-cols-[6rem_15rem_1fr_auto] lg:items-center">
                <span className="font-outfit text-5xl font-black tracking-[-0.07em] text-[#C57D4C]/35 transition group-hover:text-[#C57D4C]">0{index + 1}</span>
                <div className="relative hidden h-24 overflow-hidden rounded-2xl lg:block"><Image src={group.image} alt="" fill sizes="240px" className="object-cover transition duration-500 group-hover:scale-105" /></div>
                <div><h3 className="font-outfit text-3xl font-black uppercase tracking-[-0.04em] text-[#27140C] sm:text-4xl">{group.category}</h3><div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">{group.articles.map((article) => <span key={article} className="text-xs font-medium text-[#5C3222] after:ml-4 after:text-[#C57D4C] after:content-['/'] last:after:content-none">{article}</span>)}</div></div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#3D1F14]/15 px-4 py-2 text-[9px] font-black uppercase tracking-[0.16em] text-[#A75732]">Coming soon <ArrowUpRight className="h-3.5 w-3.5" /></span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <EarlyAccessBand onOpen={() => openWaitlist("both")} />
    </div>
  );
}

function EarlyAccessBand({ onOpen }: { onOpen: () => void }) {
  return (
    <section data-route-scene className="relative overflow-hidden bg-gradient-to-br from-[#E2AA68] via-[#C57D4C] to-[#A8582C] py-20 text-[#241209] sm:py-28">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:px-12" data-route-part>
        <div><div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#241209] px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white"><Sparkles className="h-4 w-4 text-[#D89B52]" />Launching soon in India</div><h2 className="font-outfit text-[clamp(3.8rem,9vw,8.4rem)] font-black uppercase leading-[0.79] tracking-[-0.075em]">Be one of the <span className="font-caveat text-[0.66em] font-bold normal-case tracking-normal text-white">first.</span></h2></div>
        <button type="button" onClick={onOpen} className="inline-flex items-center gap-3 rounded-full bg-[#241209] px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-white shadow-2xl transition hover:scale-105"><span>Get early access</span><ArrowUpRight className="h-5 w-5 text-[#D89B52]" /></button>
      </div>
    </section>
  );
}
