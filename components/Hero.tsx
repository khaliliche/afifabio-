"use client";
import { motion } from "framer-motion";
import CinematicBottle from "./CinematicBottle";
import { Leaf, Truck, Banknote, ArrowLeft } from "lucide-react";
import { content } from "@/data/content";

const icons = [Leaf, Banknote, Truck];

export default function Hero() {
  const p = content.product;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-3 pb-8 md:pt-8 md:pb-16 grid gap-y-5 md:gap-x-10 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="md:col-start-1 md:row-start-1 md:self-end"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">{p.headline}</h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="md:col-start-2 md:row-start-1 md:row-span-2 md:self-center"
      >
        <CinematicBottle name={p.name} transparent={true} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="md:col-start-1 md:row-start-2 md:self-start"
      >
        <p className="text-lg opacity-80">{p.sub}</p>

        <div className="mt-5 flex items-end gap-3">
          <span className="text-4xl font-extrabold">{p.price} د.م</span>
          <span className="text-xl line-through opacity-50">{p.oldPrice} د.م</span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {content.badges.map((b, i) => {
            const Icon = icons[i];
            return (
              <span key={b} className="flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-sm font-semibold">
                <Icon size={16} /> {b}
              </span>
            );
          })}
        </div>

        <div className="relative mx-auto mt-8 w-fit md:mx-0">
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gold/60 motion-reduce:hidden"
            animate={{ scale: [1, 1.25], opacity: [0.55, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          />
          <a
            href="#offers"
            className="relative flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-b from-[#F5BE5C] to-gold px-12 py-5 text-xl font-extrabold text-olive shadow-[0_14px_34px_rgba(232,163,61,0.6)] ring-2 ring-white/60 transition hover:scale-105 active:scale-95"
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/50 blur-sm motion-reduce:hidden"
              animate={{ x: ["0%", "450%"] }}
              transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
            />
            <span className="relative">اطلب دابا</span>
            <ArrowLeft size={22} strokeWidth={3} className="relative" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}


