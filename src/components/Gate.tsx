"use client";

import { useEffect, useRef, useState } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { VolumeHighIcon } from "@/components/animate-ui/icons/hugeicons/volume-high";
import { gate } from "@/lib/content";
import { setSound, startTune, strum } from "@/lib/guitar";
import { Logo } from "./Logo";

const NOTES = ["E", "B", "G", "D", "A", "E"];
const PER_STRING = 230;
const SETTLE = 620;
const TOTAL = PER_STRING * (NOTES.length - 1) + SETTLE;

/**
 * Asks once per visit whether to turn sound on, while the strings tune themselves.
 * The head script decides whether it shows at all (see layout.tsx), so there is no flash
 * for returning visitors and nothing to dismiss without JavaScript.
 */
export function Gate() {
  const rootRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<Array<SVGPathElement | null>>([]);
  const firstButton = useRef<HTMLButtonElement>(null);
  const [tuned, setTuned] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    window.clearTimeout((window as Window & { gateFallback?: number }).gateFallback);
    if (html.classList.contains("entered")) return;

    const siblings = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== rootRef.current && !["SCRIPT", "STYLE"].includes(el.tagName),
    );
    siblings.forEach((el) => (el.inert = true));
    firstButton.current?.focus({ preventScroll: true });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let raf = 0;
    const draw = (now: number) => {
      const t = reduce ? TOTAL : now - started;
      let done = 0;
      linesRef.current.forEach((line, i) => {
        const local = Math.min(1, Math.max(0, (t - i * PER_STRING) / SETTLE));
        if (local >= 1) done++;
        // Slack strings sag and shake, then pull straight.
        const slack = (1 - local) ** 2;
        const bend = slack * (26 + 34 * Math.sin(now / 38 + i * 1.7));
        line?.setAttribute("d", `M0 20Q500 ${20 + bend} 1000 20`);
      });
      setTuned(done);
      if (t < TOTAL) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      siblings.forEach((el) => (el.inert = false));
    };
  }, []);

  function enter(withSound: boolean) {
    try {
      sessionStorage.setItem("entered", "1");
    } catch {
      // Private browsing can refuse storage; the gate then shows again next time.
    }
    for (const el of Array.from(document.body.children)) if (el instanceof HTMLElement) el.inert = false;
    document.documentElement.classList.add("entered");
    document.getElementById("main")?.focus({ preventScroll: true });
    if (withSound) {
      setSound(true);
      startTune();
    } else {
      window.setTimeout(() => strum(), 350);
    }
    window.setTimeout(() => setOpen(false), 900);
  }

  if (!open) return null;
  return (
    <div
      ref={rootRef}
      className="gate"
      role="dialog"
      aria-modal="true"
      aria-label={gate.label}
      onKeyDown={(event) => {
        if (event.key === "Escape") enter(false);
      }}
    >
      <div className="gate-strings" aria-hidden="true">
        {NOTES.map((note, i) => (
          <div key={i} className="gate-string" data-tuned={i < tuned}>
            <span className="display">{note}</span>
            <svg viewBox="0 0 1000 40" preserveAspectRatio="none">
              <path
                ref={(el) => {
                  linesRef.current[i] = el;
                }}
                d="M0 20Q500 20 1000 20"
                strokeWidth={1.4 + i * 0.5}
              />
            </svg>
          </div>
        ))}
      </div>
      <div className="wrap flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo className="h-14 w-14" />
          <p className="display mt-5 max-w-[14ch] text-[clamp(1.9rem,4.4vw,3.4rem)] leading-[1.08]">{gate.line}</p>
        </div>
        <div className="flex flex-col items-start gap-4 sm:items-end">
          <p className="text-[15px] text-muted" aria-hidden="true">
            {tuned === NOTES.length ? gate.ready : gate.tuning}
          </p>
          <div className="flex flex-wrap gap-3">
            <AnimateIcon asChild animateOnHover>
              <button ref={firstButton} type="button" className="btn btn-rasp" onClick={() => enter(true)}>
                {gate.withSound}
                <VolumeHighIcon size={18} />
              </button>
            </AnimateIcon>
            <button type="button" className="btn btn-outline" onClick={() => enter(false)}>
              {gate.without}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
