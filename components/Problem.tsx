"use client";
import { motion } from "framer-motion";

export default function Problem() {
  return (
    <section className="bg-olive text-cream py-16 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 grid gap-y-6 md:gap-x-10 md:grid-cols-2">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold leading-snug md:col-start-2 md:row-start-1 md:self-end"
        >
          تعبتي من التقل والبرد فالمفاصل والظهر؟
        </motion.h2>

        <motion.img
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          src="/images/problem.png"
          alt=""
          className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl md:col-start-1 md:row-start-1 md:row-span-2 md:self-center"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-start-2 md:row-start-2 md:self-start"
        >
          <p className="opacity-80 text-lg">
            الحركة اليومية ما خاصهاش تكون معاناة. مع Afifa Bio، دير مساج بسيط كل ليلة ورجع للراحة والنشاط ديالك.
          </p>
          <ul className="mt-6 space-y-3 font-semibold">
            <li>✔ تركيبة طبيعية ودافئة</li>
            <li>✔ سريع الامتصاص وسهل الاستعمال</li>
            <li>✔ مناسب للاستعمال اليومي</li>
          </ul>
          <a
            href="#offers"
            className="mt-8 inline-block rounded-full bg-gold text-olive px-10 py-4 text-lg font-extrabold shadow-lg hover:scale-105 transition"
          >
            شوف العروض
          </a>
        </motion.div>
      </div>
    </section>
  );
}
