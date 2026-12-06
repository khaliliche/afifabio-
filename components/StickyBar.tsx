import { content } from "@/data/content";

export default function StickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-sage px-4 py-3 flex items-center justify-between shadow-2xl">
      <div>
        <span className="text-xl font-extrabold">{content.product.price} د.م</span>
        <span className="text-sm line-through opacity-50 mr-2">{content.product.oldPrice}</span>
      </div>
      <a href="#offers" className="rounded-full bg-gold text-olive px-8 py-3 font-extrabold">
        اطلب الآن
      </a>
    </div>
  );
}
