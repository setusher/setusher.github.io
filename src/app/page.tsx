import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SectionRail } from "@/components/SectionRail";
import { Skills } from "@/components/Skills";
import { TopBar } from "@/components/TopBar";
import { WhatIDo } from "@/components/WhatIDo";
import { Work } from "@/components/Work";
import { ui } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        {ui.skip}
      </a>
      <ScrollProgress />
      <TopBar />
      <SectionRail />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <WhatIDo />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
