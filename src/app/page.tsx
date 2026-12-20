import { Contact, Reservation } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Menu, Specials } from "@/components/Interactive";
import { Motion } from "@/components/motion/Motion";
import { Preloader } from "@/components/motion/Preloader";
import { About, Footer, Gallery, Marquee, WhyUs } from "@/components/Sections";

export default function Home() {
  return (
    <div className="grain">
      <Motion />
      <Header />
      <main>
        <Hero />
        <Marquee words={["Esprit bistro", "Poulet braisé", "Ndolè", "Grillades", "Cocktails", "À Yassa, Douala"]} />
        <About />
        <WhyUs />
        <Menu />
        <Specials />
        <Reservation />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Preloader />
    </div>
  );
}
