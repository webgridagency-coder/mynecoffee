import Link from "next/link";

interface LegalPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Array<{ title: string; body: string }>;
}

export default function LegalPage({ eyebrow, title, intro, sections }: LegalPageProps) {
  return (
    <main className="bg-[#F4EEE5] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-8 lg:px-12">
        <div className="mb-12 border-b border-[#3D1F14]/15 pb-10">
          <p className="text-xs font-black uppercase tracking-widest text-[#C57D4C]">{eyebrow}</p>
          <h1 className="mt-4 font-outfit text-5xl font-black uppercase leading-[0.95] text-[#27140C] sm:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5C3222] sm:text-base">{intro}</p>
        </div>
        <div className="space-y-9 rounded-3xl border border-[#3D1F14]/15 bg-white p-6 shadow-xl sm:p-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-outfit text-xl font-black uppercase text-[#27140C]">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#5C3222]">{section.body}</p>
            </section>
          ))}
        </div>
        <Link href="/" className="mt-8 inline-flex text-xs font-black uppercase tracking-widest text-[#C57D4C] underline underline-offset-4">Back to MYNE</Link>
      </div>
    </main>
  );
}
