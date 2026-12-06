export default function Footer() {
  return (
    <footer className="bg-cream border-t border-sage py-10 pb-28 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <img src="/images/logo.png" alt="Afifa Bio" className="h-12 w-auto object-contain" />
        <nav className="flex gap-5 opacity-80">
          <a href="#">الشروط</a>
          <a href="#">الخصوصية</a>
          <a href="#">التوصيل</a>
          <a href="https://www.instagram.com/afifa.bio1">Instagram</a>
        </nav>
        <span className="opacity-60">© 2026 Afifa Bio</span>
      </div>
    </footer>
  );
}
