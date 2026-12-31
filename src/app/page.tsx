import { About } from "@/components/About";
import { BrowserTab } from "@/components/BrowserTab";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Gate } from "@/components/Gate";
import { Hero } from "@/components/Hero";
import { PickCursor } from "@/components/PickCursor";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollProgress } from "@/components/ScrollProgress";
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
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <WhatIDo />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Gate />
      <PickCursor />
      <BrowserTab />
      <RevealObserver />
    </>
  );
}
