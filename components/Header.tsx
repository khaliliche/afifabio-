import { MessageCircle } from "lucide-react";
import { content } from "@/data/content";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-sage">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 h-16 md:h-20">
        <a href="#" aria-label="Afifa Bio">
          <img src="/images/logo.png" alt="Afifa Bio" className="h-10 md:h-14 w-auto object-contain" />
        </a>
        <a
          href={`https://wa.me/${content.whatsapp}`}
          className="flex items-center gap-2 rounded-full bg-olive text-cream px-4 py-2 text-sm font-bold"
        >
          <MessageCircle size={16} /> واتساب
        </a>
      </div>
    </header>
  );
}
