import { usage } from "@/data/usage";

const steps = [
  { img: "/images/step-1.png", title: "ضع كمية مناسبة", text: "من زيت عفيفة على المنطقة المطلوبة" },
  { img: "/images/step-2.png", title: "دلك بلطف", text: "بحركات دائرية حتى يمتص الزيت" },
  { img: "/images/step-3.png", title: usage.stepTitle, text: usage.stepText },
];

export default function HowTo() {
  return (
    <section className="bg-olive text-cream py-16">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold">كيفاش تستعملو؟</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((s, i) => (
            <div key={s.title} className="text-center">
              <div className="relative mx-auto h-44 w-44">
                <div className="h-full w-full overflow-hidden rounded-full border-4 border-gold shadow-xl">
                  <img src={s.img} alt={s.title} className="h-full w-full object-cover scale-[1.12]" />
                </div>
                <span className="absolute -top-1 -right-1 grid h-10 w-10 place-items-center rounded-full bg-gold text-olive text-lg font-extrabold shadow-lg">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold">{s.title}</h3>
              <p className="mt-1 opacity-80">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
