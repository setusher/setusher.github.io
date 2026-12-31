"use client";

import { AnimateIcon } from "@animate-ui/react/icons";
import { VolumeHighIcon } from "@/components/animate-ui/icons/hugeicons/volume-high";
import { VolumeOffIcon } from "@/components/animate-ui/icons/hugeicons/volume-off";
import { ui } from "@/lib/content";
import { setSound, stopTune, strum } from "@/lib/guitar";
import { useGuitar } from "@/lib/useGuitar";

export function SoundToggle() {
  const { sound } = useGuitar();
  return (
    <AnimateIcon asChild animateOnHover>
      <button
        type="button"
        aria-label={sound ? ui.soundOff : ui.soundOn}
        className="nav-pill needs-js flex h-11 w-11 items-center justify-center text-paper hover:text-rasp"
        onClick={() => {
          if (sound) {
            stopTune();
            setSound(false);
          } else {
            setSound(true);
            strum();
          }
        }}
      >
        {sound ? <VolumeHighIcon size={20} /> : <VolumeOffIcon size={20} />}
      </button>
    </AnimateIcon>
  );
}
