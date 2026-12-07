import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScrollBottle from "@/components/ScrollBottle";
import Problem from "@/components/Problem";
import Offers from "@/components/Offers";
import Benefits from "@/components/Benefits";
import Ingredients from "@/components/Ingredients";
import HowTo from "@/components/HowTo";
import UsageAreas from "@/components/UsageAreas";
import NightRitual from "@/components/NightRitual";
import PremiumTransition from "@/components/PremiumTransition";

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
        <div id="cinematic-hero"><Hero /></div>
        <Problem />
        <Offers />
        <UsageAreas />
        <Benefits />
        <div id="cinematic-ingredients"><Ingredients /></div>
        
        <HowTo />
        <NightRitual />
        <PremiumTransition />
        <OrderForm />
        <Guarantees />
        <Faq />
        <FinalCta />
        <Footer />
        <ScrollBottle />
        <StickyBar />
        <WhatsAppButton />
      </main>
    </OrderProvider>
  );
}





