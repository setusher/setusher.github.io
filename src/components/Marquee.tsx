"use client";

import { useEffect, useRef } from "react";
import { tools, ui } from "@/lib/content";
import { useInView } from "@/lib/useInView";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const BASE_SPEED = 34;
const MAX_SPEED = 300;
const MIN_SPEED = -260;

function MarqueeItems() {
  return (
    <>
      {tools.map((tool) => (
        <span
          key={tool}
          className="display flex shrink-0 items-center gap-7 whitespace-nowrap px-4 text-[clamp(1.1rem,1.8vw,1.5rem)] tracking-[-0.03em] text-paper"
        >
          {tool}
          <span className="h-1 w-1 rounded-full bg-rasp" aria-hidden="true" />
        </span>
      ))}
    </>
  );
}

export function Marquee() {
  const { ref, inView } = useInView<HTMLElement>({
    once: false,
    threshold: 0.02,
    rootMargin: "0px",
  });
  const innerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce || !inView) return;
    const inner = innerRef.current;
    const track = trackRef.current;
    if (!inner || !track) return;

    let raf = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    let speed = BASE_SPEED;
    let hovered = false;
    let trackWidth = track.getBoundingClientRect().width;

    const onEnter = () => {
      hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };

    const el = inner;
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    const resizeObserver = new ResizeObserver(() => {
      trackWidth = track.getBoundingClientRect().width;
    });
    resizeObserver.observe(track);

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const y = window.scrollY;
      const scrollVelocity = dt > 0 ? (y - lastScroll) / dt : 0;
      lastScroll = y;

      const target = Math.min(MAX_SPEED, Math.max(MIN_SPEED, BASE_SPEED + scrollVelocity * 0.14));
      speed += (target - speed) * Math.min(1, dt * 6);

      if (!hovered && trackWidth > 0) {
        offsetRef.current = (((offsetRef.current + speed * dt) % trackWidth) + trackWidth) % trackWidth;
        el.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [inView, reduce]);

  return (
    <section ref={ref} aria-label={ui.marqueeLabel} className="border-t border-line bg-ink py-5">
      <div className="marquee">
        <div ref={innerRef} className="marquee-inner">
          <div ref={trackRef} className="marquee-track">
            <MarqueeItems />
          </div>
          <div className="marquee-track" aria-hidden="true">
            <MarqueeItems />
          </div>
        </div>
      </div>
    </section>
  );
}
