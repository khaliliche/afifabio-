"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

type Bounds = {
  start: number;
  end: number;
};

export default function ScrollBottle() {
  const reduced = useReducedMotion();

  const [bounds, setBounds] = useState<Bounds>({
    start: 0,
    end: 1,
  });

  const [ready, setReady] = useState(false);

  const { scrollY } = useScroll();

  useEffect(() => {
    const measure = () => {
      const hero = document.getElementById("cinematic-hero");
      const ingredients = document.getElementById("cinematic-ingredients");

      if (!hero || !ingredients) return;

      const start =
        hero.getBoundingClientRect().bottom +
        window.scrollY -
        window.innerHeight * 0.35;

      const end =
        ingredients.getBoundingClientRect().top +
        window.scrollY -
        window.innerHeight * 0.3;

      setBounds({
        start,
        end: Math.max(start + 300, end),
      });

      setReady(true);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);

    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const progress = useTransform(
    scrollY,
    [bounds.start, bounds.end],
    [0, 1]
  );

  const smooth = useSpring(progress, {
    stiffness: 100,
    damping: 30,
    mass: 0.5,
  });

  const x = useTransform(
    smooth,
    [0, 0.35, 0.7, 1],
    ["-8vw", "-1vw", "-10vw", "-4vw"]
  );

  const y = useTransform(
    smooth,
    [0, 0.5, 1],
    [10, -25, 30]
  );

  const rotate = useTransform(
    smooth,
    [0, 0.4, 0.75, 1],
    [-8, 10, -6, 0]
  );

  const scale = useTransform(
    smooth,
    [0, 0.5, 1],
    [0.8, 1, 0.85]
  );

  const opacity = useTransform(
    smooth,
    [0, 0.08, 0.85, 1],
    [0, 0.85, 0.85, 0]
  );

  if (reduced || !ready) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-[30vh] z-[5] hidden xl:block"
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
      }}
    >
      <div className="relative flex h-[280px] w-[220px] items-center justify-center">

        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(232,163,61,0.15), transparent 70%)",
          }}
        />

        <img
          src="/images/bottle.png"
          alt=""
          draggable={false}
          className="relative h-full w-full object-contain drop-shadow-2xl"
        />

      </div>
    </motion.div>
  );
}
