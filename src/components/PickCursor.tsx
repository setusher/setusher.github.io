"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { PICK_PATH } from "./Logo";

const POINTS = 14;

/** A guitar pick for a cursor, trailing a loose string. Mouse only; touch and reduced motion keep the default. */
export function PickCursor() {
  const pickRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<SVGPathElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const pick = pickRef.current;
    const tail = tailRef.current;
    const rings = ringRef.current;
    if (!pick || !tail || !rings || reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const html = document.documentElement;
    const points = Array.from({ length: POINTS }, () => ({ x: 0, y: 0 }));
    let x = 0;
    let y = 0;
    let tilt = 0;
    let press = 0;
    let shown = false;
    let raf = 0;

    const frame = () => {
      raf = 0;
      const speed = x - points[1].x;
      const goal = Math.max(-38, Math.min(38, speed * 0.7));
      tilt += (goal - tilt) * 0.2;
      press *= 0.82;
      points[0].x = x;
      points[0].y = y;
      let rest = Math.abs(goal - tilt) + press;
      for (let i = 1; i < POINTS; i++) {
        const p = points[i];
        const before = points[i - 1];
        const dx = before.x - p.x;
        const dy = before.y - p.y;
        p.x += dx * 0.42;
        p.y += dy * 0.42;
        rest += Math.abs(dx) + Math.abs(dy);
      }
      pick.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt - 24}deg) scale(${1 - press * 0.25})`;
      let d = `M${points[0].x} ${points[0].y}`;
      for (let i = 1; i < POINTS - 1; i++) {
        const p = points[i];
        const n = points[i + 1];
        d += `Q${p.x} ${p.y} ${(p.x + n.x) / 2} ${(p.y + n.y) / 2}`;
      }
      tail.setAttribute("d", d);
      if (rest > 0.4) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (!shown) {
        shown = true;
        for (const p of points) {
          p.x = x;
          p.y = y;
        }
        html.classList.add("pick-cursor");
      }
      const target = event.target instanceof Element ? event.target : null;
      pick.dataset.over = target?.closest("input, textarea")
        ? "text"
        : target?.closest("a, button, label")
          ? "link"
          : "";
      wake();
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      press = 1;
      wake();
      const ring = document.createElement("span");
      ring.style.left = `${event.clientX}px`;
      ring.style.top = `${event.clientY}px`;
      ring.addEventListener("animationend", () => ring.remove());
      rings.append(ring);
    };
    const onLeave = () => {
      shown = false;
      html.classList.remove("pick-cursor");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      html.classList.remove("pick-cursor");
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div className="cursor-layer" aria-hidden="true">
      <svg className="cursor-tail">
        <path ref={tailRef} />
      </svg>
      <div ref={ringRef} className="cursor-rings" />
      <div ref={pickRef} className="cursor-pick">
        <svg viewBox="-4 -4 72 72">
          <path d={PICK_PATH} />
        </svg>
      </div>
    </div>
  );
}
