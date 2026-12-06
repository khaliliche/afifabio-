import Icon from "./Icon";
import { content } from "@/data/content";

export default function Guarantees() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {content.guarantees.map((g) => (
          <div key={g.title} className="rounded-3xl bg-sage/60 p-5 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-olive text-cream">
              <Icon name={g.icon} size={22} />
            </div>
            <h3 className="mt-3 font-extrabold">{g.title}</h3>
            <p className="mt-1 text-xs opacity-70">{g.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
