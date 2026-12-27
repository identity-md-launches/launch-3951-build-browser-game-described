// The rules of the toy in one place: the three springs, the five gears and the three shoals.
// Nothing here draws or makes a sound.

/** The five gears that can sit on a spindle, in the order a press brings them round. */
export type GearId = 'drift' | 'quick' | 'ring' | 'eight' | 'tumble';

export interface GearSpec {
  id: GearId;
  name: string;
  /** What it makes the fish do, for the label beside the hand. */
  does: string;
  teeth: number;
  radius: number;
  enamel: number;
  /** How fast the shoal goes round its path, in radians a second at full drive. */
  pace: number;
  /** How much faster this gear lets the spring down. */
  thirst: number;
}

export const GEARS: GearSpec[] = [
  { id: 'drift', name: 'Drift gear', does: 'long, easy laps', teeth: 22, radius: 0.6, enamel: 0x1f5a50, pace: 0.5, thirst: 1 },
  { id: 'quick', name: 'Quick gear', does: 'much faster laps', teeth: 12, radius: 0.4, enamel: 0xb5342a, pace: 1.5, thirst: 1.5 },
  { id: 'ring', name: 'Ring gear', does: 'round in a ring', teeth: 26, radius: 0.66, enamel: 0x1c3f82, pace: 1.0, thirst: 1.1 },
  { id: 'eight', name: 'Eight gear', does: 'a figure of eight', teeth: 20, radius: 0.56, enamel: 0xa85f0a, pace: 0.8, thirst: 1.1 },
  { id: 'tumble', name: 'Tumble gear', does: 'upside down', teeth: 16, radius: 0.5, enamel: 0x5a2a6a, pace: 0.55, thirst: 1 },
];

/** Left, centre and right: one key, one spindle and one shoal each. The centre one also drives the music box. */
export interface ShoalSpec {
  id: string;
  spring: string;
  fish: string;
  /** Which key winds it, as the player sees the desk. */
  key: string;
  count: number;
  /** Seconds a full spring lasts on the drift gear. */
  lasts: number;
  /** Where the shoal swims when it has a path to itself. */
  homeY: number;
  reach: number;
  firstGear: number;
}

export const SHOALS: ShoalSpec[] = [
  { id: 'sprats', spring: 'Sprat spring', fish: 'the sprats', key: 'left', count: 7, lasts: 75, homeY: 3.45, reach: 0.72, firstGear: 3 },
  { id: 'carp', spring: 'Main spring', fish: 'the carp', key: 'middle', count: 3, lasts: 90, homeY: 2.85, reach: 0.9, firstGear: 0 },
  { id: 'lanterns', spring: 'Lantern spring', fish: 'the lanternfish', key: 'right', count: 2, lasts: 75, homeY: 2.3, reach: 1, firstGear: 2 },
];

export const MAIN = 1;
/** Seconds of holding a key to wind an empty spring to the top. */
export const WIND_SECONDS = 3.4;
/** The inside of the glass: where a fish may be. */
export const WATER = { x: 2.45, low: 1.85, high: 4.12, back: -0.55, front: 0.95, floor: 1.5, surface: 4.36 };
/** Where the left and right columns of the machine stand. */
export const COLUMN = 1.8;

/** How hard a spring pulls. Steady for most of its length, then slower and slower, then nothing. */
export function driveOf(tension: number): number {
  if (tension <= 0) return 0;
  const body = Math.min(1, 0.22 + (tension / 0.42) * 0.78);
  return body * Math.min(1, tension / 0.02);
}

export function clamp(value: number, low: number, high: number): number {
  return value < low ? low : value > high ? high : value;
}

/** The share of the way to go in one frame, for a movement that closes `rate` of the gap a second. */
export function ease(rate: number, dt: number): number {
  return 1 - Math.exp(-rate * dt);
}

/** A small repeatable random source, so the desk looks the same every time. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
