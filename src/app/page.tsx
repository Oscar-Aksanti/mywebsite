import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Formations } from "@/components/Formations";
import { Testimonials } from "@/components/Testimonials";
import { Offres } from "@/components/Offres";
import { PortfolioFreelance } from "@/components/PortfolioFreelance";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Formations />
        <Testimonials />
        <Offres />
        <PortfolioFreelance />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
