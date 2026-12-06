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

        <motion.a
          href="#offers"
          className="mx-auto mt-6 grid h-12 w-12 place-items-center rounded-full bg-gold text-olive shadow-lg"
          aria-label="شوف العروض"
          animate={reduced ? undefined : { y: [0, 7, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={22} className="rotate-180" />
        </motion.a>

      </motion.div>
    </section>
  );
}
