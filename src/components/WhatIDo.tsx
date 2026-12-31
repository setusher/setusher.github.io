"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { what } from "@/lib/content";
import { Section } from "./Section";

export function WhatIDo() {
  const [active, setActive] = useState(0);
  const blocksRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const blocks = blocksRef.current.filter((el): el is HTMLDivElement => el !== null);
    if (blocks.length === 0) return;
    let raf = 0;

    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let next = 0;
      for (let i = 0; i < blocks.length; i++) {
        if (blocks[i].getBoundingClientRect().top <= line) next = i;
      }
      setActive(next);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Section id="what" labelledBy="what-title">
      <h2 id="what-title" className="h2" data-mask>
        <span data-mask-line>{what.heading}</span>
      </h2>

      <div className="mt-[clamp(28px,3.5vw,48px)] grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-32">
            <div className="numeral-mask" aria-hidden="true">
              <div className="numeral-roll" style={{ "--roll": active } as CSSProperties}>
                {what.items.map((item, i) => (
                  <p key={item.title} className="display tracking-[-0.06em] text-rasp">
                    {i + 1}
                  </p>
                ))}
              </div>
            </div>
            <ul className="mt-8 space-y-2">
              {what.items.map((item, i) => (
                <li key={item.title} className="mono flex items-center gap-3 text-[13px]">
                  <span
                    className={`h-px w-6 transition-colors ${i === active ? "bg-rasp" : "bg-line"}`}
                    aria-hidden="true"
                  />
                  <span className={i === active ? "text-paper" : "text-muted"}>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          {what.items.map((item, i) => (
            <div
              key={item.title}
              ref={(el) => {
                blocksRef.current[i] = el;
              }}
              className={`what-block border-t border-line py-[clamp(20px,2.4vw,32px)] ${
                i === active ? "" : "what-dim"
              }`}
            >
              <div
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 60}ms` } as CSSProperties}
              >
                <p
                  className="display text-[clamp(2.4rem,5vw,3.5rem)] leading-none tracking-[-0.05em] text-rasp lg:hidden"
                  aria-hidden="true"
                >
                  {i + 1}
                </p>
                <h3 className="display mt-3 text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.04em] text-paper lg:mt-0">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-muted">
                  {item.text}
                </p>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5">
                  {item.list.map((entry) => (
                    <li key={entry} className="mono text-[13px] text-paper">
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
