import type { CSSProperties } from "react";
import { skills } from "@/lib/content";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <h2 id="skills-title" className="h2" data-mask>
        <span data-mask-line>{skills.heading}</span>
      </h2>

      <div className="mt-12 border-b border-line lg:mt-20">
        {skills.groups.map((group, i) => (
          <div
            key={group.name}
            data-reveal
            style={{ "--reveal-delay": `${i * 60}ms` } as CSSProperties}
            className="grid gap-4 border-t border-line py-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] md:gap-10 lg:py-10"
          >
            <h3 className="eyebrow md:pt-1">{group.name}</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="display text-[clamp(1.3rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.03em] text-paper"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
