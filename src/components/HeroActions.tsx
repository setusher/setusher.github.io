"use client";

import { AnimateIcon } from "@animate-ui/react/icons";
import { ArrowDown01Icon } from "@/components/animate-ui/icons/hugeicons/arrow-down-01";
import { Mail01Icon } from "@/components/animate-ui/icons/hugeicons/mail-01";
import { hero } from "@/lib/content";

/** The two calls to action in the hero. */
export function HeroActions() {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-3">
      <AnimateIcon asChild animateOnHover>
        <a href="#work" className="btn btn-rasp">
          {hero.primaryCta}
          <ArrowDown01Icon size={18} />
        </a>
      </AnimateIcon>
      <AnimateIcon asChild animateOnHover>
        <a href="#contact" className="btn btn-outline">
          {hero.secondaryCta}
          <Mail01Icon size={18} />
        </a>
      </AnimateIcon>
    </div>
  );
}
