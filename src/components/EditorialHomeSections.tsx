"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useLayoutEffect, useRef } from "react";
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

const problems = [
  {
    number: "01",
    eyebrow: "Digestion",
    title: "Feeling bloated?",
    copy: "That heavy, uncomfortable feeling can make the rest of your day feel harder than it should.",
    image: "/images/myne-problem-digestion.png",
    alt: "A woman experiencing everyday digestive discomfort",
    icon: HeartPulse,
    tone: "bg-[#7A3826]",
  },
  {
    number: "02",
    eyebrow: "Focus",
    title: "Can’t stay focused?",
    copy: "Work, study, business, and everyday responsibilities all ask for your attention.",
    image: "/images/myne-problem-focus.png",
    alt: "A professional having difficulty staying focused at his desk",
    icon: Brain,
    tone: "bg-[#27140C]",
  },
  {
    number: "03",
    eyebrow: "Energy",
    title: "Energy running low?",
    copy: "Your day can demand more from you than that first burst of energy can carry.",
    image: "/images/myne-problem-energy.png",
    alt: "A woman experiencing an ordinary afternoon energy drop",
    icon: Zap,
    tone: "bg-[#A85C32]",
  },
];

const supportPillars = [
  {
    number: "01",
    name: "Turkey Tail",
    label: "For everyday digestion",
    copy: "Included in MYNE’s functional blend, created around everyday digestive wellness.",
    icon: HeartPulse,
  },
  {
    number: "02",
    name: "Lion’s Mane",
    label: "For focus & alertness",
    copy: "Included in MYNE’s functional blend, designed to support focus and mental alertness.",
    icon: Brain,
  },
  {
    number: "03",
    name: "Cordyceps",
    label: "For steady energy",
    copy: "Included in MYNE’s functional blend, designed to support steady everyday energy.",
    icon: Zap,
  },
];

