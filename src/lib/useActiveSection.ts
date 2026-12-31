"use client";

import { useSyncExternalStore } from "react";

const IDS = ["top", "about", "what", "work", "experience", "skills", "contact"];

const listeners = new Set<() => void>();
let currentId = "top";
let started = false;
let raf = 0;

function compute() {
  const line = window.innerHeight * 0.35;
  let found = "top";
  for (const id of IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= line) found = id;
  }
  return found;
}

function update() {
  raf = 0;
  const next = compute();
  if (next !== currentId) {
    currentId = next;
    listeners.forEach((listener) => listener());
  }
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(update);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started) {
    started = true;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      started = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}

function getSnapshot() {
  return currentId;
}

function getServerSnapshot() {
  return "top";
}

export function useActiveSection() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
