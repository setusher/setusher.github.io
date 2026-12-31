import { Fragment } from "react";
import type { CSSProperties } from "react";
import { hero, site } from "@/lib/content";
import { Clock } from "./Clock";
import { PipelineCanvas } from "./PipelineCanvas";

const nameWords = site.name.split(" ");

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div className="wrap relative z-10 pt-[calc(var(--topbar-h)+20px)]">
        <div
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-5"
          data-reveal
        >
          <p className="flex items-center gap-2.5 text-[13px] text-paper">
            <span className="h-2 w-2 shrink-0 rounded-full bg-teal" aria-hidden="true" />
            {hero.status}
          </p>
          <p className="mono flex items-center gap-4 text-muted">
            <span>{hero.location}</span>
            <Clock />
          </p>
        </div>
      </div>

      <div className="relative min-h-[260px] w-full flex-1 lg:min-h-[34svh]">
        <PipelineCanvas />
      </div>

      <div className="wrap relative z-10 pb-8">
        <h1 id="hero-title" className="hero-name">
          {nameWords.map((word, i) => (
            <Fragment key={word}>
              {i > 0 ? " " : null}
              <span
                className="block lg:inline-block"
                data-mask
                style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
              >
                <span className="block" data-mask-line>
                  {word}
                </span>
              </span>
            </Fragment>
          ))}
        </h1>

        <div
          className="mt-8 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-end md:justify-between md:gap-10"
          data-reveal
          style={{ "--reveal-delay": "140ms" } as CSSProperties}
        >
          <p className="max-w-[36rem] text-[17px] leading-relaxed text-muted">{hero.intro}</p>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-rasp">
              {hero.primaryCta}
            </a>
            <a href="#contact" className="btn btn-outline">
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
