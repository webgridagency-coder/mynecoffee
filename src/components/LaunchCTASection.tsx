"use client";

import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useWaitlist } from "@/components/WaitlistContext";

export default function LaunchCTASection() {
  const openWaitlist = useWaitlist();

  return (
    <section className="relative overflow-hidden bg-[#27140C] py-20 text-[#FAF6F0] sm:py-28">
      <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#C57D4C]/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#D89B52]/10 blur-3xl" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-4 sm:px-8 lg:flex-row lg:items-end lg:px-12">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D89B52]/40 bg-white/5 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#D89B52]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>First batch access</span>
          </div>
          <h2 className="font-outfit text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Make your morning
            <span className="block text-[#D89B52]">a little more MYNE.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Join the early list for launch updates, first-batch priority, and 20% off your first reservation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openWaitlist("both")}
          className="group inline-flex items-center gap-3 rounded-full bg-[#D89B52] px-7 py-4 text-xs font-black uppercase tracking-widest text-[#27140C] shadow-2xl shadow-black/20 transition hover:bg-[#F1C27A] sm:px-9 sm:py-5"
        >
          Join the VIP list
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </button>
      </div>
    </section>
  );
}
