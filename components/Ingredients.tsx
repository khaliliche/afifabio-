"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

const items = [
  {
    img: "/images/ing-mint.png",
    name: "النعناع",
    text: "إحساس منعش ومهدئ مع كل استعمال.",
  },
  {
    img: "/images/ing-eucalyptus.png",
    name: "الأوكاليبتوس",
    text: "رائحة منعشة وإحساس بالراحة والخفة.",
  },
  {
    img: "/images/ing-cucumber.png",
    name: "الخيار",
    text: "عناية لطيفة وإحساس بالانتعاش.",
  },
  {
    img: "/images/ing-fenugreek.png",
    name: "الفليو",
    text: "نبتة تقليدية من فصيلة النعناع.",
  },
];

export default function Ingredients() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 25,
  });

  const bottleY = useTransform(
    progress, [0, 0.5, 1], [35, 0, -35]
  );

  const bottleRotate = useTransform(
    progress, [0, 0.5, 1], [-9, 0, 9]
  );

  const bottleScale = useTransform(
    progress, [0, 0.5, 1], [0.9, 1.08, 0.9]
  );

  const rightY = useTransform(
    progress, [0, 1], [25, -25]
  );

  const leftY = useTransform(
    progress, [0, 1], [-25, 25]
  );

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden py-16 md:py-24"
      style={{
        background:
          "radial-gradient(ellipse at center, #FDF3D7 0%, #F7F3EA 45%, #E4E8C8 100%)",
      }}
    >
      <div className="relative mx-auto max-w-6xl px-4">

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span
            dir="ltr"
            className="text-xs font-bold tracking-[0.35em] text-olive/60"
          >
            THE POWER OF NATURE
          </span>

          <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
            سر عفيفة كيبدا من الطبيعة
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold" />

          <p className="mx-auto mt-4 max-w-xl leading-relaxed opacity-75">
            مكونات طبيعية مختارة بعناية باش تمنحك إحساس
            بالراحة والخفة مع كل استعمال.
          </p>
        </motion.div>

        <div className="relative mt-10 grid grid-cols-2 items-center gap-4 md:grid-cols-3 md:gap-8">

          {/* Center bottle */}
          <div className="relative col-span-2 flex h-[250px] items-center justify-center md:col-span-1 md:col-start-2 md:row-span-2 md:row-start-1 md:h-[520px]">

            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(232,163,61,0.38), transparent 68%)",
              }}
            />

            <div
              aria-hidden="true"
              className="absolute bottom-[12%] h-5 w-[42%] rounded-full bg-olive/30 blur-xl"
            />

            <motion.div
              className="relative z-10 flex h-full w-full items-center justify-center"
              style={{
                y: reduced ? 0 : bottleY,
                rotate: reduced ? 0 : bottleRotate,
                scale: reduced ? 1 : bottleScale,
              }}
            >
              <img
                src="/images/bottle.png"
                alt="Afifa Bio"
                loading="lazy"
                draggable={false}
                className="h-full w-full scale-150 object-contain drop-shadow-2xl"
              />
            </motion.div>

          </div>

          {items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={
                reduced
                  ? false
                  : { opacity: 0, scale: 0.88 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduced ? 0 : 0.6,
                delay: reduced ? 0 : i * 0.08,
              }}
              style={{
                y: reduced
                  ? 0
                  : i % 2 === 0
                    ? rightY
                    : leftY,
              }}
              className={`relative rounded-3xl border border-white/80 bg-white/55 p-4 text-center shadow-sm md:p-6 ${
                [
                  "md:col-start-1 md:row-start-1",
                  "md:col-start-3 md:row-start-1",
                  "md:col-start-1 md:row-start-2",
                  "md:col-start-3 md:row-start-2",
                ][i]
              }`}
            >
              <img
                src={item.img}
                alt={item.name}
                loading="lazy"
                className="mx-auto h-24 w-24 rounded-full border-2 border-gold/70 object-cover shadow-md md:h-32 md:w-32"
              />

              <h3 className="mt-4 text-lg font-extrabold md:text-2xl">
                {item.name}
              </h3>

              <div className="mx-auto mt-2 h-0.5 w-8 rounded-full bg-gold" />

              <p className="mt-3 text-sm leading-relaxed text-olive/80">
                {item.text}
              </p>
            </motion.div>
          ))}

        </div>

        <div className="mt-12 text-center">
          <span
            dir="ltr"
            className="text-xs font-semibold tracking-[0.4em] text-olive/50"
          >
            AFIFA BIO
          </span>
        </div>

      </div>
    </section>
  );
}

