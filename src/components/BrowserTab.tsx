"use client";

import { useEffect } from "react";
import { site } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";
import { INITIALS_PATH, PICK_PATH } from "./Logo";

/** One pick colour per section, shown in the browser tab. */
const COLORS: Record<string, string> = {
  top: "#f2a93b",
  about: "#f2a93b",
  what: "#e4572e",
  work: "#2a9d8f",
  experience: "#f2b134",
  skills: "#a78bfa",
  contact: "#e8962e",
};

export function BrowserTab() {
  const active = useActiveSection();

  useEffect(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${COLORS[active] ?? COLORS.top}" d="${PICK_PATH}"/><path fill="#17100d" d="${INITIALS_PATH}"/></svg>`;
    const href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]').forEach((link) => (link.href = href));
  }, [active]);

  useEffect(() => {
    const onChange = () => {
      document.title = document.hidden ? site.awayTitle : site.title;
    };
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return null;
}
