"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, MessageCircle } from "lucide-react";
import { content } from "@/data/content";
import { useOrder } from "./order-context";

type Form = { name: string; phone: string; city: string; address: string };
type Errors = Partial<Record<keyof Form, string>>;

const empty: Form = { name: "", phone: "", city: "", address: "" };
const phoneOk = (v: string) => /^(0|\+?212)[5-7]\d{8}$/.test(v.replace(/[\s.\-]/g, ""));

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 3) e.name = "كتب الاسم الكامل";
  if (!phoneOk(f.phone)) e.phone = "الرقم خاصو يبدا ب 06 أو 07 (10 أرقام)";
  if (!f.city) e.city = "اختار المدينة";
  if (f.address.trim().length < 6) e.address = "كتب العنوان بالتفصيل";
  return e;
}

export default function OrderModal() {
  const { packId, close, setPack } = useOrder();
  const [form, setForm] = useState<Form>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState<{ ref: string; link: string } | null>(null);

  const pack = content.packs.find((p) => p.id === packId);
  const errors = validate(form);

  useEffect(() => {
    if (!pack) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [pack, close]);

  useEffect(() => {
    if (packId === null && done) {
      setDone(null);
      setForm(empty);
      setTouched({});
      setSubmitted(false);
    }
  }, [packId, done]);

  const show = (k: keyof Form) => (touched[k] || submitted) && errors[k];
  const base = "w-full rounded-2xl border-2 bg-white px-4 py-3 outline-none transition";
  const cls = (k: keyof Form) =>
    `${base} ${show(k) ? "border-red-500" : touched[k] && !errors[k] ? "border-green-600" : "border-sage focus:border-olive"}`;
  const bind = (k: keyof Form) => ({
    id: `f-${k}`,
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value }),
    onBlur: () => setTouched({ ...touched, [k]: true }),
  });
  const Err = ({ k }: { k: keyof Form }) =>
    show(k) ? <p className="mt-1 px-2 text-sm font-bold text-red-600">{errors[k]}</p> : null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pack) return;
    setSubmitted(true);
    const first = (Object.keys(errors) as (keyof Form)[])[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const ref = "AB-" + Math.floor(1000 + Math.random() * 9000);
    const msg = [
      `طلب جديد ${ref} - Afifa Bio`,
      `العرض: ${pack.label} (${pack.price} د.م)`,
      `الاسم: ${form.name}`,
      `الهاتف: ${form.phone}`,
      `المدينة: ${form.city}`,
      `العنوان: ${form.address}`,
    ].join("\n");
    const link = `https://wa.me/${content.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(link, "_blank");
    setDone({ ref, link });
  }

  return (
    <AnimatePresence>
      {pack && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-end md:items-center justify-center bg-black/60"
          onClick={close}
        >
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full md:max-w-lg max-h-[92dvh] flex-col overflow-hidden rounded-t-3xl md:rounded-3xl bg-cream shadow-2xl"
          >
            <button
              onClick={close}
              aria-label="إغلاق"
              className="absolute left-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white shadow"
            >
              <X size={18} />
            </button>

            {done ? (
              <div className="overflow-y-auto p-6 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-100 text-green-600"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <h3 className="mt-4 text-2xl font-extrabold">شكراً {form.name}! طلبك واجد</h3>
                <p className="mt-2 text-sm opacity-70">
                  غادي نتاصلو بيك فأقرب وقت باش نأكدو ليك الطلب. الدفع عند الاستلام.
                </p>

                <div className="mt-5 rounded-2xl bg-white p-4 text-right text-sm space-y-2 border border-sage">
                  <div className="flex items-center gap-3">
                    <img src={pack.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="font-extrabold">{pack.label}</p>
                      <p className="opacity-60">رقم الطلب: {done.ref}</p>
                    </div>
                    <p className="font-extrabold text-lg">{pack.price} د.م</p>
                  </div>
                  <hr className="border-sage" />
                  <p>📞 {form.phone}</p>
                  <p>📍 {form.city}، {form.address}</p>
                </div>

                <a
                  href={done.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-extrabold text-white"
                >
                  <MessageCircle size={20} /> أكد الطلب عبر واتساب
                </a>
                <button onClick={close} className="mt-3 w-full rounded-full border-2 border-olive py-3 font-extrabold">
                  رجوع للموقع
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
                <div className="flex items-center gap-3 border-b border-sage bg-white px-4 py-3 pl-14">
                  <img src={pack.image} alt={pack.label} className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
                  <div>
                    <h3 className="text-lg font-extrabold leading-tight">كمل الطلب ديالك</h3>
                    <p className="text-sm opacity-70">
                      {pack.label} · {pack.price} د.م
                    </p>
                  </div>
                </div>

                <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
                  <div className="grid grid-cols-3 gap-2">
                    {content.packs.map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => setPack(p.id)}
                        className={`rounded-2xl border-2 py-2 text-xs font-extrabold transition ${
                          pack.id === p.id ? "border-gold bg-gold/20" : "border-sage bg-white"
                        }`}
                      >
                        {p.label}
                        <span className="block font-semibold opacity-70">{p.price} د.م</span>
                      </button>
                    ))}
                  </div>

                  <div>
                    <input className={cls("name")} placeholder="الاسم الكامل" autoComplete="name" {...bind("name")} />
                    <Err k="name" />
                  </div>
                  <div>
                    <input
                      className={cls("phone")}
                      placeholder="رقم الهاتف (06 / 07)"
                      inputMode="tel"
                      autoComplete="tel"
                      {...bind("phone")}
                    />
                    <Err k="phone" />
                  </div>
                  <div>
                    <select className={cls("city")} {...bind("city")}>
                      <option value="" disabled>اختار المدينة</option>
                      {content.cities.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                    <Err k="city" />
                  </div>
                  <div>
                    <input className={cls("address")} placeholder="العنوان" autoComplete="street-address" {...bind("address")} />
                    <Err k="address" />
                  </div>
                </div>

                <div className="shrink-0 border-t border-sage bg-white px-4 py-3">
                  <div className="mb-2 flex items-center justify-between font-extrabold">
                    <span>المجموع (الدفع عند الاستلام)</span>
                    <span className="text-xl">{pack.price} د.م</span>
                  </div>
                  <button className="w-full rounded-full bg-gold py-4 text-lg font-extrabold text-olive shadow-lg active:scale-95 transition">
                    تأكيد الطلب
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
