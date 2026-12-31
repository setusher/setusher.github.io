"use client";

/**
 * The guitar behind the page: a tiny Karplus-Strong synth plus an event bus,
 * so the canvas can move whichever string was played (by hand or by the tune).
 * Nothing makes a sound until the visitor turns sound on.
 */

/** Open strings, low E to high E, as MIDI notes. */
const OPEN = [40, 45, 50, 55, 59, 64];

export const STRING_COUNT = OPEN.length;

/** Frets per string, low E to high E. -1 = not played. */
export const CHORDS = {
  C: [-1, 3, 2, 0, 1, 0],
  G: [3, 2, 0, 0, 0, 3],
  Am: [-1, 0, 2, 2, 1, 0],
  F: [1, 3, 3, 2, 1, 1],
  Dm: [-1, -1, 0, 2, 3, 1],
  Em: [0, 2, 2, 0, 0, 0],
} as const satisfies Record<string, readonly number[]>;

export type ChordName = keyof typeof CHORDS;
export const CHORD_NAMES = Object.keys(CHORDS) as ChordName[];

type State = { sound: boolean; playing: boolean; chord: ChordName };
type PluckListener = (string: number, velocity: number) => void;

const SERVER_STATE: State = { sound: false, playing: false, chord: "C" };
let state: State = SERVER_STATE;
const stateListeners = new Set<() => void>();
const pluckListeners = new Set<PluckListener>();

function setState(patch: Partial<State>) {
  state = { ...state, ...patch };
  stateListeners.forEach((listener) => listener());
}

export const guitarStore = {
  subscribe(listener: () => void) {
    stateListeners.add(listener);
    return () => {
      stateListeners.delete(listener);
    };
  },
  get: () => state,
  getServer: () => SERVER_STATE,
};

export function onPluck(listener: PluckListener) {
  pluckListeners.add(listener);
  return () => {
    pluckListeners.delete(listener);
  };
}

/* ---------- Sound ---------- */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
const buffers = new Map<number, AudioBuffer>();
const ringing: (GainNode | null)[] = OPEN.map(() => null);

function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    const compressor = ctx.createDynamicsCompressor();
    // A small lift around 200 Hz stands in for the wooden body.
    const body = ctx.createBiquadFilter();
    body.type = "peaking";
    body.frequency.value = 200;
    body.gain.value = 5;
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(body).connect(compressor).connect(ctx.destination);
  }
  return ctx;
}

/** Karplus-Strong: a burst of noise fed round a delay line one period long. */
function stringBuffer(context: AudioContext, midi: number) {
  const cached = buffers.get(midi);
  if (cached) return cached;

  const rate = context.sampleRate;
  const period = rate / (440 * 2 ** ((midi - 69) / 12));
  const size = Math.floor(period - 0.5);
  const fraction = period - 0.5 - size;
  const buffer = context.createBuffer(1, Math.floor(rate * 2.6), rate);
  const out = buffer.getChannelData(0);

  const line = new Float32Array(size + 1);
  let smooth = 0;
  for (let i = 0; i <= size; i++) {
    smooth += (Math.random() * 2 - 1 - smooth) * 0.45;
    line[i] = smooth;
  }
  const pickAt = Math.max(1, Math.floor(size * 0.18));
  const burst = line.map((v, i) => v - line[(i + pickAt) % (size + 1)] * 0.8);

  const loss = midi < 50 ? 0.9975 : 0.9955;
  let index = 0;
  let previous = 0;
  for (let i = 0; i < out.length; i++) {
    const next = (index + 1) % (size + 1);
    // Interpolated read keeps the pitch true; the average is the string losing energy.
    const read = burst[next] * (1 - fraction) + burst[index] * fraction;
    const value = (read + previous) * 0.5 * loss;
    previous = read;
    burst[index] = value;
    out[i] = value;
    index = next;
  }

  let peak = 0;
  for (const v of out) peak = Math.max(peak, Math.abs(v));
  const fadeFrom = Math.floor(out.length * 0.7);
  for (let i = 0; i < out.length; i++) {
    const fade = i > fadeFrom ? 1 - (i - fadeFrom) / (out.length - fadeFrom) : 1;
    out[i] = (out[i] / (peak || 1)) * fade;
  }
  buffers.set(midi, buffer);
  return buffer;
}

