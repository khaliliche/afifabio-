"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Moon, Sparkles } from "lucide-react";
import { usage } from "@/data/usage";

export default function NightRitual() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
  });

  const bottleY = useTransform(
    progress, [0, 0.5, 1], [45, 0, -35]
  );

  const bottleRotate = useTransform(
    progress, [0, 0.5, 1], [-12, 0, 8]
  );

  const moonY = useTransform(
    progress, [0, 1], [30, -40]
  );

  const glow = useTransform(
    progress, [0, 0.5, 1], [0.3, 1, 0.4]
  );

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden text-cream"
      style={{ background: "#18200F" }}
    >
      <div
        aria-hidden="true"
        className="h-10 md:h-20"
        style={{
          background:
            "linear-gradient(to bottom, #3A4010, #18200F)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-3 md:pb-28">

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: reduced ? 0.8 : glow,
            background:
              "radial-gradient(ellipse at 50% 60%, rgba(205,166,76,0.20), transparent 65%)",
          }}
        />

        {Array.from({ length: 16 }, (_, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full bg-[#E8C47B]"
            style={{
              width: i % 3 === 0 ? 3 : 2,
              height: i % 3 === 0 ? 3 : 2,
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 23 + 9) % 85}%`,
            }}
            animate={
              reduced
                ? { opacity: 0.2 }
                : {
                    opacity: [0.12, 0.7, 0.12],
                    y: [0, -8, 0],
                  }
            }
            transition={{
              duration: 4 + (i % 4),
              delay: i * 0.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        <div className="relative grid items-center gap-8 md:grid-cols-2">

          <div className="text-center md:text-right">

            <motion.div
              className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full border border-[#E8C47B]/30 text-[#E8C47B] md:mx-0"
              style={{ y: reduced ? 0 : moonY }}
            >
              <Moon size={32} strokeWidth={1.3} />
            </motion.div>

            <p
              dir="ltr"
              className="mb-4 text-xs font-semibold tracking-[0.35em] text-[#E8C47B]/80"
            >
              THE NIGHT RITUAL
            </p>

            <h2 className="text-3xl font-extrabold leading-relaxed md:text-5xl">
              خلي العناية براحتك جزء من روتينك قبل النعاس
            </h2>

            <div className="mx-auto mt-5 h-0.5 w-16 bg-[#E8C47B] md:mx-0" />

            <p className="mt-6 text-lg text-cream/75">
              لحظات هادئة من العناية والراحة بعد نهار طويل.
            </p>

            <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-[#E8C47B]/25 bg-white/5 px-5 py-4 text-[#E8C47B]">
              <Sparkles size={20} />
              <div>
                <p className="font-bold">{usage.stepTitle}</p>
                <p className="mt-1 text-sm">{usage.stepText}</p>
              </div>
            </div>

          </div>

          <div className="relative flex h-[260px] items-center justify-center md:h-[500px]">

            <div
              aria-hidden="true"
              className="absolute h-[75%] w-[80%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(232,196,123,0.24), transparent 70%)",
              }}
            />

            <div
              aria-hidden="true"
              className="absolute bottom-8 h-5 w-[35%] rounded-full bg-black/60 blur-xl"
            />

            <motion.img
              src="/images/bottle.png"
              alt="Afifa Bio"
              loading="lazy"
              draggable={false}
              className="relative z-10 h-full w-full scale-150 object-contain drop-shadow-2xl"
              style={{
                y: reduced ? 0 : bottleY,
                rotate: reduced ? 0 : bottleRotate,
              }}
            />

          </div>

        </div>

      </div>

      <div
        aria-hidden="true"
        className="h-10 md:h-20"
        style={{
          background:
            "linear-gradient(to bottom, #18200F, #F7F3EA)",
        }}
      />
    </section>
  );
}


