"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export default function OilExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const dropY = useTransform(
    scrollYProgress, [0.15, 0.8], [-30, 80]
  );

  const dropScale = useTransform(
    scrollYProgress, [0.15, 0.45, 0.8], [0.7, 1.1, 0.9]
  );

  const bottleRotate = useTransform(
    scrollYProgress, [0, 0.5, 1], [-8, 0, 8]
  );

  return (
    <div
      ref={ref}
      className="relative mx-auto mb-8 max-w-6xl overflow-hidden rounded-[2rem] px-5 py-10"
      style={{
        background:
          "radial-gradient(ellipse at center, #FFF6DF, #E4E8C8 80%)",
      }}
    >
      <div className="relative grid items-center gap-4 md:grid-cols-2">

        <div className="text-center md:text-right">

          <p
            dir="ltr"
            className="text-xs tracking-[0.3em] text-olive/60"
          >
            A DROP OF NATURE
          </p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            قطرة من الطبيعة
          </h2>

          <p className="mt-4 leading-relaxed text-olive/75">
            قوام زيتي، وتدليك لطيف ضمن روتين العناية اليومي.
          </p>

        </div>

        <div className="relative flex h-[280px] items-center justify-center md:h-[360px]">

          <motion.img
            src="/images/bottle.png"
            alt="Afifa Bio"
            loading="lazy"
            className="h-full w-[65%] object-contain drop-shadow-xl"
            style={{
              rotate: reduced ? 0 : bottleRotate,
            }}
          />

          <motion.div
            aria-hidden="true"
            className="absolute left-[12%] top-[22%]"
            style={{
              y: reduced ? 0 : dropY,
              scale: reduced ? 1 : dropScale,
            }}
          >
            <svg
              width="64"
              height="88"
              viewBox="0 0 64 88"
            >
              <defs>
                <linearGradient
                  id="afifa-oil-gold"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FFF0AD" />
                  <stop offset="45%" stopColor="#E8A33D" />
                  <stop offset="100%" stopColor="#A76A12" />
                </linearGradient>
              </defs>

              <path
                d="M32 3 C28 20 5 41 5 59 A27 27 0 0 0 59 59 C59 41 36 20 32 3Z"
                fill="url(#afifa-oil-gold)"
              />

              <path
                d="M21 38 Q10 56 19 65"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinecap="round"
                opacity=".65"
              />
            </svg>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
