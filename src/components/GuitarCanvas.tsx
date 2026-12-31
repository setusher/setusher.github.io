"use client";

import { useEffect, useRef } from "react";
import { CHORDS, STRING_COUNT, guitarStore, onPluck, pluck } from "@/lib/guitar";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const COLOR = {
  board: "#3b231b",
  binding: "#f5ead6",
  fret: "#b7a58c",
  body: "#e8962e",
  guard: "#a8281f",
  dark: "#17100d",
  dot: "#f2a93b",
  wound: "#cfa15f",
  plain: "#efe7d8",
};
/** Low E to high E. */
const GAUGE = [3.4, 2.9, 2.4, 1.9, 1.5, 1.2];
const SINGLE_INLAYS = [3, 5, 7, 9, 15, 17, 19];

type Geometry = ReturnType<typeof measure>;

function measure(width: number, height: number) {
  const phone = width < 720;
  const nut = phone ? 16 : width * 0.035;
  const scale = phone ? Math.max(width * 1.2, 440) : width * 0.9;
  const board = Math.min(height * 0.6, phone ? 170 : 230);
  const mid = height * 0.5;
  const gap = (board * 0.8) / (STRING_COUNT - 1);
  const fret = (n: number) => nut + scale * (1 - 2 ** (-n / 12));
  const boardEnd = fret(20);
  const hole = Math.min(board * 0.6, scale * 0.1);
  return {
    width,
    height,
    nut,
    board,
    mid,
    gap,
    fret,
    boardEnd,
    hole,
    holeX: boardEnd + hole * 0.86,
    bridge: nut + scale,
    stringY: (i: number) => mid + ((STRING_COUNT - 1) / 2 - i) * gap,
  };
}

