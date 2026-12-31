"use client";

import { AnimateIcon } from "@animate-ui/react/icons";
import { PauseIcon } from "@/components/animate-ui/icons/hugeicons/pause";
import { PlayIcon } from "@/components/animate-ui/icons/hugeicons/play";
import { hero } from "@/lib/content";
import { CHORD_NAMES, startTune, stopTune, strum } from "@/lib/guitar";
import { useGuitar } from "@/lib/useGuitar";

export function GuitarControls() {
  const { chord, playing } = useGuitar();
  return (
    <div className="needs-js flex flex-wrap items-center gap-x-5 gap-y-3">
      <div role="group" aria-label={hero.guitarLabel} className="flex flex-wrap gap-1.5">
        {CHORD_NAMES.map((name) => (
          <button
            key={name}
            type="button"
            className="chord"
            aria-pressed={chord === name}
            onClick={() => {
              stopTune();
              strum(name);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <AnimateIcon asChild animateOnHover>
        <button type="button" className="text-btn" onClick={() => (playing ? stopTune() : startTune())}>
          {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
          {playing ? hero.stop : hero.play}
        </button>
      </AnimateIcon>
      <p className="hidden text-[15px] text-muted xl:block">{hero.guitarHint}</p>
    </div>
  );
}
