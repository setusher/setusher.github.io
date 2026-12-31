import type { CSSProperties } from "react";
import { hero, site } from "@/lib/content";
import { HeroActions } from "./HeroActions";
import { Clock } from "./Clock";
import { GuitarCanvas } from "./GuitarCanvas";
import { GuitarControls } from "./GuitarControls";
import { SplitText } from "./SplitText";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="wrap relative z-10 pt-[calc(var(--topbar-h)+8px)]">
        <h1 id="hero-title" className="hero-name">
          <SplitText
            text={site.name}
            className="block"
            wordClassName="block lg:inline-block"
            baseDelay={150}
            stagger={28}
          />
        </h1>
      </div>

      <div className="relative my-[clamp(16px,2.4vh,28px)] min-h-[230px] w-full flex-1">
        <GuitarCanvas />
      </div>

      <div className="wrap relative z-10 pb-7">
        <GuitarControls />
        <div
          className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10"
          data-reveal
          style={{ "--reveal-delay": "450ms" } as CSSProperties}
        >
          <div className="max-w-[38rem]">
            <p className="text-[clamp(1.1rem,1.5vw,1.3rem)] leading-snug text-paper">{hero.intro}</p>
            <p className="mt-3 text-[15px] text-muted">
              {hero.status}. {hero.location}, <Clock />
            </p>
          </div>
          <HeroActions />
        </div>
      </div>
    </section>
  );
}
