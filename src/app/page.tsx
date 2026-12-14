import { Areas } from "@/components/Areas";
import { Authorities } from "@/components/Authorities";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Multas } from "@/components/Multas";
import { Process } from "@/components/Process";
import { Team } from "@/components/Team";
import { Tramites } from "@/components/Tramites";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function HomePage() {
  return (
    <div className="cs-root relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <Authorities />
        <Areas />
        <Multas />
        <Tramites />
        <Process />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
