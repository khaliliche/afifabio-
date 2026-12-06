"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";


export default function CinematicBottle({
  name,
  transparent = false,
}: {
  name: string;
  transparent?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    mass: 0.5,
  });

  const rotate = useTransform(progress, [0, 1], [-4, 8]);
  const rotateY = useTransform(progress, [0, 1], [0, 15]);
  const y = useTransform(progress, [0, 1], [0, 65]);
  const scale = useTransform(progress, [0, 1], [1, 0.88]);



  return (
    <div
      ref={ref}
      className="relative isolate mx-auto flex w-full max-w-lg items-center justify-center overflow-hidden rounded-[2.5rem]"
      style={{
        aspectRatio: "1 / 1",
        perspective: "1200px",
        background:
          "radial-gradient(ellipse at 50% 40%, #FFF8E7 0%, #E4E8C8 55%, #B9C29A 100%)",
      }}
    >
      {/* Golden halo */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-[70%] w-[70%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(232,163,61,0.48), transparent 70%)",
        }}
        animate={
          reduced
            ? undefined
            : { scale: [0.95, 1.08, 0.95] }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Product shadow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] h-[4%] w-[35%] rounded-full bg-olive/35 blur-lg"
        animate={
          reduced
            ? undefined
            : {
                scaleX: [1, 0.82, 1],
                opacity: [0.7, 0.4, 0.7],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Scroll-driven product */}
      <motion.div
        className="relative z-10 flex w-[94%] justify-center"
        style={{
          rotate: reduced ? 0 : rotate,
          rotateY: reduced ? 0 : rotateY,
          y: reduced ? 0 : y,
          scale: reduced ? 1 : scale,
          transformStyle: "preserve-3d",
        }}
      >
        <motion.img
          src={
            transparent
              ? "/images/bottle.png"
              : "/images/pack-1.png"
          }
          alt={name}
          draggable={false}
          loading="eager"
          fetchPriority="high"
          className={
            transparent
              ? "h-auto max-h-[420px] w-auto max-w-full object-contain drop-shadow-2xl md:max-h-[520px]"
              : "aspect-square w-full rounded-[1.75rem] object-cover shadow-2xl"
          }
          animate={
            reduced ? undefined : { y: [0, -14, 0] }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Decorative product caption */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 text-[10px] font-semibold tracking-[0.35em] text-olive/60"
        dir="ltr"
      >
        AFIFA BIO
      </div>
    </div>
  );
}


