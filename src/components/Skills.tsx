"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { skills } from "@/lib/content";
import { tick } from "@/lib/guitar";
import { useInView } from "@/lib/useInView";
import { Section } from "./Section";
import { Shiny } from "./Shiny";

type PedalColours = { bg: string; dark: string; text: string };

const PEDAL_COLOURS: PedalColours[] = [
  { bg: "#e4572e", dark: "#a43516", text: "#17100d" },
  { bg: "#2a9d8f", dark: "#1a6f65", text: "#17100d" },
  { bg: "#f2b134", dark: "#b47c12", text: "#17100d" },
  { bg: "#7a5cc2", dark: "#513b8b", text: "#fff4df" },
];

const KNOB_ANGLES: number[][] = [
  [-52, -8, 18],
  [-36, 6, -28],
  [-58, -22, 12],
  [-30, 14, -18],
];

const KNOB_TURN = 64;

export function Skills() {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true, threshold: 0.12 });
  const [on, setOn] = useState<boolean[]>(() => skills.groups.map((_, i) => i === 0));
  let itemIndex = 0;

  function toggle(index: number) {
    tick();
    setOn((prev) => prev.map((value, i) => (i === index ? !value : value)));
  }

  return (
    <Section id="skills" labelledBy="skills-title">
      <h2 id="skills-title" className="h2" data-mask>
        <span data-mask-line>
          <Shiny text={skills.heading} />
        </span>
      </h2>

      <p className="skills-line" data-reveal>
        {skills.line}
      </p>

      <div ref={ref} className={`pedalboard ${inView ? "is-visible" : ""}`}>
        {skills.groups.map((group, g) => {
          const colours = PEDAL_COLOURS[g % PEDAL_COLOURS.length] ?? PEDAL_COLOURS[0];
          const angles = KNOB_ANGLES[g % KNOB_ANGLES.length] ?? KNOB_ANGLES[0];
          const isOn = on[g] ?? false;

          return (
            <div
              key={group.name}
              className="pedal"
              data-on={isOn ? "true" : "false"}
              style={
                {
                  "--pedal-bg": colours.bg,
                  "--pedal-dark": colours.dark,
                  "--pedal-text": colours.text,
                } as CSSProperties
              }
            >
              <div className="pedal-knobs" aria-hidden="true">
                {angles.map((angle, k) => (
                  <div key={k} className="knob">
                    <span
                      className="knob-pointer"
                      style={{ transform: `rotate(${isOn ? angle + KNOB_TURN : angle}deg)` }}
                    />
                  </div>
                ))}
              </div>

              <h3 className="display pedal-name">{group.name}</h3>

              <ul className="pedal-items">
                {group.items.map((item) => {
                  const i = itemIndex++;
                  return (
                    <li key={item} className="skill-item" style={{ "--i": i } as CSSProperties}>
                      {item}
                    </li>
                  );
                })}
              </ul>

              <div className="pedal-bottom">
                <span className="pedal-led" aria-hidden="true" />
                <button
                  type="button"
                  className="footswitch"
                  aria-pressed={isOn}
                  aria-label={group.name}
                  onClick={() => toggle(g)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
