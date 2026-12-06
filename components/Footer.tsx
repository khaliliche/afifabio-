import { Truck, Banknote, Clock } from "lucide-react";
import { content } from "@/data/content";

const wa = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

export default function Footer() {
  return (
    <footer className="bg-olive text-cream pt-14 pb-28 md:pb-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="text-center md:text-right">
            <div className="inline-block rounded-2xl bg-white p-3 shadow-lg">
              <img src="/images/logo.png" alt="Afifa Bio" className="h-14 w-auto object-contain" />
            </div>
            <p className="mt-4 text-sm leading-relaxed opacity-80 max-w-xs mx-auto md:mx-0">
              عناية طبيعية بلمسة دافئة. منتوج مغربي مصنوع من مكونات نباتية مختارة بعناية.
            </p>
            <div className="mt-5 flex justify-center md:justify-start gap-3">
              <a
                href={`https://wa.me/${content.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white hover:scale-110 transition"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={wa} />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/afifa.bio1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full text-white hover:scale-110 transition bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)]"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <div className="text-center md:text-right">
            <h3 className="text-lg font-extrabold text-gold">روابط سريعة</h3>
            <ul className="mt-4 space-y-3 text-sm opacity-90">
              <li><a href="#offers" className="hover:text-gold transition">العروض</a></li>
              <li><a href={`https://wa.me/${content.whatsapp}`} className="hover:text-gold transition">تواصل معنا</a></li>
              <li><a href="https://www.instagram.com/afifa.bio1/" className="hover:text-gold transition">Instagram</a></li>
              <li><a href="#" className="hover:text-gold transition">سياسة التوصيل</a></li>
              <li><a href="#" className="hover:text-gold transition">الاستبدال والإرجاع</a></li>
            </ul>
          </div>

          <div className="text-center md:text-right">
            <h3 className="text-lg font-extrabold text-gold">معلومات مهمة</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Truck size={18} className="text-gold shrink-0" /> توصيل لجميع مدن المغرب
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Banknote size={18} className="text-gold shrink-0" /> الدفع عند الاستلام
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Clock size={18} className="text-gold shrink-0" /> توصيل من 24 إلى 48 ساعة
              </li>
            </ul>
            <a
              href={`https://wa.me/${content.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-extrabold text-olive hover:scale-105 transition"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={wa} />
              </svg>
              اطلب عبر واتساب
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 text-center text-xs opacity-70 space-y-2">
          <p>هاد المنتوج للاستعمال الخارجي فقط، ولا يعوض استشارة الطبيب. يُنصح بتجربة كمية صغيرة فالأول.</p>
          <p>© 2026 Afifa Bio. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
