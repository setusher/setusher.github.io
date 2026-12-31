import type { CSSProperties } from "react";
import { experience, type Role } from "@/lib/content";
import { Section } from "./Section";

function RoleRow({
  role,
  compact = false,
  delay = 0,
}: {
  role: Role;
  compact?: boolean;
  delay?: number;
}) {
  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className="grid gap-5 border-t border-line py-10 md:grid-cols-[150px_minmax(0,0.9fr)_minmax(0,1.35fr)] md:gap-8 lg:py-12"
    >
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
  return (
    <Section id="experience" labelledBy="experience-title">
      <h2 id="experience-title" className="h2" data-mask>
        <span data-mask-line>{experience.heading}</span>
      </h2>

      <div className="mt-12 border-b border-line lg:mt-20">
        {experience.jobs.map((job, i) => (
          <RoleRow key={job.org} role={job} delay={i * 60} />
        ))}
      </div>

      <div className="mt-16 border-y border-line bg-ink-2 px-5 py-9 sm:px-8 lg:mt-24 lg:px-10 lg:py-12">
        <h3 className="display text-[clamp(1.7rem,3vw,2.5rem)] leading-none tracking-[-0.04em] text-paper">
          {experience.campusHeading}
        </h3>
        <div className="mt-7 border-b border-line">
          {experience.campus.map((role, i) => (
            <RoleRow key={role.org} role={role} compact delay={i * 60} />
          ))}
        </div>

        <h3 className="display mt-12 text-[clamp(1.7rem,3vw,2.5rem)] leading-none tracking-[-0.04em] text-paper">
          {experience.awardsHeading}
        </h3>
        <ul className="mt-5 border-t border-line pt-5">
          {experience.awards.map((award) => (
            <li key={award} className="flex gap-3 py-2 text-[15px] leading-relaxed text-paper">
              <span className="mt-[0.7em] h-px w-3.5 shrink-0 bg-rasp" aria-hidden="true" />
              <span>{award}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
