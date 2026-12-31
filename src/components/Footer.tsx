import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line py-6">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[13px] text-muted">
        <p>{footer.copyright}</p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-paper transition-colors hover:text-rasp"
        >
          {footer.backToTop}
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
