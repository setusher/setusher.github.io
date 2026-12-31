import { contact, site } from "@/lib/content";
import { CopyEmail } from "./CopyEmail";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <h2 id="contact-title" className="h2 h2-xl" data-mask>
        <span data-mask-line>{contact.heading}</span>
      </h2>

      <p className="mt-6 max-w-[40rem] text-[17px] leading-relaxed text-muted" data-reveal>
        {contact.line}
      </p>

      <div className="mt-10 lg:mt-14" data-reveal>
        <a href={`mailto:${site.email}`} className="email-link">
          {site.email}
        </a>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" data-reveal>
        <CopyEmail email={site.email} label={contact.copyLabel} copiedLabel={contact.copiedLabel} />
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {contact.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[15px] text-paper transition-colors hover:text-rasp"
              >
                {link.label === "GitHub" ? <GitHubIcon /> : <LinkedInIcon />}
                {link.label}
                <ArrowIcon className="h-3 w-3 text-muted" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
