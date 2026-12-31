"use client";

import type { CSSProperties } from "react";
import { what } from "@/lib/content";
import { ComputerTerminal01Icon } from "./animate-ui/icons/hugeicons/computer-terminal-01";
import { Rocket01Icon } from "./animate-ui/icons/hugeicons/rocket-01";
import { Search01Icon } from "./animate-ui/icons/hugeicons/search-01";
import { Section } from "./Section";
import { Shiny } from "./Shiny";

const ICONS = [Rocket01Icon, Search01Icon, ComputerTerminal01Icon] as const;

export function WhatIDo() {
  return (
    <Section id="what" labelledBy="what-title" className="field-cream">
      <h2 id="what-title" className="h2" data-mask>
        <span data-mask-line>
          <Shiny text={what.heading} tone="cream" />
        </span>
      </h2>

      <div className="what-grid">
        {what.items.map((item, i) => {
          const Icon = ICONS[i] ?? Rocket01Icon;
          return (
            <div
              key={item.title}
              className="what-col"
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}
            >
              <span className="what-icon" aria-hidden="true">
                <Icon size={56} animateOnView />
              </span>
              <h3 className="display what-title">{item.title}</h3>
              <p className="what-text">{item.text}</p>
              <p className="what-list">{item.list.join(", ")}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
