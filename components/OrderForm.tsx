"use client";
import { useState } from "react";
import { content } from "@/data/content";

export default function OrderForm() {
  const [packId, setPackId] = useState(2);
  const pack = content.packs.find((p) => p.id === packId)!;
  const field = "w-full rounded-2xl border border-sage bg-white px-4 py-3 outline-none focus:border-olive";

  return (
    <section id="order" className="mx-auto max-w-2xl px-4 py-16">
      <h2 className="text-center text-3xl md:text-4xl font-extrabold">كمل الطلب ديالك</h2>
      <p className="text-center mt-2 opacity-70">الدفع عند الاستلام، ما خاصك تخلص والو دابا</p>

      <form onSubmit={(e) => e.preventDefault()} className="mt-8 rounded-3xl bg-white p-6 md:p-8 shadow-xl space-y-4">
        <input className={field} placeholder="الاسم الكامل" />
        <input className={field} placeholder="رقم الهاتف (06 / 07)" inputMode="tel" />
        <select className={field} defaultValue="">
          <option value="" disabled>اختار المدينة</option>
          {content.cities.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input className={field} placeholder="العنوان" />

        <div className="grid grid-cols-3 gap-2">
          {content.packs.map((p) => (
            <button
              type="button"
              key={p.id}
              onClick={() => setPackId(p.id)}
              className={`rounded-2xl border-2 py-3 text-sm font-extrabold transition ${
                packId === p.id ? "border-gold bg-gold/20" : "border-sage"
              }`}
            >
              {p.label}
              <span className="block text-xs font-semibold opacity-70">{p.price} د.م</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-sage/60 px-4 py-3 font-extrabold">
          <span>المجموع</span>
          <span>{pack.price} د.م</span>
        </div>

        <button className="w-full rounded-full bg-gold py-4 text-lg font-extrabold text-olive shadow-lg">
          تأكيد الطلب
        </button>
      </form>
    </section>
  );
}
