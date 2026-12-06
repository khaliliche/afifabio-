import { Star } from "lucide-react";
import { content } from "@/data/content";

export default function Testimonials() {
  return (
    <section className="bg-sage/50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold">زبناء وثقوا فينا</h2>
        <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 md:grid md:grid-cols-4 md:overflow-visible">
          {content.testimonials.map((t) => (
            <div key={t.name} className="snap-center shrink-0 w-72 md:w-auto rounded-3xl bg-white p-6 shadow-md">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-olive text-cream font-extrabold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-extrabold">{t.name}</p>
                  <p className="text-xs opacity-60">{t.city}</p>
                </div>
              </div>
              <div className="mt-3 flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed opacity-80">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
