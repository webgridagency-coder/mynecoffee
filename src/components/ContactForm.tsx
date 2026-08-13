"use client";

import React, { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F4EEE5] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-12">
        <div className="rounded-3xl bg-[#27140C] p-7 text-[#FAF6F0] shadow-xl sm:p-10">
          <h2 className="font-outfit text-3xl font-black uppercase leading-tight sm:text-4xl">Let’s talk coffee, rituals, and better mornings.</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Questions about the blends, first-batch access, or becoming a stockist? Send a note and the MYNE team will point you in the right direction.
          </p>
          <div className="mt-10 space-y-5 text-sm">
            <a className="flex items-center gap-3 text-[#D89B52] hover:text-[#F1C27A]" href="mailto:support@mynesuperfoods.com">
              <Mail className="h-5 w-5" />
              support@mynesuperfoods.com
            </a>
            <div className="flex items-start gap-3 text-white/70">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D89B52]" />
              <span>Hyderabad, Telangana, India</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#3D1F14]/15 bg-white p-6 shadow-xl sm:p-10">
          {submitted ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-[#456254]" />
              <h2 className="mt-5 font-outfit text-3xl font-black uppercase text-[#27140C]">Message received.</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5C3222]">Thanks for reaching out. We’ll be in touch at the email you shared.</p>
              <button type="button" onClick={() => setSubmitted(false)} className="mt-7 text-xs font-black uppercase tracking-widest text-[#C57D4C] underline underline-offset-4">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-black uppercase tracking-widest text-[#3D1F14]">Name</label>
                <input id="contact-name" name="name" required placeholder="Your name" className="w-full rounded-xl border border-[#3D1F14]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#27140C] outline-none transition focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20" />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-black uppercase tracking-widest text-[#3D1F14]">Email</label>
                <input id="contact-email" type="email" name="email" required placeholder="you@example.com" className="w-full rounded-xl border border-[#3D1F14]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#27140C] outline-none transition focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20" />
              </div>
              <div>
                <label htmlFor="contact-topic" className="mb-2 block text-xs font-black uppercase tracking-widest text-[#3D1F14]">What can we help with?</label>
                <select id="contact-topic" name="topic" defaultValue="launch" className="w-full rounded-xl border border-[#3D1F14]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#27140C] outline-none transition focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20">
                  <option value="launch">Launch & VIP waitlist</option>
                  <option value="product">Product information</option>
                  <option value="partnership">Partnership or stockist enquiry</option>
                  <option value="support">General support</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-xs font-black uppercase tracking-widest text-[#3D1F14]">Message</label>
                <textarea id="contact-message" name="message" required rows={5} placeholder="Tell us what’s on your mind..." className="w-full resize-none rounded-xl border border-[#3D1F14]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#27140C] outline-none transition focus:border-[#C57D4C] focus:ring-2 focus:ring-[#C57D4C]/20" />
              </div>
              <button type="submit" className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#27140C] px-6 py-4 text-xs font-black uppercase tracking-widest text-[#FAF6F0] transition hover:bg-[#3D1F14]">
                Send message
                <ArrowRight className="h-4 w-4 text-[#D89B52] transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
