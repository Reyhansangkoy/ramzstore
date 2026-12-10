import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { About, Services, Work, Stack, Footer } from "@/components/Sections";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Work />
        <Stack />
        <Contact />
      </main>
      <Footer />
      <Reveal />
      <FloatingWhatsApp />
    </>
  );
}
