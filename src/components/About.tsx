import type { CSSProperties } from "react";
import { about } from "@/lib/content";
import { Section } from "./Section";
import { WordLight } from "./WordLight";

function figureCells(index: number) {
  const parts = ["border-line py-7 lg:py-9"];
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
        <span data-mask-line>{about.heading}</span>
      </h2>

      <div className="mt-10 max-w-[62rem] lg:mt-14">
        <WordLight text={about.statement} />
      </div>

      <div className="mt-16 grid grid-cols-2 border-y border-line lg:mt-24 lg:grid-cols-4">
        {about.figures.map((figure, i) => (
          <div
            key={figure.label}
            data-reveal
            style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
            className={figureCells(i)}
          >
            <p className="display text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[0.95] tracking-[-0.04em] text-paper">
              {figure.value}
            </p>
            <p className="mt-3 max-w-[17rem] text-[14px] leading-snug text-muted">{figure.label}</p>
          </div>
        ))}
      </div>

      <dl
        className="mt-10 flex flex-col gap-3 text-[14px] sm:flex-row sm:flex-wrap sm:gap-x-10"
        data-reveal
      >
        {about.facts.map((fact) => (
          <div key={fact.label} className="flex flex-wrap items-baseline gap-x-3">
            <dt className="eyebrow">{fact.label}</dt>
            <dd className="text-paper">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
