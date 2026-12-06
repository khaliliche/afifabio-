import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Offers from "@/components/Offers";
import Benefits from "@/components/Benefits";
import HowTo from "@/components/HowTo";
import Testimonials from "@/components/Testimonials";
import OrderForm from "@/components/OrderForm";
import Guarantees from "@/components/Guarantees";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import OrderProvider from "@/components/OrderProvider";

export default function Home() {
  return (
    <OrderProvider>
      <main>
        <AnnouncementBar />
        <Header />
        <Hero />
        <Problem />
        <Offers />
        <Benefits />
        <HowTo />
        <Testimonials />
        <OrderForm />
        <Guarantees />
        <Faq />
        <FinalCta />
        <Footer />
        <StickyBar />
        <WhatsAppButton />
      </main>
    </OrderProvider>
  );
}
