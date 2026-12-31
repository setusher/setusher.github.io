"use client";

import { useEffect, useRef } from "react";

const LANES = 6;
const GATE_LABELS = ["build", "test", "signal", "release"];
const GATE_X = [0.26, 0.44, 0.62, 0.8];
const SIGNAL_GATE = 2;
const RELEASE_GATE = 3;
const SPAWN_EVERY = 0.28;
const GATE_TOP = 32;
const GATE_BOTTOM_PAD = 10;
const LABEL_BASELINE = 20;
const DOT_RADIUS = 3.2;
const TRAIL_LENGTH = 0.05;
const PREWARM_SECONDS = 16;
const INTRO_TOTAL = 1.25;
const BEND_MAX = 14;
const BEND_RANGE = 110;
const BEND_SIGMA = 0.12;

type DotState = "run" | "blocked" | "fall";

type Dot = {
  lane: number;
  x: number;
  speed: number;
  state: DotState;
  timer: number;
  yOff: number;
  vy: number;
  alpha: number;
  passes: boolean;
};

type Ring = {
  lane: number;
  x: number;
  t: number;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp01(value: number) {
  return Math.min(Math.max(value, 0), 1);
}

export function PipelineCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    let inView = true;
    let tabVisible = !document.hidden;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerInCanvas = false;
    let lastTime = 0;
    let spawnAcc = 0;
    let primed = false;
    let cancelled = false;
    let introElapsed = reduce.matches ? INTRO_TOTAL : 0;

    // Resolve the real Geist Mono family from a probe using the .mono class; canvas cannot read CSS vars.
    let monoFamily = 'ui-monospace, "SFMono-Regular", Menlo, monospace';
    const probe = document.createElement("span");
    probe.className = "mono";
    probe.textContent = "M";
    probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;left:-9999px;top:0";
    document.body.appendChild(probe);
    const resolved = getComputedStyle(probe).fontFamily;
    if (resolved) monoFamily = resolved;
    probe.remove();

    const rng = mulberry32(0x5eed1234);
    const dots: Dot[] = [];
    const rings: Ring[] = [];
    const gateFlash = new Array<number>(GATE_X.length).fill(0);
    const bend = new Array<number>(LANES).fill(0);
    const bendVel = new Array<number>(LANES).fill(0);

    const ease = (t: number) => {
      const c = clamp01(t);
      return c * c * (3 - 2 * c);
    };

    // Lanes start spread over the full height at the left edge and ease into a tight bundle at release.
    const baseLaneY = (lane: number, x: number) => {
      const edge = LANES <= 1 ? 0 : lane / (LANES - 1);
      const padY = 12;
      const leftY = padY + (height - padY * 2) * edge;
      const centre = height * 0.5;
      const bundleSpread = Math.min(44, height * 0.14);
      const bundleY = centre - bundleSpread / 2 + bundleSpread * edge;
      return leftY + (bundleY - leftY) * ease(x / GATE_X[RELEASE_GATE]);
    };

    const laneY = (lane: number, x: number) => {
      const base = baseLaneY(lane, x);
      const off = bend[lane];
      if (!off || !pointerInCanvas || width === 0) return base;
      const pxNorm = pointerX / width;
      const d = (x - pxNorm) / BEND_SIGMA;
      return base + off * Math.exp(-d * d);
    };

    const rgbFor = (x: number, state: DotState): [number, number, number] => {
      if (state === "blocked" || state === "fall") return [255, 77, 125];
      if (x > GATE_X[RELEASE_GATE]) return [79, 216, 196];
      return [244, 240, 238];
    };

    const drawBase = () => {
      ctx.clearRect(0, 0, width, height);

      const intro = reduce.matches ? INTRO_TOTAL : introElapsed;
      const laneProgress = clamp01(intro / 0.75);

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(244, 240, 238, 0.22)";
      const samples = 64;
      if (laneProgress > 0) {
        const count = Math.max(1, Math.round(samples * laneProgress));
        for (let lane = 0; lane < LANES; lane++) {
          ctx.beginPath();
          for (let s = 0; s <= count; s++) {
            const x = (s / count) * laneProgress;
            const y = laneY(lane, x);
            if (s === 0) ctx.moveTo(0, y);
            else ctx.lineTo(x * width, y);
          }
          ctx.stroke();
        }
      }

      const gateBottom = height - GATE_BOTTOM_PAD;
      ctx.font = `12px ${monoFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";

      for (let i = 0; i < GATE_X.length; i++) {
        const gx = GATE_X[i] * width;
        const flash = gateFlash[i] ?? 0;
        const near =
          pointerInCanvas &&
          Math.abs(pointerX - gx) < 42 &&
          pointerY > GATE_TOP - 12 &&
          pointerY < gateBottom + 12;

        const gateProgress = clamp01((intro - (0.28 + i * 0.1)) / 0.45);
        if (gateProgress > 0) {
          ctx.beginPath();
          ctx.moveTo(gx, GATE_TOP);
          ctx.lineTo(gx, GATE_TOP + (gateBottom - GATE_TOP) * gateProgress);
          if (flash > 0) {
            ctx.lineWidth = 1 + flash * 1.6;
            ctx.strokeStyle = `rgba(255, 77, 125, ${0.45 + 0.55 * flash})`;
          } else if (near) {
            ctx.lineWidth = 1.8;
            ctx.strokeStyle = "rgba(244, 240, 238, 0.9)";
          } else {
            ctx.lineWidth = 1;
            ctx.strokeStyle = "rgba(244, 240, 238, 0.4)";
          }
          ctx.stroke();
        }

        const labelAlpha = clamp01((intro - (0.72 + i * 0.07)) / 0.3);
        if (labelAlpha > 0) {
          if (near || flash > 0.2) ctx.fillStyle = `rgba(244, 240, 238, ${labelAlpha})`;
          else ctx.fillStyle = `rgba(163, 157, 166, ${0.95 * labelAlpha})`;
          ctx.fillText(GATE_LABELS[i], gx, LABEL_BASELINE);
        }
      }
    };

    const drawDot = (lane: number, x: number, yOff: number, alpha: number, state: DotState) => {
      const rgb = rgbFor(x, state);
      const color = (a: number) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
      const px = x * width;
      const py = laneY(lane, Math.min(x, 1)) + yOff;

      if (state === "run") {
        const x0 = Math.max(0, x - TRAIL_LENGTH);
        const trailStartX = x0 * width;
        const trailStartY = laneY(lane, x0);
        const grad = ctx.createLinearGradient(trailStartX, trailStartY, px, py);
        grad.addColorStop(0, color(0));
        grad.addColorStop(1, color(0.34 * alpha));
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(trailStartX, trailStartY);
        ctx.lineTo(px, py);
        ctx.stroke();
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = color(1);
      ctx.beginPath();
      ctx.arc(px, py, DOT_RADIUS, 0, Math.PI * 2);
      ctx.fill();

      if (state === "blocked") {
        ctx.strokeStyle = color(0.95);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(px, py - 8);
        ctx.lineTo(px, py - 15);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const draw = () => {
      if (width === 0 || height === 0) return;
      drawBase();
      // During the intro, changes only appear on lanes that have been drawn.
      const drawnTo = reduce.matches ? 2 : introElapsed >= 0.75 ? 2 : introElapsed / 0.75;
      for (const d of dots) {
        if (d.x <= drawnTo) drawDot(d.lane, d.x, d.yOff, d.alpha, d.state);
      }
      for (const ring of rings) {
        if (ring.x > drawnTo) continue;
        const y = laneY(ring.lane, ring.x);
        const life = clamp01(ring.t / 0.55);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = `rgba(79, 216, 196, ${0.85 * (1 - life)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(ring.x * width, y, 5 + life * 30, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const spawnDot = () => {
      if (dots.length >= 90) return;
      dots.push({
        lane: Math.floor(rng() * LANES),
        x: -0.02,
        speed: 0.11 + rng() * 0.05,
        state: "run",
        timer: 0,
        yOff: 0,
        vy: 0,
        alpha: 1,
        passes: rng() > 0.2,
      });
    };

    const step = (dt: number, simHeight: number, trackFx: boolean) => {
      spawnAcc += dt;
      if (spawnAcc >= SPAWN_EVERY) {
        spawnAcc %= SPAWN_EVERY;
        spawnDot();
      }

      for (let i = rings.length - 1; i >= 0; i--) {
        rings[i].t += dt;
        if (rings[i].t > 0.55) rings.splice(i, 1);
      }

      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        if (d.state === "run") {
          const next = d.x + d.speed * dt;
          if (!d.passes && d.x < GATE_X[SIGNAL_GATE] && next >= GATE_X[SIGNAL_GATE]) {
            d.x = GATE_X[SIGNAL_GATE];
            d.state = "blocked";
            d.timer = 0;
            if (trackFx) gateFlash[SIGNAL_GATE] = 1;
          } else {
            if (
              trackFx &&
              d.x < GATE_X[RELEASE_GATE] &&
              next >= GATE_X[RELEASE_GATE]
            ) {
              rings.push({ lane: d.lane, x: GATE_X[RELEASE_GATE], t: 0 });
            }
            d.x = next;
          }
          if (d.x > 1.06) dots.splice(i, 1);
        } else if (d.state === "blocked") {
          d.timer += dt;
          if (d.timer > 1.3) {
            d.state = "fall";
            d.timer = 0;
            d.vy = 20;
          }
        } else {
          d.timer += dt;
          d.vy += 260 * dt;
          d.yOff += d.vy * dt;
          d.alpha = Math.max(0, 1 - d.timer * 1.1);
          if (d.alpha <= 0 || d.yOff > simHeight) dots.splice(i, 1);
        }
      }
    };

    const ensureCoverage = () => {
      const mids = [0.13, 0.35, 0.53, 0.71, 0.9];
      for (let s = 0; s < mids.length; s++) {
        const lo = s === 0 ? 0 : GATE_X[s - 1];
        const hi = s === mids.length - 1 ? 1.06 : GATE_X[s];
        const covered = dots.some((d) => d.state === "run" && d.x >= lo + 0.01 && d.x < hi);
        if (!covered) {
          dots.push({
            lane: s % LANES,
            x: mids[s],
            speed: 0.12 + (s % 3) * 0.01,
            state: "run",
            timer: 0,
            yOff: 0,
            vy: 0,
            alpha: 1,
            passes: s >= SIGNAL_GATE,
          });
        }
      }

      const released = dots.filter((d) => d.state === "run" && d.x > GATE_X[RELEASE_GATE]);
      if (released.length < 2) {
        for (let j = released.length; j < 2; j++) {
          dots.push({
            lane: (j + 1) % LANES,
            x: 0.88 + j * 0.05,
            speed: 0.13,
            state: "run",
            timer: 0,
            yOff: 0,
            vy: 0,
            alpha: 1,
            passes: true,
          });
        }
      }

      const blockedCount = dots.filter((d) => d.state === "blocked" || d.state === "fall").length;
      if (blockedCount < 1) {
        dots.push({
          lane: 2,
          x: GATE_X[SIGNAL_GATE],
          speed: 0.13,
          state: "blocked",
          timer: 0.05,
          yOff: 0,
          vy: 0,
          alpha: 1,
          passes: false,
        });
      }
      if (blockedCount < 2) {
        dots.push({
          lane: 3,
          x: GATE_X[SIGNAL_GATE],
          speed: 0.13,
          state: "fall",
          timer: 0.22,
          yOff: 22,
          vy: 160,
          alpha: 0.7,
          passes: false,
        });
      }
    };

    const prewarm = (simHeight: number) => {
      const steps = Math.round(PREWARM_SECONDS * 30);
      for (let i = 0; i < steps; i++) step(1 / 30, simHeight, false);
      ensureCoverage();
    };

    const updateBend = (dt: number) => {
      const active = pointerInCanvas && !reduce.matches && width > 0;
      const sdt = Math.min(dt, 0.033);
      for (let lane = 0; lane < LANES; lane++) {
        let target = 0;
        if (active) {
          const dy = pointerY - baseLaneY(lane, pointerX / width);
          const dist = Math.abs(dy);
          if (dist < BEND_RANGE) {
            const dir = dy >= 0 ? -1 : 1;
            target = dir * BEND_MAX * (1 - dist / BEND_RANGE);
          }
        }
        bendVel[lane] += ((target - bend[lane]) * 140 - bendVel[lane] * 18) * sdt;
        let next = bend[lane] + bendVel[lane] * sdt;
        if (next > BEND_MAX) {
          next = BEND_MAX;
          bendVel[lane] = 0;
        } else if (next < -BEND_MAX) {
          next = -BEND_MAX;
          bendVel[lane] = 0;
        }
        bend[lane] = next;
      }
    };

    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (introElapsed < INTRO_TOTAL) introElapsed = Math.min(INTRO_TOTAL, introElapsed + dt);
      updateBend(dt);
      for (let i = 0; i < gateFlash.length; i++) {
        gateFlash[i] = Math.max(0, gateFlash[i] - dt * 2.2);
      }
      step(dt, height || 600, true);
      draw();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const start = () => {
      if (running || reduce.matches || !inView || !tabVisible) return;
      running = true;
      lastTime = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      if (reduce.matches) {
        stop();
        introElapsed = INTRO_TOTAL;
        bend.fill(0);
        bendVel.fill(0);
        rings.length = 0;
        gateFlash.fill(0);
        draw();
      } else if (inView && tabVisible) {
        start();
      } else {
        stop();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!primed) {
        primed = true;
        prewarm(height || 600);
      }

      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      pointerInCanvas = true;
      if (reduce.matches) draw();
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      pointerInCanvas = false;
      if (reduce.matches) draw();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        pointerInCanvas = false;
      }
    };

    const onClick = (event: MouseEvent) => {
      if (reduce.matches || width === 0 || height === 0) return;
      const rect = canvas.getBoundingClientRect();
      const xNorm = clamp01((event.clientX - rect.left) / width);
      const y = event.clientY - rect.top;

      let bestLane = 0;
      let bestDist = Infinity;
      for (let lane = 0; lane < LANES; lane++) {
        const dist = Math.abs(y - laneY(lane, xNorm));
        if (dist < bestDist) {
          bestDist = dist;
          bestLane = lane;
        }
      }

      for (let j = 0; j < 3; j++) {
        const x = Math.max(0.01, Math.min(0.99, xNorm - j * 0.016));
        dots.push({
          lane: bestLane,
          x,
          speed: 0.125 + j * 0.012,
          state: "run",
          timer: 0,
          yOff: 0,
          vy: 0,
          alpha: 1,
          passes: x >= GATE_X[SIGNAL_GATE] ? true : rng() > 0.25,
        });
      }
    };

    const onVisibility = () => {
      tabVisible = !document.hidden;
      sync();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        sync();
      },
      { threshold: 0.05 },
    );
    viewObserver.observe(canvas);

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerup", onPointerUp, { passive: true });
    canvas.addEventListener("pointercancel", onPointerUp, { passive: true });
    canvas.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", sync);

    resize();
    sync();

    document.fonts.ready.then(() => {
      if (cancelled) return;
      draw();
    });

    return () => {
      cancelled = true;
      stop();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full touch-pan-y" />
    </div>
  );
}
