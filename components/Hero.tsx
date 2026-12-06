"use client";
import { motion } from "framer-motion";
import { Star, Leaf, Truck, Banknote } from "lucide-react";
import { content } from "@/data/content";

const icons = [Leaf, Banknote, Truck];

export default function Hero() {
  const p = content.product;
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 md:py-16 grid gap-y-5 md:gap-x-10 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="md:col-start-1 md:row-start-1 md:self-end"
      >
        <div className="flex items-center gap-1 text-gold">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} fill="currentColor" />
          ))}
          <span className="text-olive text-sm font-semibold mr-2">5.0</span>
        </div>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight">{p.headline}</h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="md:col-start-2 md:row-start-1 md:row-span-2 md:self-center"
      >
        <img
          src={p.image}
          alt={p.name}
          className="w-full max-w-md mx-auto aspect-square object-cover rounded-[2rem] shadow-2xl"
        />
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

        <a
          href="#offers"
          className="mt-8 inline-block rounded-full bg-gold text-olive px-10 py-4 text-lg font-extrabold shadow-lg hover:scale-105 transition"
        >
          اطلب دابا
        </a>
      </motion.div>
    </section>
  );
}
