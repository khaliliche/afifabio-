"use client";
import { content } from "@/data/content";
import { useOrder } from "./order-context";

export default function StickyBar() {
  const { open, packId } = useOrder();
  const featured = content.packs.find((p) => p.featured) ?? content.packs[0];

  if (packId !== null) return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-t border-sage px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
      <div className="leading-tight">
        <div>
          <span className="text-2xl font-extrabold">{content.product.price} د.م</span>
          <span className="text-sm line-through opacity-50 mr-2">{content.product.oldPrice}</span>
        </div>
        <span className="text-xs font-semibold opacity-70">الدفع عند الاستلام</span>
      </div>
      <button
        onClick={() => open(featured.id)}
        className="animate-pulse rounded-full bg-gold text-olive px-8 py-3 text-lg font-extrabold shadow-lg active:scale-95 transition"
      >
        اطلب الآن
      </button>
    </div>
  );
}