function disc(c: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

/** Everything that never moves: body, sound hole, fretboard, bridge. */
function paintInstrument(c: CanvasRenderingContext2D, g: Geometry) {
  const top = g.mid - g.board / 2;
  const bottom = g.mid + g.board / 2;
  const joint = g.fret(14);
  const reach = g.width * 1.2;

  // Body: two shoulders curving away from the neck joint.
  const shoulder = (g.bridge - g.nut) * 0.17;
  c.beginPath();
  c.moveTo(joint, g.mid);
  c.lineTo(joint, top);
  c.bezierCurveTo(joint, top - g.height * 0.22, joint + shoulder * 0.4, -6, joint + shoulder, -14);
  c.lineTo(reach, -14);
  c.lineTo(reach, g.height + 14);
  c.lineTo(joint + shoulder, g.height + 14);
  c.bezierCurveTo(joint + shoulder * 0.4, g.height + 6, joint, bottom + g.height * 0.22, joint, bottom);
  c.closePath();
  c.fillStyle = COLOR.body;
  c.fill();
  c.lineWidth = 12;
  c.strokeStyle = COLOR.guard;
  c.stroke();
  c.lineWidth = 6;
  c.strokeStyle = COLOR.binding;
  c.stroke();

  // Pickguard, then sound hole with its rosette.
  const gx = g.holeX;
  const h = g.hole;
  c.beginPath();
  c.moveTo(gx - h * 0.9, g.mid + h * 0.8);
  c.bezierCurveTo(gx - h * 1.2, g.mid + h * 2.1, gx + h * 0.6, g.mid + h * 2.6, gx + h * 2.1, g.mid + h * 2.05);
  c.bezierCurveTo(gx + h * 2.5, g.mid + h * 1.8, gx + h * 1.7, g.mid + h * 1.1, gx + h * 1.2, g.mid + h * 0.4);
  c.closePath();
  c.fillStyle = COLOR.guard;
  c.fill();
  disc(c, gx, g.mid, h * 1.27, COLOR.binding);
  disc(c, gx, g.mid, h * 1.21, COLOR.guard);
  disc(c, gx, g.mid, h * 1.1, COLOR.binding);
  disc(c, gx, g.mid, h * 1.05, COLOR.body);
  disc(c, gx, g.mid, h, COLOR.dark);

  // Fretboard
  c.fillStyle = COLOR.board;
  c.fillRect(0, top, g.boardEnd, g.board);
  c.fillStyle = COLOR.binding;
  c.fillRect(0, top, g.boardEnd, 3);
  c.fillRect(0, bottom - 3, g.boardEnd, 3);
  c.fillStyle = COLOR.fret;
  for (let n = 1; n <= 20; n++) c.fillRect(g.fret(n) - 1.5, top + 3, 3, g.board - 6);
  c.fillStyle = COLOR.binding;
  c.fillRect(g.nut - 7, top, 7, g.board);

  const between = (n: number) => (g.fret(n - 1) + g.fret(n)) / 2;
  const inlay = Math.min(g.gap * 0.24, 9);
  for (const n of SINGLE_INLAYS) disc(c, between(n), g.mid, inlay, COLOR.binding);
  disc(c, between(12), g.mid - g.gap, inlay, COLOR.binding);
  disc(c, between(12), g.mid + g.gap, inlay, COLOR.binding);

  // Bridge
  const bh = g.board * 1.4;
  c.fillStyle = COLOR.board;
  c.beginPath();
  c.roundRect(g.bridge - 10, g.mid - bh / 2, 46, bh, 10);
  c.fill();
  c.fillStyle = COLOR.binding;
  c.fillRect(g.bridge - 3, g.mid - g.board * 0.46, 5, g.board * 0.92);
  for (let i = 0; i < STRING_COUNT; i++) disc(c, g.bridge + 20, g.stringY(i), 5, COLOR.binding);
}

export function GuitarCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const c = canvas?.getContext("2d");
    const still = document.createElement("canvas");
    const stillContext = still.getContext("2d");
    if (!wrap || !canvas || !c || !stillContext) return;

    let geometry = measure(1, 1);
    let ratio = 1;
    let raf = 0;
    let last = 0;
    const energy = new Array<number>(STRING_COUNT).fill(0);
    const phase = new Array<number>(STRING_COUNT).fill(0);
    // Fingertips glide between chords. Fret 0 = lifted off.
    const fingers = CHORDS[guitarStore.get().chord].map((fret) => ({ at: Math.max(0, fret), size: fret > 0 ? 1 : 0 }));

    const draw = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      const g = geometry;
      const chord = CHORDS[guitarStore.get().chord];
      let moving = false;

      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.drawImage(still, 0, 0);
      c.setTransform(ratio, 0, 0, ratio, 0, 0);

      for (let i = 0; i < STRING_COUNT; i++) {
        const y = g.stringY(i);
        const fret = chord[i];
        const start = fret > 0 ? g.fret(fret) : g.nut;
        energy[i] *= Math.exp(-dt * (1.5 + i * 0.25));
        if (energy[i] < 0.02) energy[i] = 0;
        else moving = true;
        phase[i] += dt * (70 + i * 16);
        const bend = energy[i] * g.gap * 0.62;
        const swing = Math.sin(phase[i]) * bend * 2;
        const middle = (start + g.bridge) / 2;

        const line = (offset: number, shift: number) => {
          c.beginPath();
          c.moveTo(0, y + shift);
          c.lineTo(start, y + shift);
          c.quadraticCurveTo(middle, y + offset + shift, g.bridge, y + shift);
          c.lineTo(g.bridge + 20, y + shift);
          c.stroke();
        };
        c.lineWidth = GAUGE[i];
        c.strokeStyle = "rgba(23,16,13,0.45)";
        line(swing, 5);
        c.strokeStyle = i < 4 ? COLOR.wound : COLOR.plain;
        if (bend > 0.6) {
          c.globalAlpha = 0.35;
          line(bend * 2, 0);
          line(-bend * 2, 0);
          c.globalAlpha = 1;
        }
        line(swing, 0);

        const finger = fingers[i];
        const targetSize = fret > 0 ? 1 : 0;
        const ease = reduce ? 1 : 1 - Math.exp(-dt * 16);
        if (fret > 0) finger.at = finger.size < 0.05 ? fret : finger.at + (fret - finger.at) * ease;
        finger.size += (targetSize - finger.size) * ease;
        if (Math.abs(targetSize - finger.size) > 0.01 || (fret > 0 && Math.abs(fret - finger.at) > 0.01)) moving = true;
        if (finger.size > 0.02) {
          const x = g.fret(finger.at - 1) * 0.4 + g.fret(finger.at) * 0.6;
          disc(c, x, y, g.gap * 0.4 * finger.size, COLOR.dot);
        }
      }
      if (moving) raf = requestAnimationFrame(draw);
      else last = 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      if (width < 1 || height < 1) return;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      geometry = measure(width, height);
      for (const el of [canvas, still]) {
        el.width = Math.round(width * ratio);
        el.height = Math.round(height * ratio);
      }
      stillContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      paintInstrument(stillContext, geometry);
      wake();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);

    const offPluck = onPluck((string, velocity) => {
      if (!reduce) energy[string] = Math.min(1, energy[string] * 0.3 + velocity);
      wake();
    });
    const offStore = guitarStore.subscribe(wake);

    // Crossing a string plucks it, the way a pick does.
    let from: number | null = null;
    const local = (event: PointerEvent) => event.clientY - wrap.getBoundingClientRect().top;
    const onMove = (event: PointerEvent) => {
      const y = local(event);
      if (from !== null) {
        const speed = Math.min(1, 0.3 + Math.abs(y - from) / 40);
        const low = Math.min(from, y);
        const high = Math.max(from, y);
        for (let i = 0; i < STRING_COUNT; i++) {
          const at = geometry.stringY(i);
          if (at > low && at <= high) pluck(i, speed);
        }
      }
      from = y;
    };
    const onDown = (event: PointerEvent) => {
      const y = local(event);
      from = y;
      const nearest = Math.round((STRING_COUNT - 1) / 2 - (y - geometry.mid) / geometry.gap);
      if (nearest >= 0 && nearest < STRING_COUNT) pluck(nearest, 0.8);
    };
    const onLeave = () => {
      from = null;
    };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      observer.disconnect();
      offPluck();
      offStore();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div ref={wrapRef} className="absolute inset-0 select-none" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