function sound(string: number, fret: number, velocity: number) {
  const context = audio();
  const source = context.createBufferSource();
  source.buffer = stringBuffer(context, OPEN[string] + fret);
  const gain = context.createGain();
  const now = context.currentTime;
  gain.gain.value = 0.15 + velocity * 0.5;
  // One string can only ring once: damp what it was playing before.
  ringing[string]?.gain.setTargetAtTime(0, now, 0.02);
  ringing[string] = gain;
  source.connect(gain).connect(master!);
  source.start(now);
  source.onended = () => {
    gain.disconnect();
    if (ringing[string] === gain) ringing[string] = null;
  };
}

/* ---------- Playing ---------- */

export function pluck(string: number, velocity = 0.6) {
  const fret = CHORDS[state.chord][string];
  if (fret === undefined || fret < 0) return;
  if (state.sound) sound(string, fret, velocity);
  pluckListeners.forEach((listener) => listener(string, velocity));
}

let strumTimers: number[] = [];

export function strum(chord: ChordName = state.chord, velocity = 0.7) {
  strumTimers.forEach((id) => window.clearTimeout(id));
  if (chord !== state.chord) setState({ chord });
  strumTimers = OPEN.map((_, i) => window.setTimeout(() => pluck(i, velocity), i * 28));
}

/** A short click for switches and toggles: a muted high string. */
export function tick() {
  if (!state.sound) return;
  const context = audio();
  const source = context.createBufferSource();
  source.buffer = stringBuffer(context, 76);
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.25, context.currentTime);
  gain.gain.setTargetAtTime(0, context.currentTime + 0.01, 0.025);
  source.connect(gain).connect(master!);
  source.start();
  source.stop(context.currentTime + 0.2);
}

export function setSound(on: boolean) {
  if (on) void audio().resume();
  else {
    const now = ctx?.currentTime ?? 0;
    ringing.forEach((gain) => gain?.gain.setTargetAtTime(0, now, 0.03));
  }
  if (on !== state.sound) setState({ sound: on });
}

/* ---------- The tune: a slow fingerpicked loop ---------- */

const TUNE: ChordName[] = ["C", "G", "Am", "F"];
const PATTERN = [0, 3, 4, 5, 4, 3, 4, 3]; // 0 = the chord's bass string
const STEP_MS = 270;
let tuneTimer = 0;
let tuneStep = 0;

function tuneTick() {
  const bar = Math.floor(tuneStep / PATTERN.length) % TUNE.length;
  const beat = tuneStep % PATTERN.length;
  const chord = TUNE[bar];
  if (state.chord !== chord) setState({ chord });
  const target = PATTERN[beat];
  const string = target === 0 ? CHORDS[chord].findIndex((fret) => fret >= 0) : target;
  pluck(string, beat === 0 ? 0.5 : 0.24 + Math.random() * 0.12);
  tuneStep++;
  tuneTimer = window.setTimeout(tuneTick, STEP_MS);
}

function pauseWhenHidden() {
  window.clearTimeout(tuneTimer);
  if (!document.hidden && state.playing) tuneTick();
}

export function startTune() {
  if (state.playing) return;
  setSound(true);
  setState({ playing: true });
  tuneStep = 0;
  document.addEventListener("visibilitychange", pauseWhenHidden);
  tuneTick();
}

export function stopTune() {
  window.clearTimeout(tuneTimer);
  document.removeEventListener("visibilitychange", pauseWhenHidden);
  if (state.playing) setState({ playing: false });
}
