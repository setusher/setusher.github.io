"use client";

import { useEffect, useRef } from "react";

/** Splits a paragraph into words that light from muted to paper as it scrolls through view. */
export function WordLight({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    let raf = 0;

    const paint = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35;
      const span = rect.height + (start - end);
      const progress = Math.min(Math.max((start - rect.top) / span, 0), 1);
      const lit = Math.round(progress * spans.length);
      for (let i = 0; i < spans.length; i++) {
        const on = i < lit ? "true" : "false";
        if (spans[i].dataset.lit !== on) spans[i].dataset.lit = on;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className="statement">
      {words.map((word, i) => (
        <span key={i} className="lit-word" data-word>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
