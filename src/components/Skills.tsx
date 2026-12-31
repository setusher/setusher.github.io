"use client";

import type { CSSProperties } from "react";
import { skills } from "@/lib/content";
import { useInView } from "@/lib/useInView";
import { Section } from "./Section";

export function Skills() {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true, threshold: 0.12 });
  let index = 0;

  return (
    <Section id="skills" labelledBy="skills-title">
      <h2 id="skills-title" className="h2" data-mask>
        <span data-mask-line>{skills.heading}</span>
      </h2>

      <div
        ref={ref}
        className={`mt-[clamp(28px,3.5vw,48px)] border-b border-line ${inView ? "is-visible" : ""}`}
      >
        {skills.groups.map((group) => (
          <div
            key={group.name}
            className="grid gap-4 border-t border-line py-[clamp(24px,2.5vw,36px)] md:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] md:gap-10"
          >
            <h3 className="eyebrow md:pt-1">{group.name}</h3>
            <ul className="skill-row flex flex-wrap gap-x-6 gap-y-2">
              {group.items.map((item) => {
                const i = index++;
                return (
                  <li
                    key={item}
                    className="skill-item display text-[clamp(1.3rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.03em]"
                    style={{ "--i": i } as CSSProperties}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
