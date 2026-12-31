"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/lib/useInView";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Props = {
  value: string;
  className?: string;
};

function parseValue(value: string) {
  const match = value.match(/^([\d,]+)(.*)$/);
  if (!match) return null;
  const target = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;
  return { target, suffix: match[2] ?? "" };
}

/** Counts up once in view. Server HTML carries the final value; width is reserved via an invisible copy. */
export function CountUp({ value, className = "" }: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>({ once: true, threshold: 0.4 });
  const numberRef = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();
  const parsed = parseValue(value);
  const target = parsed?.target ?? 0;
  const suffix = parsed?.suffix ?? "";

  useEffect(() => {
    if (!inView || reduce || target <= 0) return;
    const node = numberRef.current;
    if (!node) return;
    const duration = 1150;
    let raf = 0;
    let start = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(target * eased);
      node.textContent = `${current.toLocaleString("en-US")}${suffix}`;
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    node.textContent = `0${suffix}`;
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target, suffix]);

  return (
    <span ref={ref} className={`inline-grid tabular-nums ${className}`.trim()}>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {value}
      </span>
      <span ref={numberRef} className="col-start-1 row-start-1" aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
