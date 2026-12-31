"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { experience, type Award, type Role } from "@/lib/content";
import { useInView } from "@/lib/useInView";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { Section } from "./Section";

const MEDAL_COLOR: Record<Award["medal"], string> = {
  silver: "#c9ccd3",
  bronze: "#c98a5a",
};

function Medal({ medal }: { medal: Award["medal"] }) {
  return (
    <span className="medal-perspective inline-block" aria-hidden="true">
      <svg viewBox="8 2 48 60" className="medal-coin h-24 w-[4.8rem]">
        <path d="M22 4 L32 17 L42 4 L39 22 L25 22 Z" fill="rgba(255,77,125,0.75)" />
        <circle cx="32" cy="38" r="22" fill={MEDAL_COLOR[medal]} />
        <circle cx="32" cy="38" r="22" fill="none" stroke="rgba(12,11,14,0.35)" strokeWidth="2" />
        <circle cx="32" cy="38" r="15" fill="none" stroke="rgba(12,11,14,0.22)" strokeWidth="1.5" />
        <circle cx="32" cy="38" r="8" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <path d="M32 29 L36.5 38 L32 47 L27.5 38 Z" fill="rgba(12,11,14,0.18)" />
      </svg>
    </span>
  );
}

function AwardCard({ award, index }: { award: Award; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true, threshold: 0.3 });
  const parts = ["border-line py-[clamp(24px,2.6vw,36px)]"];
  if (index > 0) parts.push("border-t md:border-t-0 md:border-l");
  if (index === 0) parts.push("pr-4 md:pr-8");
  else parts.push("pr-4 md:pl-8 md:pr-8");

  return (
    <div
      ref={ref}
      className={`${inView ? "award is-visible" : "award"} ${parts.join(" ")}`}
    >
      <Medal medal={award.medal} />
      <p className="mt-5 text-[14px] font-medium" style={{ color: MEDAL_COLOR[award.medal] }}>
        {award.medal === "bronze" ? "Bronze medal" : "Silver medal"}
      </p>
      <h4 className="display mt-2 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.05] tracking-[-0.03em] text-paper">
        {award.event}
      </h4>
      <p className="mt-2 max-w-[22rem] text-[14px] leading-snug text-muted">{award.detail}</p>
    </div>
  );
}

function RoleRow({
  role,
  compact = false,
  delay = 0,
  node = false,
}: {
  role: Role;
  compact?: boolean;
  delay?: number;
  node?: boolean;
}) {
  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={`relative grid gap-5 border-t border-line md:grid-cols-[176px_minmax(0,0.9fr)_minmax(0,1.35fr)] md:gap-x-8 md:pl-0 ${
        compact ? "py-[clamp(24px,2.5vw,36px)]" : "py-[clamp(28px,3vw,44px)]"
      } ${node ? "pl-5" : ""}`}
    >
      {node ? (
        <>
          <span
            data-node
            className="exp-node absolute left-0 top-[calc(clamp(28px,3vw,44px)+0.55rem)] h-2 w-2 -translate-x-1/2 rounded-full border border-line bg-ink md:hidden"
            aria-hidden="true"
          />
          <span
            data-node
            className="exp-node absolute left-[192px] top-[calc(clamp(28px,3vw,44px)+0.55rem)] hidden h-2 w-2 -translate-x-1/2 rounded-full border border-line bg-ink md:block"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className="mono text-muted">
        <p className="text-paper">{role.period}</p>
        <p className="mt-1">{role.place}</p>
      </div>
      <div>
        <h3
          className={
            compact
              ? "display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.02] tracking-[-0.04em] text-paper"
              : "display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-paper"
          }
        >
          {role.org}
        </h3>
        <p className="mt-3 text-[14px] leading-snug text-muted">{role.role}</p>
      </div>
      <ul className="space-y-4">
        {role.points.map((point) => (
          <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
            <span className="mt-[0.65em] h-px w-3.5 shrink-0 bg-rasp" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const fill = fillRef.current;
    const nodes = Array.from(list.querySelectorAll<HTMLElement>("[data-node]"));

    if (reduce) {
      if (fill) fill.style.transform = "scaleY(1)";
      for (const node of nodes) node.classList.add("is-lit");
      return;
    }

    let raf = 0;
    const paint = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      const progress = Math.min(Math.max((line - rect.top) / Math.max(rect.height, 1), 0), 1);
      if (fill) fill.style.transform = `scaleY(${progress})`;
      for (const node of nodes) {
        const nodeRect = node.getBoundingClientRect();
        node.classList.toggle("is-lit", nodeRect.top <= line);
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
  }, [reduce]);

  return (
    <Section id="experience" labelledBy="experience-title">
      <h2 id="experience-title" className="h2" data-mask>
        <span data-mask-line>{experience.heading}</span>
      </h2>

      <div
        ref={listRef}
        className="relative mt-[clamp(28px,3.5vw,48px)] border-b border-line"
      >
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-px bg-line md:hidden"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-[192px] top-0 hidden h-full w-px -translate-x-1/2 bg-line md:block"
          aria-hidden="true"
        >
          <div
            ref={fillRef}
            className="h-full w-full origin-top bg-rasp"
            style={{ transform: "scaleY(0)" }}
          />
        </div>

        {experience.jobs.map((job, i) => (
          <RoleRow key={job.org} role={job} delay={i * 60} node />
        ))}
      </div>

      <div className="mt-[clamp(28px,3vw,44px)] border-y border-line bg-ink-2 px-5 py-[clamp(28px,3vw,44px)] sm:px-8 lg:px-10">
        <h3 className="display text-[clamp(1.7rem,3vw,2.5rem)] leading-none tracking-[-0.04em] text-paper">
          {experience.campusHeading}
        </h3>
        <div className="mt-[clamp(18px,2vw,28px)] border-b border-line">
          {experience.campus.map((role, i) => (
            <RoleRow key={role.org} role={role} compact delay={i * 60} />
          ))}
        </div>
      </div>

      <div className="mt-[clamp(28px,3vw,44px)]">
        <h3 className="display text-[clamp(1.7rem,3vw,2.5rem)] leading-none tracking-[-0.04em] text-paper">
          {experience.awardsHeading}
        </h3>
        <div className="mt-[clamp(18px,2vw,28px)] grid border-y border-line md:grid-cols-3">
          {experience.awards.map((award, i) => (
            <AwardCard key={award.event} award={award} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
