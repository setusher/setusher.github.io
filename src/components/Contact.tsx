import type { CSSProperties } from "react";
import { contact, site } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { Section } from "./Section";
import { SplitText } from "./SplitText";

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title" className="field-amber">
      <h2 id="contact-title" className="h2 h2-xl">
        <SplitText text={contact.heading} className="block" stagger={25} />
      </h2>

      <p className="contact-line" data-reveal>
        {contact.line}
      </p>

      <div className="contact-grid">
        <div className="contact-left" data-reveal>
          <a href={`mailto:${site.email}`} className="email-link contact-email" aria-label={site.email}>
            <SplitText
              text={site.email}
              mode="ripple"
              trigger="none"
              srOnly={false}
              letterClassName="ripple-letter"
            />
          </a>

          <div className="contact-links">
            <CopyEmail email={site.email} label={contact.copyLabel} copiedLabel={contact.copiedLabel} />
            <ul className="contact-social-list">
              {contact.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="contact-social"
                  >
                    {link.label === "GitHub" ? <GitHubIcon /> : <LinkedInIcon />}
                    {link.label}
                    <ArrowIcon className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="contact-right"
          data-reveal
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
