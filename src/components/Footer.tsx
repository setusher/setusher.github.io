"use client";

import { AnimateIcon } from "@animate-ui/react/icons";
import { contact, footer, nav, site, work } from "@/lib/content";
import { ArrowUp01Icon } from "./animate-ui/icons/hugeicons/arrow-up-01";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Footer() {
  const projects = work.projects.filter((project) => Boolean(project.live || project.github));

  return (
    <footer className="site-footer field-amber">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="display footer-name">{site.name}</p>
            <p className="footer-location">{site.location}</p>
          </div>

          <nav className="footer-col" aria-labelledby="footer-page">
            <h2 id="footer-page" className="footer-heading">
              {footer.siteHeading}
            </h2>
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2 className="footer-heading">{footer.projectsHeading}</h2>
            <ul>
              {projects.map((project) => {
                const href = project.live ?? project.github;
                if (!href) return null;
                return (
                  <li key={project.name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="footer-link"
                    >
                      {project.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">{footer.elsewhereHeading}</h2>
            <ul>
              {contact.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="footer-link"
                  >
                    {link.label === "GitHub" ? (
                      <GitHubIcon className="h-4 w-4" />
                    ) : (
                      <LinkedInIcon className="h-4 w-4" />
                    )}
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="footer-link">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{footer.copyright}</p>
          <p>{footer.builtWith}</p>
          <AnimateIcon asChild animateOnHover>
            <a href="#top" className="footer-top">
              {footer.backToTop}
              <ArrowUp01Icon size={16} />
            </a>
          </AnimateIcon>
        </div>
      </div>
    </footer>
  );
}
