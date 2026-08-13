import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";

const stories = [
  {
    category: "The MYNE method",
    title: "How to build a five-second coffee ritual that actually sticks",
    excerpt: "A simple framework for turning your first cup into a calmer, more consistent start to the day.",
    image: "/images/coffeebean2.png",
  },
  {
    category: "Mushroom 101",
    title: "What Turkey Tail, Lion’s Mane, and Cordyceps each bring to the cup",
    excerpt: "A clear introduction to the three functional extracts behind the MYNE blend.",
    image: "/images/Turkey Tail.png",
  },
  {
    category: "Better coffee",
    title: "Arabica, caffeine, and the art of a smoother daily brew",
    excerpt: "Why the best functional coffee still needs to taste like coffee first.",
    image: "/images/rich mocha front.png",
  },
];

export default function BlogHub() {
  return (
    <section className="bg-[#F4EEE5] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#C57D4C]"><BookOpen className="h-4 w-4" /> The MYNE journal</div>
            <h2 className="max-w-2xl font-outfit text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#27140C] sm:text-6xl">Good ingredients deserve a good story.</h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#5C3222]">Notes on functional coffee, small rituals, and making wellness feel a little more human.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <article key={story.title} className="group overflow-hidden rounded-3xl border border-[#3D1F14]/15 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
              <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#FAF6F0] p-7">
                <Image src={story.image} alt="" width={260} height={220} className="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[#C57D4C]"><span>{story.category}</span><Clock3 className="h-3.5 w-3.5" /></div>
                <h3 className="mt-4 font-outfit text-2xl font-black uppercase leading-tight text-[#27140C]">{story.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C3222]">{story.excerpt}</p>
                <Link href="#journal" className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#27140C]">Read the note <ArrowUpRight className="h-4 w-4 text-[#C57D4C]" /></Link>
              </div>
            </article>
          ))}
        </div>
        <p id="journal" className="mt-8 text-center text-xs text-[#5C3222]/70">More MYNE journal stories are coming with the first launch batch.</p>
      </div>
    </section>
  );
}
