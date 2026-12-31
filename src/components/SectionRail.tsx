"use client";

import { rail, ui } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";

export function SectionRail() {
  const active = useActiveSection();
  return (
    <nav aria-label={ui.railLabel} className="rail">
      {rail.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="rail-item"
          aria-current={active === item.id ? "true" : undefined}
        >
          <span className="rail-label">{item.label}</span>
          <span className="rail-tick" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
