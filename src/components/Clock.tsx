"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

let cached = "--:--";

function subscribe(onChange: () => void) {
  const tick = () => {
    const next = formatter.format(new Date());
    if (next !== cached) {
      cached = next;
      onChange();
    }
  };
  tick();
  const id = window.setInterval(tick, 1000);
  return () => window.clearInterval(id);
}

function getSnapshot() {
  return cached;
}

function getServerSnapshot() {
  return "--:--";
}

export function Clock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <span className="tabular-nums">{time} IST</span>
  );
}
