"use client";
import { motion } from "framer-motion";
import Icon from "./Icon";

const left = [
  { icon: "Leaf", title: "تركيبة طبيعية", text: "مكونات نباتية مختارة بعناية" },
  { icon: "Droplets", title: "سريع الامتصاص", text: "خفيف على الجلد وما كيخلي أثر" },
];
const right = [
  { icon: "Sun", title: "إحساس بالدفء", text: "دفء مريح كيعاونك فالبرد" },
  { icon: "Hand", title: "سهل الاستعمال", text: "فلاكون بومبة عملي، مساج بسيط كل ليلة" },
];

function Item({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-4 rounded-3xl bg-white border border-sage p-4 md:p-5 shadow-sm"
    >
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sage text-olive">
        <Icon name={icon} />
      </div>
      <div>
        <h3 className="font-extrabold text-lg">{title}</h3>
        <p className="text-sm opacity-70 mt-0.5">{text}</p>
      </div>
    </motion.div>
  );
}

export default function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 overflow-hidden">
      <h2 className="text-center text-3xl md:text-4xl font-extrabold">علاش تختار Afifa Bio؟</h2>
      <p className="text-center mt-2 opacity-70">عناية طبيعية بلمسة دافئة</p>

      <div className="mt-12 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8">
        <div className="space-y-4 md:order-1">
          {left.map((b) => (
            <Item key={b.title} {...b} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative order-first md:order-2 mx-auto w-full max-w-sm md:w-80 mb-4 md:mb-0"
        >
          <div className="absolute -inset-3 rounded-[2.5rem] bg-sage rotate-3" />
          <div className="absolute -inset-3 rounded-[2.5rem] border-2 border-gold/60 -rotate-2" />
          <img
            src="/images/pack-1.png"
            alt="Afifa Bio"
            className="relative w-full aspect-square object-cover rounded-[2rem] shadow-2xl"
          />
        </motion.div>

        <div className="space-y-4 md:order-3">
          {right.map((b) => (
            <Item key={b.title} {...b} />
          ))}
        </div>
      </div>
    </section>
  );
}
