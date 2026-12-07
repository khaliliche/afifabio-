"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function PremiumTransition() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-cream px-5 py-12 text-center">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, #E4E8C8 0%, transparent 75%)",
        }}
      />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0 : 0.7 }}
        className="relative mx-auto max-w-xl"
      >

        <div
          dir="ltr"
          className="text-xs font-semibold tracking-[0.35em] text-olive/60"
        >
          YOUR DAILY RITUAL
        </div>

        <h2 className="mt-4 text-3xl font-extrabold leading-relaxed md:text-5xl">
          اختار العرض اللي مناسب ليك
        </h2>

        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

        <p className="mt-4 text-olive/75">
          عناية طبيعية، وروتين يومي بسيط.
        </p>

        <div className="relative mx-auto mt-8 h-16 w-16">
          {!reduced && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gold/50"
              animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.a
            href="#offers"
            aria-label="شوف العروض"
            className="relative grid h-16 w-16 place-items-center rounded-full bg-olive text-gold shadow-[0_12px_30px_rgba(58,64,16,0.45)] ring-4 ring-gold/70 transition hover:scale-110"
            animate={reduced ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={30} strokeWidth={3} className="rotate-180" />
          </motion.a>
        </div>

      </motion.div>
    </section>
  );
}
