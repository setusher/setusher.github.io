"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site, ui } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";

export function TopBar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusables = Array.from(
      overlay.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    );
    focusables[0]?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      if (event.shiftKey) {
        if (current === first || !overlay.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="topbar-fade pointer-events-none absolute inset-x-0 top-0 h-[120px]" aria-hidden="true" />
        <div className="wrap relative flex h-[var(--topbar-h)] items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 text-paper">
            <span
              className="display flex h-9 w-9 items-center justify-center rounded-full border border-line bg-ink text-[13px] tracking-[-0.02em] text-rasp"
              aria-hidden="true"
            >
              {site.initials}
            </span>
            <span className="text-[15px] font-medium tracking-[-0.01em]">{site.name}</span>
          </a>

          <nav aria-label={ui.navLabel} className="nav-pill hidden items-center p-1 lg:flex">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-link"
                aria-current={active === item.id ? "true" : undefined}
              >
                <span>
                  {active === item.id ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-rasp" aria-hidden="true" />
                  ) : null}
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            aria-label={open ? ui.menuClose : ui.menuOpen}
            onClick={() => setOpen((value) => !value)}
            className="nav-pill flex h-10 w-10 items-center justify-center lg:hidden"
          >
            <span aria-hidden="true">
              <span className={`menu-line ${open ? "is-open" : ""}`} />
              <span className={`menu-line ${open ? "is-open" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label={ui.menuLabel}
          className="fixed inset-0 z-[60] flex flex-col bg-ink lg:hidden"
        >
          <div className="wrap flex h-[var(--topbar-h)] shrink-0 items-center justify-between">
            <span className="flex items-center gap-3 text-paper">
              <span
                className="display flex h-9 w-9 items-center justify-center rounded-full border border-line bg-ink text-[13px] tracking-[-0.02em] text-rasp"
                aria-hidden="true"
              >
                {site.initials}
              </span>
              <span className="text-[15px] font-medium tracking-[-0.01em]">{site.name}</span>
            </span>
            <button
              type="button"
              aria-label={ui.menuClose}
              onClick={() => setOpen(false)}
              className="nav-pill flex h-10 w-10 items-center justify-center"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </button>
          </div>
          <nav aria-label={ui.navLabel} className="wrap flex flex-1 flex-col justify-center pb-16">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="display border-b border-line py-4 text-[clamp(2rem,8vw,3.25rem)] leading-none tracking-[-0.04em] text-paper transition-colors hover:text-rasp"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