export default function EditorialHomeSections() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-editorial-reveal]").forEach((section) => {
        const parts = section.querySelectorAll("[data-editorial-part]");
        gsap.fromTo(
          parts,
          { autoAlpha: 0, y: 42 },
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

      gsap.utils.toArray<HTMLElement>("[data-editorial-image]").forEach((image) => {
        gsap.fromTo(
          image,
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: image.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section
        id="problems"
        data-editorial-reveal
        className="overflow-hidden bg-[#F4EEE5] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8" data-editorial-part>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#A75732]">
                Start with your day
              </p>
              <h2 className="mt-5 max-w-5xl font-outfit text-[clamp(3.4rem,8vw,7.8rem)] font-black uppercase leading-[0.81] tracking-[-0.07em] text-[#27140C]">
                Three everyday problems.
                <span className="block font-caveat text-[0.58em] font-bold normal-case tracking-normal text-[#A75732]">
                  One simple daily solution.
                </span>
              </h2>
            </div>
            <p
              className="max-w-sm text-base leading-relaxed text-[#5C3222] lg:col-span-4"
              data-editorial-part
            >
              You do not need to be a coffee person to recognize these moments. You just need a day that asks a lot from you.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <article
                  key={problem.number}
                  data-editorial-part
                  className={`group relative min-h-[560px] overflow-hidden rounded-[2rem] ${index === 0 ? "lg:col-span-5" : index === 1 ? "lg:col-span-3" : "lg:col-span-4"}`}
                >
                  <Image
                    src={problem.image}
                    alt={problem.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 34vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    data-editorial-image
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#27140C]/5 via-transparent to-[#27140C]/95" />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/25 bg-[#27140C]/65 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    <Icon className="h-3.5 w-3.5 text-[#F1C27A]" />
                    {problem.number} / {problem.eyebrow}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    <h3 className="font-outfit text-4xl font-black uppercase leading-[0.88] tracking-[-0.05em] sm:text-5xl">
                      {problem.title}
                    </h3>
                    <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/72">
                      {problem.copy}
                    </p>
                  </div>
                  <span className={`absolute right-5 top-5 h-2.5 w-2.5 rounded-full ${problem.tone}`} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        data-editorial-reveal
        className="relative overflow-hidden bg-[#27140C] py-20 text-[#FAF6F0] sm:py-28"
      >
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#C57D4C]/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#D89B52]/15 blur-3xl" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4" data-editorial-part>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#D89B52]">
                Imagine a better rhythm
              </p>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-white/65">
                Not an extreme transformation. Just a little more comfort, clarity, and staying power in the day you already have.
              </p>
            </div>
            <div className="lg:col-span-8" data-editorial-part>
              <div className="space-y-2 font-outfit text-[clamp(3.8rem,9vw,8.7rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]">
                <div>Feel lighter.</div>
                <div className="text-[#D89B52]">Think clearer.</div>
                <div>Keep going.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="story"
        data-editorial-reveal
        className="overflow-hidden bg-[#FBF7F1] py-20 sm:py-32"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5" data-editorial-part>
            <div className="mb-6 flex items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-[#8E4D28]">
              <span className="h-px w-10 bg-[#C57D4C]" />
              Meet MYNE
            </div>
            <h2 className="max-w-xl font-outfit text-[clamp(3.2rem,7vw,7.25rem)] font-black uppercase leading-[0.84] tracking-[-0.06em] text-[#27140C]">
              A delicious daily drink
              <span className="block font-caveat text-[0.58em] font-bold normal-case tracking-normal text-[#A75732]">
                made for better days.
              </span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-[#5C3222] sm:text-lg">
              MYNE combines instant coffee with carefully selected functional mushroom extracts in one easy drink built around digestion, focus, and steady energy.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C3222]/80">
              No complicated routine. No complicated preparation. Just mix, stir, and enjoy—hot, cold, or made your way.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => openWaitlist("both")}
                className="group inline-flex items-center gap-3 rounded-full bg-[#27140C] px-7 py-4 text-xs font-black uppercase tracking-[0.16em] text-white shadow-xl transition hover:bg-[#3D1F14]"
              >
                Join early access
                <ArrowUpRight className="h-4 w-4 text-[#D89B52] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 border-b-2 border-[#C57D4C] pb-2 text-xs font-black uppercase tracking-[0.16em] text-[#27140C]"
              >
                Meet the blends <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div
            className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-[#B86B42] shadow-2xl shadow-[#3D1F14]/20 sm:min-h-[650px] lg:col-span-7"
            data-editorial-part
          >
            <Image
              src="/images/Create_mushroom_coffee_photos_2K_202608081812.jpeg"
              alt="MYNE instant mushroom coffee with Rich Mocha and Roasted Hazelnut pouches"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              data-editorial-image
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#27140C]/35 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-full border border-white/30 bg-[#27140C]/80 px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.17em] text-[#FAF6F0] backdrop-blur-sm sm:bottom-8 sm:left-8">
              Simple · Delicious · Functional
            </div>
          </div>
        </div>
      </section>

      <section
        id="benefits"
        data-editorial-reveal
        className="overflow-hidden bg-[#FBF7F1] py-20 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-4xl" data-editorial-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">
              Three acts. One cup.
            </p>
            <h2 className="mt-5 font-outfit text-[clamp(3.4rem,8vw,7.5rem)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-[#27140C]">
              Your day has more than one
              <span className="font-caveat text-[0.6em] font-bold normal-case tracking-normal text-[#A75732]"> setting.</span>
            </h2>
          </div>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 grid gap-12 lg:order-1 lg:col-span-3" data-editorial-part>
              {supportPillars.slice(0, 2).map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article key={pillar.number}>
                    <div className="flex items-center gap-3 text-[#C57D4C]">
                      <span className="font-mono text-xs">{pillar.number}</span>
                      <span className="h-px flex-1 bg-[#C57D4C]/40" />
                    </div>
                    <Icon className="mt-5 h-6 w-6 text-[#27140C]" />
                    <h3 className="mt-4 font-outfit text-3xl font-black uppercase tracking-[-0.04em] text-[#27140C] sm:text-4xl">
                      {pillar.name}
                    </h3>
                    <p className="mt-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#C57D4C]">
                      {pillar.label}
                    </p>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5C3222]">
                      {pillar.copy}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="order-1 relative mx-auto aspect-square w-full max-w-[650px] lg:order-2 lg:col-span-6" data-editorial-part>
              <div className="absolute inset-0 rounded-full bg-[#EACDAE]" />
              <div className="absolute inset-5 rounded-full border border-dashed border-[#C57D4C]/45" />
              <Image
                src="/images/myne-ingredient-constellation.png"
                alt="Arabica coffee, Turkey Tail, Lion’s Mane, and Cordyceps"
                fill
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="rounded-full object-cover p-7 sm:p-11"
                data-editorial-image
              />
              <div className="absolute bottom-[8%] left-[3%] rounded-full bg-[#27140C] px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#F1C27A] shadow-xl">
                Coffee + function
              </div>
              <div className="absolute right-[1%] top-[11%] rounded-full border border-[#27140C]/15 bg-[#FAF6F0] px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#27140C] shadow-xl">
                Good ingredients. Simple routine.
              </div>
            </div>

            <div className="order-3 lg:col-span-3" data-editorial-part>
              {supportPillars.slice(2).map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article key={pillar.number}>
                    <div className="flex items-center gap-3 text-[#C57D4C]">
                      <span className="font-mono text-xs">{pillar.number}</span>
                      <span className="h-px flex-1 bg-[#C57D4C]/40" />
                    </div>
                    <Icon className="mt-5 h-6 w-6 text-[#27140C]" />
                    <h3 className="mt-4 font-outfit text-3xl font-black uppercase tracking-[-0.04em] text-[#27140C] sm:text-4xl">
                      {pillar.name}
                    </h3>
                    <p className="mt-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#C57D4C]">
                      {pillar.label}
                    </p>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5C3222]">
                      {pillar.copy}
                    </p>
                  </article>
                );
              })}
              <Link
                href="/benefits"
                className="group mt-12 inline-flex items-center gap-2 border-b-2 border-[#C57D4C] pb-2 text-xs font-black uppercase tracking-[0.16em] text-[#27140C]"
              >
                Explore all benefits
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="blends"
        data-editorial-reveal
        className="relative overflow-hidden bg-[#27140C] py-20 text-[#FAF6F0] sm:py-28"
      >
        <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#C57D4C]/25 blur-3xl" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7" data-editorial-part>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#D89B52]">The product</p>
              <h2 className="mt-5 max-w-4xl font-outfit text-[clamp(3.5rem,9vw,8rem)] font-black uppercase leading-[0.8] tracking-[-0.07em]">
                Meet your new
                <span className="block font-caveat text-[0.64em] font-bold normal-case tracking-normal text-[#D89B52]">daily drink.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/65 lg:col-span-4 lg:col-start-9" data-editorial-part>
              Two first-batch flavours. One simple instant format. Functional does not have to taste boring.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <article className="relative min-h-[590px] overflow-hidden rounded-[2rem] bg-[#6A2C1D] p-6 sm:p-9 lg:col-span-7" data-editorial-part>
              <div className="absolute -right-10 bottom-[-8rem] h-80 w-80 rounded-full bg-[#D89B52]/25 blur-3xl" />
              <p className="relative text-[11px] font-black uppercase tracking-[0.22em] text-[#F1C27A]">01 / Rich Mocha</p>
              <h3 className="relative mt-4 max-w-sm font-outfit text-5xl font-black uppercase leading-[0.84] tracking-[-0.06em] sm:text-7xl">Deep cocoa. Smooth coffee.</h3>
              <p className="relative mt-6 max-w-xs text-sm leading-relaxed text-white/70">A rich mocha experience combining smooth coffee with MYNE’s functional mushroom blend.</p>
              <button type="button" onClick={() => openWaitlist("mocha")} className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs font-black uppercase tracking-widest transition hover:bg-white hover:text-[#3D1F14]">
                Get early access <ArrowUpRight className="h-4 w-4" />
              </button>
              <Image src="/images/rich mocha front.png" alt="MYNE Rich Mocha pouch" width={470} height={680} className="absolute bottom-[-2rem] right-[-1rem] w-[58%] rotate-[4deg] object-contain drop-shadow-[0_28px_34px_rgba(0,0,0,0.45)] sm:right-[2%]" />
              <span className="absolute bottom-7 left-7 font-caveat text-2xl text-[#F1C27A]">cocoa, but make it functional</span>
            </article>

            <article className="relative min-h-[590px] overflow-hidden rounded-[2rem] bg-[#D89B52] p-6 text-[#27140C] sm:p-9 lg:col-span-5" data-editorial-part>
              <div className="absolute -left-16 top-8 h-56 w-56 rounded-full bg-[#FAF6F0]/40 blur-3xl" />
              <p className="relative text-[11px] font-black uppercase tracking-[0.22em] text-[#6A2C1D]">02 / Roasted Hazelnut</p>
              <h3 className="relative mt-4 max-w-sm font-outfit text-5xl font-black uppercase leading-[0.84] tracking-[-0.06em] sm:text-6xl">Warm roasted-nut flavour.</h3>
              <p className="relative mt-6 max-w-xs text-sm leading-relaxed text-[#3D1F14]/80">A comforting hazelnut blend created for an easy, delicious daily drink.</p>
              <button type="button" onClick={() => openWaitlist("hazelnut")} className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-[#27140C]/30 px-5 py-3 text-xs font-black uppercase tracking-widest transition hover:bg-[#27140C] hover:text-white">
                Get early access <ArrowUpRight className="h-4 w-4" />
              </button>
              <Image src="/images/roosted hazelnut front.png" alt="MYNE Roasted Hazelnut pouch" width={430} height={650} className="absolute bottom-[-1.5rem] right-[-1.5rem] w-[68%] -rotate-[5deg] object-contain drop-shadow-[0_28px_34px_rgba(65,31,14,0.38)]" />
              <span className="absolute bottom-7 left-7 font-caveat text-2xl text-[#6A2C1D]">smooth, warm, yours</span>
            </article>
          </div>

          <Link href="/shop" className="group mt-9 inline-flex items-center gap-3 border-b border-[#D89B52] pb-2 text-xs font-black uppercase tracking-[0.18em] text-[#D89B52]">
            Explore products and ingredients <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </section>

      <section data-editorial-reveal className="overflow-hidden bg-[#FBF7F1] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="relative min-h-[480px] overflow-hidden rounded-[2rem] lg:col-span-7" data-editorial-part>
            <Image
              src="/images/myne-ritual-still-life.png"
              alt="A warm cup of coffee with functional mushrooms and coffee beans"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              data-editorial-image
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#27140C]/20" />
          </div>
          <div className="lg:col-span-5" data-editorial-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">Then comes taste</p>
            <h2 className="mt-5 font-outfit text-[clamp(3.3rem,7vw,6.8rem)] font-black uppercase leading-[0.84] tracking-[-0.07em] text-[#27140C]">
              Wellness you will actually
              <span className="font-caveat text-[0.68em] font-bold normal-case tracking-normal text-[#A75732]"> look forward to.</span>
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-[#5C3222]">
              Deep cocoa or warm roasted hazelnut, mixed hot or cold. MYNE is being made to feel less like another wellness task and more like the delicious part of your day.
            </p>
          </div>
        </div>
      </section>

      <section data-editorial-reveal className="bg-[#F4EEE5] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4" data-editorial-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">Why MYNE?</p>
            <div className="mt-8 font-caveat text-4xl font-bold text-[#A75732] sm:text-5xl">for real life.</div>
          </div>
          <div className="lg:col-span-8" data-editorial-part>
            <h2 className="font-outfit text-[clamp(3.4rem,8vw,7.4rem)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-[#27140C]">
              Everyday wellness should be easier to enjoy.
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#5C3222] sm:text-lg">
              MYNE was created around a simple idea: support should fit naturally into your day. We are building a drink around how you feel, how you perform, and how easy it is to make the ritual your own.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#3D1F14]/15 pt-7 font-outfit text-2xl font-black uppercase text-[#27140C] sm:text-3xl">
              <span>Simple.</span><span>Delicious.</span><span>Functional.</span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="offers"
        data-editorial-reveal
        className="relative overflow-hidden border-y-2 border-[#241209]/15 bg-gradient-to-br from-[#E2AA68] via-[#C57D4C] to-[#A8582C] py-20 text-[#241209] sm:py-28"
      >
        <div className="absolute right-10 top-0 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-20 left-10 h-80 w-80 rounded-full bg-[#241209]/15 blur-3xl" />
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-4 sm:px-8 lg:flex-row lg:items-end lg:px-12" data-editorial-part>
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#241209] px-3.5 py-1.5 text-xs font-black uppercase tracking-[0.22em] text-[#FAF6F0] shadow-md">
              <Sparkles className="h-4 w-4 text-[#D89B52]" />
              <span>Launching soon in India</span>
            </div>
            <h2 className="font-outfit text-[clamp(3.7rem,9vw,8.5rem)] font-black uppercase leading-[0.8] tracking-[-0.07em] text-[#241209]">
              Your day<br />
              deserves <span className="font-caveat text-[0.74em] font-bold normal-case tracking-normal text-white drop-shadow-sm">more.</span>
            </h2>
            <p className="mt-7 max-w-xl text-base font-medium leading-relaxed text-[#241209]/75">
              Be one of the first to know when MYNE is ready. Join the early-access list for launch news and first-batch updates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openWaitlist("both")}
            className="group inline-flex items-center gap-4 rounded-full border border-white/20 bg-[#241209] px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-[#FAF6F0] shadow-2xl transition hover:scale-105 hover:bg-[#3D1F14] sm:px-10"
          >
            <span>Get early access</span>
            <ArrowUpRight className="h-5 w-5 text-[#D89B52] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </section>
    </div>
  );
}
