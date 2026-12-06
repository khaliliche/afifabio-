"use client";
import { useEffect, useRef } from "react";
import { Check, ChevronsLeftRight } from "lucide-react";
import { content } from "@/data/content";
import { useOrder } from "./order-context";

export default function Offers() {
  const scroller = useRef<HTMLDivElement>(null);
  const { open } = useOrder();

  useEffect(() => {
    const box = scroller.current;
    if (!box || box.scrollWidth <= box.clientWidth) return;
    const el = box.querySelector<HTMLElement>("[data-featured='true']");
    if (!el) return;
    const center = el.offsetLeft + el.offsetWidth / 2;
    const rtl = getComputedStyle(box).direction === "rtl";
    box.scrollLeft = rtl
      ? center - box.clientWidth / 2 - (box.scrollWidth - box.clientWidth)
      : center - box.clientWidth / 2;
  }, []);

  return (
    <section id="offers" className="bg-sage/50 py-16 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold">اختار العرض ديالك</h2>
        <p className="text-center mt-2 opacity-70">كل ما زدتي فالكمية، كل ما وفرتي أكثر</p>
        <p className="md:hidden mt-3 flex items-center justify-center gap-2 text-sm font-semibold opacity-60">
          <ChevronsLeftRight size={16} /> اسحب لتشوف العروض
        </p>

        <div
          ref={scroller}
          className="relative -mx-4 md:mx-0 mt-8 flex md:grid md:grid-cols-3 md:items-center gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-[8vw] md:px-0 pt-8 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {[...content.packs].reverse().map((pk) => (
            <div
              key={pk.id}
              data-featured={pk.featured ? "true" : "false"}
              className={`relative shrink-0 snap-center rounded-3xl bg-white p-5 text-center transition ${
                pk.featured
                  ? "w-[80vw] md:w-auto md:scale-105 border-4 border-gold shadow-[0_20px_50px_rgba(232,163,61,0.45)]"
                  : "w-[68vw] md:w-auto border border-sage shadow-md opacity-90 md:opacity-100"
              }`}
            >
              {pk.badge && (
                <span className="absolute -top-4 right-1/2 translate-x-1/2 z-10 rounded-full bg-gold px-5 py-1 text-sm font-extrabold whitespace-nowrap shadow">
                  {pk.badge}
                </span>
              )}
              <img src={pk.image} alt={pk.label} className="w-full aspect-square object-cover rounded-2xl" />
              <h3 className="text-xl font-extrabold mt-4">{pk.label}</h3>
              <div className="mt-2 flex items-end justify-center gap-3">
                <span className={`font-extrabold ${pk.featured ? "text-5xl" : "text-4xl"}`}>{pk.price} د.م</span>
                <span className="line-through opacity-50">{pk.old} د.م</span>
              </div>
              <p className="mt-2 text-sm font-bold text-gold">وفر {pk.old - pk.price} د.م</p>
              <ul className="mt-4 space-y-2 text-sm text-right">
                {pk.perks.map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <Check size={16} className="text-olive" /> {x}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => open(pk.id)}
                className={`mt-6 block w-full rounded-full py-3 font-extrabold ${
                  pk.featured ? "bg-gold text-olive text-lg shadow-lg" : "bg-olive text-cream"
                }`}
              >
                اختار هاد العرض
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
