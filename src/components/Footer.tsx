import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line pb-8 pt-10">
      <div className="wrap">
        <svg
          viewBox="0 0 1000 200"
          className="footer-wordmark display text-paper"
          aria-hidden="true"
        >
          <text
            x="0"
            y="178"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="240"
            fill="currentColor"
          >
            {footer.wordmark}
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] text-muted">
          <p>{footer.copyright}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-paper transition-colors hover:text-rasp"
          >
            {footer.backToTop}
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
