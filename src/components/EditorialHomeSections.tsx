"use client";

import Image from "next/image";
import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowUpRight,
  Brain,
  Coffee,
  HeartPulse,
  Plus,
  Sparkles,
  Zap,
} from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  [
    "How does MYNE fit into my coffee routine?",
    "Scoop roughly one teaspoon into 150–200ml of hot or cold liquid, stir for five seconds, and make it yours with milk or a sweetener if you like.",
  ],
  [
    "What makes it functional?",
    "Every cup pairs Arabica coffee with Turkey Tail, Lion’s Mane, and Cordyceps extracts—three mushrooms chosen for gut comfort, focus, and steady energy support.",
  ],
  [
    "Is it dairy-free and sugar-free?",
    "Yes. MYNE is formulated with zero added sugar and no dairy, so the rest of your cup is completely up to you.",
  ],
  [
    "When can I try the first batch?",
    "The first two blends are launching soon. Join the VIP list for launch timing, first-batch access, and your early reservation code.",
  ],
];

const benefits = [
  {
    number: "01",
    name: "Turkey Tail",
    label: "For the soft start",
    copy: "A gut-minded extract for a gentler-feeling coffee ritual.",
    icon: HeartPulse,
    className: "lg:-translate-y-10",
  },
  {
    number: "02",
    name: "Lion’s Mane",
    label: "For the clear middle",
    copy: "A focused layer for the work, study, and making part of your day.",
    icon: Brain,
    className: "lg:translate-y-16",
  },
  {
    number: "03",
    name: "Cordyceps",
    label: "For the long finish",
    copy: "A steady-energy companion when your day asks for more staying power.",
    icon: Zap,
    className: "lg:-translate-y-4",
  },
];

const ritual = [
  ["01", "Scoop", "A rounded teaspoon. No ceremony required."],
  ["02", "Pour", "Hot water, iced water, oat, almond, soy—your call."],
  ["03", "Stir", "Five seconds until it disappears into the cup."],
  ["04", "Go", "Enjoy a coffee ritual with a little more intention."],
];

