import type { CSSProperties } from "react";
import { site, work } from "@/lib/content";
import { ArrowIcon, GitHubIcon } from "./icons";
import { ProjectDiagram } from "./Diagrams";
import { Section } from "./Section";
import { Shiny } from "./Shiny";

export function Work() {
  return (
    <Section id="work" labelledBy="work-title">
      <h2 id="work-title" className="h2" data-mask>
        <span data-mask-line>
          <Shiny text={work.heading} />
        </span>
      </h2>

      <div className="mt-[clamp(28px,3.5vw,48px)]">
        {work.projects.map((project, index) => (
          <article
            key={project.name}
            data-reveal
            style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
            className="project-row group relative grid gap-10 border-t border-line py-[clamp(28px,3vw,44px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14"
          >
            <span
              className="project-fill pointer-events-none absolute left-0 top-[-1px] h-px w-full origin-left bg-rasp"
              aria-hidden="true"
            />
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="project-name display text-[clamp(2.6rem,6vw,5rem)] leading-[1.08] text-paper">
                  {project.live || project.github ? (
                    /* The link's ::after covers the whole row, so the row is clickable. */
                    <a
                      href={project.live ?? project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center gap-3 after:absolute after:inset-0"
                    >
                      <span className="project-label">{project.name}</span>
                      <span className="project-arrow inline-flex text-rasp" aria-hidden="true">
                        <ArrowIcon className="h-[0.5em] w-[0.5em]" />
                      </span>
                    </a>
                  ) : (
                    <span className="project-label block">{project.name}</span>
                  )}
                </h3>
                <p className="mono text-muted">{project.period}</p>
              </div>

              <p className="mt-5 max-w-[40rem] text-[clamp(1.1rem,1.7vw,1.4rem)] leading-snug text-paper">
                {project.summary}
              </p>

              <ul className="mt-8 max-w-[42rem] space-y-4">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                    <span className="mt-[0.65em] h-px w-3.5 shrink-0 bg-rasp" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mono mt-8 text-muted">{project.stack.join(", ")}</p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-[14px]">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="relative z-10 inline-flex items-center gap-2 text-paper underline decoration-line underline-offset-4 transition-colors hover:text-rasp hover:decoration-rasp"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    {work.githubLabel}
                  </a>
                ) : null}
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="relative z-10 inline-flex items-center gap-2 text-paper underline decoration-line underline-offset-4 transition-colors hover:text-rasp hover:decoration-rasp"
                  >
                    {work.liveLabel}
                    <ArrowIcon className="h-3 w-3" />
                  </a>
                ) : null}
                {project.privateNote ? (
                  <span className="mono text-muted">{project.privateNote}</span>
                ) : null}
              </div>
            </div>

            <div className="flex items-center lg:justify-end">
              <ProjectDiagram kind={project.diagram} />
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-end border-t border-line pt-[clamp(24px,3vw,40px)]">
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer noopener"
          className="display inline-flex items-center gap-2 text-[clamp(1.25rem,2vw,1.75rem)] text-paper transition-colors hover:text-rasp"
        >
          {work.moreGithub}
          <ArrowIcon className="h-4 w-4" />
        </a>
      </div>
    </Section>
  );
}
