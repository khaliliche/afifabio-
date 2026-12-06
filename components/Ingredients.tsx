"use client";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const items = [
  { img: "/images/ing-mint.png", name: "النعناع", text: "يحتوي على المنثول، كيعطي إحساس منعش ومهدئ مع كل استعمال." },
  { img: "/images/ing-eucalyptus.png", name: "الأوكالبتوس", text: "نبتة معروفة برائحتها المنعشة وإحساس الراحة والخفة." },
  { img: "/images/ing-cucumber.png", name: "الخيار", text: "عناصر مرطبة ومهدئة، كتلطف البشرة وكتعطي إحساس بالانتعاش." },
  { img: "/images/ing-fenugreek.png", name: "الفليو", text: "نبتة مغربية تقليدية من فصيلة النعناع، كتعطي إحساس بالانتعاش والدفء." },
];

export default function Ingredients() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sage text-olive">
            <Leaf size={28} />
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">مكونات طبيعية</h2>
          <p className="mt-2 mx-auto max-w-xl opacity-70">
            مكونات طبيعية مختارة بعناية باش تمنحك إحساس بالراحة والخفة مع كل استعمال.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl bg-cream border border-sage p-4 md:p-6 text-center shadow-sm"
            >
              <img
                src={it.img}
                alt={it.name}
                className="mx-auto h-24 w-24 md:h-32 md:w-32 rounded-full object-cover border-4 border-gold shadow-lg"
              />
              <h3 className="mt-4 text-xl font-extrabold">{it.name}</h3>
              <div className="mx-auto mt-2 h-0.5 w-10 rounded bg-gold" />
              <p className="mt-3 text-sm leading-relaxed opacity-75">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

