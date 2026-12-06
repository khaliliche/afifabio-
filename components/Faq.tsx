"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { content } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-center text-3xl md:text-4xl font-extrabold">أسئلة كثيرة التكرار</h2>
      <div className="mt-8 space-y-3">
        {content.faq.map((f, i) => (
          <div key={f.q} className="rounded-2xl bg-white border border-sage overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between px-5 py-4 text-right font-extrabold"
            >
              {f.q}
              <ChevronDown size={20} className={`transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-5 pb-4 text-sm opacity-80">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
