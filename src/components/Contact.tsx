import { contact, site } from "@/lib/content";
import { CopyEmail } from "./CopyEmail";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { Section } from "./Section";
import { SplitText } from "./SplitText";

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <h2 id="contact-title" className="h2 h2-xl">
        <SplitText text={contact.heading} className="block" stagger={25} />
      </h2>

      <p
        className="mt-[clamp(20px,2.5vw,36px)] max-w-[40rem] text-[17px] leading-relaxed text-muted"
        data-reveal
      >
        {contact.line}
      </p>

      <div className="mt-[clamp(28px,3.5vw,48px)]" data-reveal>
        <a href={`mailto:${site.email}`} className="email-link" aria-label={site.email}>
          <SplitText
            text={site.email}
            mode="ripple"
            trigger="none"
            srOnly={false}
            letterClassName="ripple-letter"
          />
        </a>
      </div>

      <div className="mt-[clamp(24px,3vw,40px)] flex flex-wrap items-center gap-x-8 gap-y-4" data-reveal>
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
