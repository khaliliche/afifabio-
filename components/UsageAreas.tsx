"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Leaf } from "lucide-react";

const areas = [
  { img: "/images/areas/hands.webp", name: "اليدين" },
  { img: "/images/areas/knee.webp", name: "الركبة" },
  { img: "/images/areas/back.webp", name: "الظهر" },
  { img: "/images/areas/shoulder.webp", name: "الكتف" },
  { img: "/images/areas/neck.webp", name: "الرقبة" },
  { img: "/images/areas/hip.webp", name: "الورك" },
  { img: "/images/areas/elbow.webp", name: "المرفق" },
  { img: "/images/areas/heel.webp", name: "الكعب والقدمين" },
];

export default function UsageAreas() {
  const reduced = useReducedMotion();

  return (
    <section
      id="areas"
      className="relative isolate overflow-hidden bg-white py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span
            dir="ltr"
            className="text-xs font-bold tracking-[0.35em] text-olive/60"
          >
            WHERE TO USE
          </span>

          <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
            مناطق الاستعمال
          </h2>

          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-gold/70" />
            <Leaf size={22} className="text-olive" />
            <span className="h-px w-16 bg-gold/70" />
          </div>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed opacity-75">
            دلك بلطف على المنطقة لي محتاجة الراحة
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-6 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-8 md:gap-y-14">
          {areas.map((a, i) => (
            <div key={a.img} className={`col-span-2 md:col-span-1 ${i === 6 ? "col-start-2 md:col-start-auto" : ""} ${i % 2 === 1 ? "md:translate-y-8" : ""}`}>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
                className="group flex flex-col items-center"
              >
                <div className="relative w-full max-w-[104px] md:max-w-[220px]">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-full opacity-70 transition duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(232,163,61,0.35), transparent 70%)",
                    }}
                  />
                  <motion.div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full border border-dashed border-gold/60"
                    animate={reduced ? undefined : { rotate: 360 }}
                    transition={{
                      duration: 40 + i * 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <img
                    src={a.img}
                    alt={a.name}
                    width={360}
                    height={360}
                    loading="lazy"
                    draggable={false}
                    className="relative aspect-square w-full rounded-full object-cover shadow-xl transition duration-500 group-hover:scale-105"
                  />
                </div>

                <span className="mt-3 rounded-full border border-sage bg-cream px-3 py-1.5 text-center text-xs font-extrabold shadow-sm md:mt-4 md:px-5 md:py-2 md:text-base">
                  {a.name}
                </span>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center md:mt-20">
          <a
            href="#offers"
            className="inline-block rounded-full bg-gold px-10 py-4 text-lg font-extrabold text-olive shadow-lg transition hover:scale-105"
          >
            شوف العروض
          </a>
        </div>
      </div>
    </section>
  );
}