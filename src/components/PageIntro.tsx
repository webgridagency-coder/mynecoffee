import React from "react";
import { Sparkles } from "lucide-react";

interface PageIntroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}

export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden bg-[#27140C] pb-20 pt-16 text-[#FAF6F0] sm:pb-24 sm:pt-24">
      <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#C57D4C]/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-[#D89B52]/10 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-8 lg:px-12">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D89B52]/40 bg-white/5 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#D89B52]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="font-outfit text-5xl font-black uppercase leading-[0.92] tracking-tight sm:text-7xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
      </div>
    </section>
  );
}
