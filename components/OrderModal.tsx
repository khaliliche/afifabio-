"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { content } from "@/data/content";
import { useOrder } from "./order-context";

export default function OrderModal() {
  const { packId, close, setPack } = useOrder();
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });
  const [error, setError] = useState("");
  const pack = content.packs.find((p) => p.id === packId);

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

  const field =
    "w-full rounded-2xl border border-sage bg-white px-4 py-3 outline-none focus:border-olive";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pack) return;
    if (!form.name.trim() || !form.city || !form.address.trim()) {
      setError("المرجو ملء جميع الخانات");
      return;
    }
    if (!/^(0|\+?212)[5-7]\d{8}$/.test(form.phone.replace(/\s/g, ""))) {
      setError("رقم الهاتف غير صحيح");
      return;
    }
    setError("");
    const msg = [
      "طلب جديد - Afifa Bio",
      `العرض: ${pack.label} (${pack.price} د.م)`,
      `الاسم: ${form.name}`,
      `الهاتف: ${form.phone}`,
      `المدينة: ${form.city}`,
      `العنوان: ${form.address}`,
    ].join("\n");
    window.open(`https://wa.me/${content.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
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
            className="relative w-full md:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl md:rounded-3xl bg-cream shadow-2xl"
          >
            <button
              onClick={close}
              aria-label="إغلاق"
              className="absolute left-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow"
            >
              <X size={20} />
            </button>

            <img src={pack.image} alt={pack.label} className="w-full h-56 md:h-64 object-cover" />

            <form onSubmit={submit} className="p-5 md:p-6 space-y-4">
              <div className="text-center">
                <h3 className="text-2xl font-extrabold">كمل الطلب ديالك</h3>
                <p className="text-sm opacity-70 mt-1">الدفع عند الاستلام</p>
              </div>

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

              <input
                className={field}
                placeholder="الاسم الكامل"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className={field}
                placeholder="رقم الهاتف (06 / 07)"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <select
                className={field}
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              >
                <option value="" disabled>اختار المدينة</option>
                {content.cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                className={field}
                placeholder="العنوان"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />

              <div className="flex items-center justify-between rounded-2xl bg-sage/60 px-4 py-3 font-extrabold">
                <span>المجموع</span>
                <span>{pack.price} د.م</span>
              </div>

              {error && <p className="text-center text-sm font-bold text-red-700">{error}</p>}

              <button className="w-full rounded-full bg-gold py-4 text-lg font-extrabold text-olive shadow-lg">
                تأكيد الطلب
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
