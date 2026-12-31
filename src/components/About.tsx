import type { CSSProperties } from "react";
import { about } from "@/lib/content";
import { CountUp } from "./CountUp";
import { Section } from "./Section";
import { Shiny } from "./Shiny";
import { WordLight } from "./WordLight";

function figureCells(index: number) {
  const parts = ["border-line py-[clamp(24px,2.6vw,36px)]"];
  if (index % 2 === 1) parts.push("border-l pl-4 pr-4 sm:pl-6 sm:pr-6");
  else parts.push("pr-4 sm:pr-6");
  if (index >= 2) parts.push("border-t lg:border-t-0");
  if (index > 0) parts.push("lg:border-l lg:pl-8 lg:pr-8");
  return parts.join(" ");
}

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <h2 id="about-title" className="h2" data-mask>
        <span data-mask-line>
          <Shiny text={about.heading} />
        </span>
      </h2>

      <div className="mt-[clamp(28px,3.5vw,48px)] max-w-[62rem]">
        <WordLight text={about.statement} />
      </div>

      <div className="mt-[clamp(28px,3vw,44px)] grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {about.figures.map((figure, i) => (
          <div
            key={figure.label}
            data-reveal
            style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
            className={figureCells(i)}
          >
            <p className="display text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.08] text-paper">
              <CountUp value={figure.value} />
            </p>
            <p className="mt-3 max-w-[17rem] text-[14px] leading-snug text-muted">{figure.label}</p>
          </div>
        ))}
      </div>

      <dl
        className="mt-[clamp(24px,3vw,40px)] flex flex-col gap-3 text-[14px] sm:flex-row sm:flex-wrap sm:gap-x-10"
        data-reveal
      >
        {about.facts.map((fact) => (
          <div key={fact.label} className="flex flex-wrap items-baseline gap-x-3">
            <dt className="text-muted">{fact.label}</dt>
            <dd className="text-paper">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
