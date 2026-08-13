"use client";

import React, { useState } from "react";
import { ChevronDown, MessageCircleQuestion, Sparkles } from "lucide-react";

const faqs = [
  {
    question: "What is in MYNE Superfoods coffee?",
    answer:
      "Each serving combines 100% Arabica coffee with Cordyceps, Turkey Tail, and Lion's Mane extracts, plus the natural flavouring for your chosen blend.",
  },
  {
    question: "How do I prepare a cup?",
    answer:
      "Add around 3.3g to 150–200ml of hot or cold water, milk, or a plant-based alternative. Stir for about five seconds and sweeten only if you want to.",
  },
  {
    question: "Does MYNE contain sugar or dairy?",
    answer:
      "MYNE is formulated with zero added sugar and is dairy-free. Add your preferred milk or natural sweetener when preparing it.",
  },
  {
    question: "How much caffeine is in a serving?",
    answer:
      "Each serving contains approximately 50mg of caffeine, around half the caffeine of a typical cup of coffee.",
  },
  {
    question: "When will the blends be available?",
    answer:
      "MYNE is opening a limited first-batch reservation list. Join the VIP waitlist and we’ll share the launch window and your early access code.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-t border-[#3D1F14]/10 bg-[#F4EEE5] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#3D1F14] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FAF6F0]">
            <MessageCircleQuestion className="h-3.5 w-3.5 text-[#D89B52]" />
            <span>Good to know</span>
          </div>
          <h2 className="max-w-md font-outfit text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#27140C] sm:text-6xl">
            The questions behind the
            <span className="text-[#C57D4C]"> ritual.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm font-medium leading-relaxed text-[#5C3222] sm:text-base">
            A better cup should be easy to understand. Here’s the short version of what makes MYNE different.
          </p>
          <div className="mt-8 hidden items-center gap-2 font-caveat text-2xl text-[#8E4D28] sm:flex">
            <Sparkles className="h-4 w-4" />
            <span>Keep it simple. Keep it daily.</span>
          </div>
        </div>

        <div className="divide-y divide-[#3D1F14]/15 rounded-3xl border border-[#3D1F14]/15 bg-white shadow-xl">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="px-5 sm:px-7">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-sm font-bold text-[#27140C] sm:text-base"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-[#C57D4C] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="min-h-0 overflow-hidden pr-8 text-sm leading-relaxed text-[#5C3222]">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