export default function EditorialHomeSections() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openWaitlist = useWaitlist();
  const [openFaq, setOpenFaq] = useState(0);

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
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section id="story" data-editorial-reveal className="overflow-hidden bg-[#F4EEE5] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5" data-editorial-part>
            <div className="mb-6 flex items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-[#8E4D28]">
              <span className="h-px w-10 bg-[#C57D4C]" />
              The MYNE premise
            </div>
            <h2 className="max-w-xl font-outfit text-[clamp(3.2rem,7vw,7.25rem)] font-black uppercase leading-[0.84] tracking-[-0.06em] text-[#27140C]">
              Good coffee
              <span className="block font-caveat text-[0.58em] font-bold normal-case tracking-normal text-[#A75732]">should leave room</span>
              for your day.
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-[#5C3222] sm:text-lg">
              MYNE brings premium Arabica and a purposeful triple-mushroom blend into one very normal, very delicious daily moment. Less performance theatre. More coffee you look forward to.
            </p>
            <button
              type="button"
              onClick={() => openWaitlist("both")}
              className="group mt-8 inline-flex items-center gap-3 border-b-2 border-[#27140C] pb-2 text-xs font-black uppercase tracking-[0.18em] text-[#27140C] transition hover:border-[#C57D4C] hover:text-[#C57D4C]"
            >
              Meet the first batch
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </button>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#B86B42] shadow-2xl shadow-[#3D1F14]/20 sm:min-h-[560px] lg:col-span-7" data-editorial-part>
            <Image src="/images/Create_mushroom_coffee_photos_2K_202608081812.jpeg" alt="Coffee, Arabica beans, and functional mushrooms in a morning ritual" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-r from-[#27140C]/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-[#27140C]/80 px-4 py-2 text-[10px] font-black uppercase tracking-[0.17em] text-[#FAF6F0] backdrop-blur-sm sm:bottom-8 sm:left-8">
              A different kind of daily splash
            </div>
            <div className="absolute right-5 top-5 h-24 w-24 rounded-full border border-[#F1C27A]/50 bg-[#27140C]/85 p-4 text-center text-[10px] font-black uppercase leading-tight tracking-[0.16em] text-[#F1C27A] sm:right-8 sm:top-8 sm:h-28 sm:w-28 sm:p-5">
              Made for the whole morning
            </div>
          </div>
        </div>
      </section>

      <section id="blends" data-editorial-reveal className="relative overflow-hidden bg-[#27140C] py-20 text-[#FAF6F0] sm:py-28">
        <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#C57D4C]/25 blur-3xl" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7" data-editorial-part>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#D89B52]">The debut duo</p>
              <h2 className="mt-5 max-w-4xl font-outfit text-[clamp(3.5rem,9vw,8rem)] font-black uppercase leading-[0.8] tracking-[-0.07em]">
                Choose your
                <span className="font-caveat text-[0.64em] font-bold normal-case tracking-normal text-[#D89B52]">mood, not a compromise.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/65 lg:col-span-4 lg:col-start-9" data-editorial-part>
              One formula, two distinct personalities. Pick cocoa-deep comfort or a golden, roasted-nut finish—and keep the functional ritual the same.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <article className="relative min-h-[590px] overflow-hidden rounded-[2rem] bg-[#6A2C1D] p-6 sm:p-9 lg:col-span-7" data-editorial-part>
              <div className="absolute -right-10 bottom-[-8rem] h-80 w-80 rounded-full bg-[#D89B52]/25 blur-3xl" />
              <p className="relative text-[11px] font-black uppercase tracking-[0.22em] text-[#F1C27A]">01 / Rich Mocha</p>
              <h3 className="relative mt-4 max-w-sm font-outfit text-5xl font-black uppercase leading-[0.84] tracking-[-0.06em] sm:text-7xl">Dark cocoa. Soft landing.</h3>
              <p className="relative mt-6 max-w-xs text-sm leading-relaxed text-white/70">For slow starts, deep work, and anyone who prefers their coffee with a little drama.</p>
              <button type="button" onClick={() => openWaitlist("mocha")} className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs font-black uppercase tracking-widest transition hover:bg-white hover:text-[#3D1F14]">
                Reserve Rich Mocha <ArrowUpRight className="h-4 w-4" />
              </button>
              <Image src="/images/rich mocha front.png" alt="MYNE Rich Mocha pouch" width={470} height={680} className="absolute bottom-[-2rem] right-[-1rem] w-[58%] rotate-[4deg] object-contain drop-shadow-[0_28px_34px_rgba(0,0,0,0.45)] sm:right-[2%]" />
              <span className="absolute bottom-7 left-7 font-caveat text-2xl text-[#F1C27A]">cocoa, but make it clever</span>
            </article>

            <article className="relative min-h-[590px] overflow-hidden rounded-[2rem] bg-[#D89B52] p-6 text-[#27140C] sm:p-9 lg:col-span-5" data-editorial-part>
              <div className="absolute -left-16 top-8 h-56 w-56 rounded-full bg-[#FAF6F0]/40 blur-3xl" />
              <p className="relative text-[11px] font-black uppercase tracking-[0.22em] text-[#6A2C1D]">02 / Roasted Hazelnut</p>
              <h3 className="relative mt-4 max-w-sm font-outfit text-5xl font-black uppercase leading-[0.84] tracking-[-0.06em] sm:text-6xl">Golden hour in a cup.</h3>
              <p className="relative mt-6 max-w-xs text-sm leading-relaxed text-[#3D1F14]/80">For bright plans, full calendars, and the sort of morning that deserves a smooth finish.</p>
              <button type="button" onClick={() => openWaitlist("hazelnut")} className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-[#27140C]/30 px-5 py-3 text-xs font-black uppercase tracking-widest transition hover:bg-[#27140C] hover:text-white">
                Reserve Hazelnut <ArrowUpRight className="h-4 w-4" />
              </button>
              <Image src="/images/roosted hazelnut front.png" alt="MYNE Roasted Hazelnut pouch" width={430} height={650} className="absolute bottom-[-1.5rem] right-[-1.5rem] w-[68%] -rotate-[5deg] object-contain drop-shadow-[0_28px_34px_rgba(65,31,14,0.38)]" />
              <span className="absolute bottom-7 left-7 font-caveat text-2xl text-[#6A2C1D]">a nutty little plot twist</span>
            </article>
          </div>
        </div>
      </section>

      <section id="benefits" data-editorial-reveal className="overflow-hidden bg-[#FBF7F1] py-20 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl" data-editorial-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">Three acts. One cup.</p>
            <h2 className="mt-5 font-outfit text-[clamp(3.3rem,8vw,7.5rem)] font-black uppercase leading-[0.84] tracking-[-0.07em] text-[#27140C]">
              Your day has more than one
              <span className="font-caveat text-[0.58em] font-bold normal-case tracking-normal text-[#A75732]">setting.</span>
            </h2>
          </div>

          <div className="mt-14 grid items-center gap-8 lg:grid-cols-12">
            <div className="order-2 grid gap-7 lg:order-1 lg:col-span-3" data-editorial-part>
              {benefits.slice(0, 2).map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.number} className={benefit.className}>
                    <div className="flex items-center gap-3 text-[#C57D4C]"><span className="font-mono text-xs">{benefit.number}</span><span className="h-px flex-1 bg-[#C57D4C]/40" /></div>
                    <Icon className="mt-4 h-6 w-6 text-[#27140C]" />
                    <h3 className="mt-3 font-outfit text-3xl font-black uppercase tracking-tight text-[#27140C]">{benefit.name}</h3>
                    <p className="mt-1 text-xs font-black uppercase tracking-widest text-[#C57D4C]">{benefit.label}</p>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5C3222]">{benefit.copy}</p>
                  </div>
                );
              })}
            </div>

            <div className="order-1 relative mx-auto aspect-square w-full max-w-[620px] lg:order-2 lg:col-span-6" data-editorial-part>
              <div className="absolute inset-5 rounded-full border border-dashed border-[#C57D4C]/40 animate-spin-slow" />
              <div className="absolute inset-0 rounded-full bg-[#EACDAE]" />
              <Image src="/images/myne-ingredient-constellation.png" alt="Turkey Tail, Lion’s Mane, Cordyceps, and Arabica coffee beans" fill sizes="(max-width: 1024px) 90vw, 42vw" className="rounded-full object-cover p-6 sm:p-10" />
              <div className="absolute bottom-[9%] left-[5%] rounded-full bg-[#27140C] px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#F1C27A] shadow-xl">Coffee + function</div>
              <div className="absolute right-[3%] top-[14%] rounded-full border border-[#27140C]/15 bg-[#FAF6F0] px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#27140C] shadow-xl">No big reveal. Just good ingredients.</div>
            </div>

            <div className="order-3 lg:col-span-3" data-editorial-part>
              {benefits.slice(2).map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.number} className={benefit.className}>
                    <div className="flex items-center gap-3 text-[#C57D4C]"><span className="font-mono text-xs">{benefit.number}</span><span className="h-px flex-1 bg-[#C57D4C]/40" /></div>
                    <Icon className="mt-4 h-6 w-6 text-[#27140C]" />
                    <h3 className="mt-3 font-outfit text-3xl font-black uppercase tracking-tight text-[#27140C]">{benefit.name}</h3>
                    <p className="mt-1 text-xs font-black uppercase tracking-widest text-[#C57D4C]">{benefit.label}</p>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5C3222]">{benefit.copy}</p>
                  </div>
                );
              })}
              <button type="button" onClick={() => openWaitlist("both")} className="mt-12 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[#27140C] underline decoration-[#C57D4C] decoration-2 underline-offset-8 hover:text-[#C57D4C]">See what’s in the first batch <ArrowUpRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </section>

      <section data-editorial-reveal className="relative overflow-hidden bg-[#A74E32] py-20 text-[#FAF6F0] sm:py-28">
        <div className="absolute left-0 top-0 h-full w-full opacity-20 [background-image:radial-gradient(#F1C27A_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5" data-editorial-part>
              <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-[#F1C27A]"><Coffee className="h-4 w-4" /> The MYNE energy edit</div>
              <h2 className="mt-6 font-outfit text-[clamp(3.5rem,8vw,7.5rem)] font-black uppercase leading-[0.8] tracking-[-0.07em]">Less jolt.<span className="block font-caveat text-[0.68em] font-bold normal-case tracking-normal text-[#F1C27A]">More day.</span></h2>
              <p className="mt-7 max-w-md text-base leading-relaxed text-white/75">We use around 50mg of caffeine per serving—then let the rest of the cup earn its place through flavour and an intentional blend of functional extracts.</p>
            </div>
            <div className="relative lg:col-span-7" data-editorial-part>
              <div className="absolute left-0 top-0 text-[10px] font-black uppercase tracking-widest text-[#F1C27A]">Morning</div>
              <div className="absolute right-0 top-0 text-[10px] font-black uppercase tracking-widest text-[#F1C27A]">Afternoon</div>
              <svg viewBox="0 0 720 330" className="mt-8 w-full overflow-visible" role="img" aria-label="Illustrative energy curve">
                <path d="M0 280 C70 280 90 165 160 165 C235 165 245 125 320 136 C420 151 490 121 580 141 C645 155 678 149 720 142" fill="none" stroke="#F1C27A" strokeWidth="7" strokeLinecap="round" />
                <path d="M0 280 C70 280 90 165 160 165 C235 165 245 125 320 136 C420 151 490 121 580 141 C645 155 678 149 720 142" fill="none" stroke="#27140C" strokeOpacity=".25" strokeWidth="18" strokeLinecap="round" />
                {[160, 320, 580].map((x) => <circle key={x} cx={x} cy={x === 160 ? 165 : x === 320 ? 136 : 141} r="11" fill="#F1C27A" stroke="#A74E32" strokeWidth="5" />)}
                <line x1="0" x2="720" y1="280" y2="280" stroke="#F1C27A" strokeOpacity=".4" strokeDasharray="6 10" />
              </svg>
              <div className="mt-2 grid grid-cols-3 gap-3 border-t border-white/30 pt-5 text-center">
                {[['~50mg', 'Caffeine'], ['10.8 kcal', 'Per serving'], ['0g', 'Added sugar']].map(([value, label]) => <div key={label}><div className="font-outfit text-3xl font-black sm:text-4xl">{value}</div><div className="mt-1 text-[10px] font-black uppercase tracking-[0.15em] text-white/60">{label}</div></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="routine" data-editorial-reveal className="bg-[#F4EEE5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 border-b border-[#3D1F14]/15 pb-10 lg:grid-cols-12" data-editorial-part>
            <h2 className="font-outfit text-[clamp(3.4rem,8vw,7rem)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-[#27140C] lg:col-span-8">The ritual is <span className="font-caveat text-[0.7em] font-bold normal-case tracking-normal text-[#A75732]">five seconds.</span></h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C3222] lg:col-span-4">No new morning personality required. Just a mug, a spoon, and whatever your day has planned.</p>
          </div>
          <div className="grid divide-y divide-[#3D1F14]/15 lg:grid-cols-4 lg:divide-x lg:divide-y-0" data-editorial-part>
            {ritual.map(([number, title, copy], index) => (
              <div key={number} className="group relative min-h-72 px-0 py-8 sm:py-10 lg:px-7">
                <div className="font-outfit text-7xl font-black tracking-[-0.08em] text-[#C57D4C]/30 transition-colors group-hover:text-[#C57D4C]">{number}</div>
                <h3 className="mt-10 font-outfit text-3xl font-black uppercase tracking-tight text-[#27140C]">{title}</h3>
                <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-[#5C3222]">{copy}</p>
                <span className="absolute bottom-8 right-0 font-caveat text-2xl text-[#A75732]">{index === 0 ? 'keep it easy' : index === 1 ? 'your way' : index === 2 ? 'that’s it' : 'off you go'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-editorial-reveal className="bg-[#FBF7F1] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5" data-editorial-part>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C57D4C]">No small print energy</p>
            <h2 className="mt-5 font-outfit text-[clamp(3.3rem,7vw,6.8rem)] font-black uppercase leading-[0.84] tracking-[-0.07em] text-[#27140C]">A few good questions.</h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-[#5C3222]">The stuff people actually want to know before changing the way they coffee.</p>
            <div className="mt-10 font-caveat text-3xl text-[#A75732]">We love a well-informed ritual.</div>
          </div>
          <div className="lg:col-span-7" data-editorial-part>
            {faqs.map(([question, answer], index) => {
              const isOpen = openFaq === index;
              return (
                <div key={question} className="border-t border-[#3D1F14]/20 last:border-b">
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} className="flex w-full items-center justify-between gap-5 py-6 text-left font-outfit text-2xl font-black uppercase tracking-tight text-[#27140C] sm:text-3xl" aria-expanded={isOpen}>
                    <span>{question}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#3D1F14]/20 transition ${isOpen ? 'rotate-45 bg-[#27140C] text-[#F1C27A]' : ''}`}><Plus className="h-5 w-5" /></span>
                  </button>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><p className="min-h-0 max-w-2xl overflow-hidden text-sm leading-relaxed text-[#5C3222] sm:text-base">{answer}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section data-editorial-reveal className="overflow-hidden bg-gradient-to-br from-[#E2AA68] via-[#C57D4C] to-[#A8582C] py-20 text-[#241209] sm:py-28 relative border-y-2 border-[#241209]/15">
        {/* Soft Decorative Ambient Circles */}
        <div className="absolute top-0 right-10 h-96 w-96 rounded-full bg-white/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-10 h-80 w-80 rounded-full bg-[#241209]/15 blur-3xl pointer-events-none" />

        <div className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:px-12" data-editorial-part>
          <div className="relative max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#241209] text-[#FAF6F0] text-xs font-black uppercase tracking-[0.22em] shadow-md">
              <Sparkles className="h-4 w-4 text-[#D89B52]" />
              <span>First batch, first dibs</span>
            </div>
            <h2 className="font-outfit text-[clamp(3.7rem,9vw,8.5rem)] font-black uppercase leading-[0.8] tracking-[-0.07em] text-[#241209]">
              Coffee for<br />
              the <span className="font-caveat text-[0.74em] font-bold normal-case tracking-normal text-white drop-shadow-sm">rest of</span> you.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openWaitlist("both")}
            className="relative group inline-flex items-center gap-4 rounded-full bg-[#241209] px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-[#FAF6F0] shadow-2xl transition hover:bg-[#3D1F14] hover:scale-105 sm:px-10 cursor-pointer border border-white/20"
          >
            <span>Join the VIP list</span>
            <ArrowUpRight className="h-5 w-5 text-[#D89B52] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </section>
    </div>
  );
}
