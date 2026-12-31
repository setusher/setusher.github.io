"use client";

import { useSyncExternalStore } from "react";
import { guitarStore } from "./guitar";

export function useGuitar() {
  return useSyncExternalStore(guitarStore.subscribe, guitarStore.get, guitarStore.getServer);
}
