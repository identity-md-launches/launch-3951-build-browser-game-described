// What the line at the top left says. It is never empty: first what needs a hand now, then the next
// thing worth trying, in the order a player meets the parts of the toy. Trying things in another order is
// fine, and none of them is ever required.
import { GEARS, MAIN, SHOALS } from './data';

/** What the toy knows about this evening. */
export interface Evening {
  tension: readonly number[];
  drives: readonly number[];
  gears: readonly number[];
  /** Seconds spent winding. */
  wound: number;
  swaps: number;
  taps: number;
  inStep: number;
  lit: boolean;
}

export interface Ideas {
  reset(): void;
  /** Notes what has been done. True when the thing the line was asking for has just been done. */
  update(e: Evening): boolean;
  line(e: Evening): string;
  readonly done: number;
}

const running = (e: Evening, i: number): boolean => e.drives[i] > 0.3;
const swimming = (e: Evening, id: string): boolean => e.gears.some((g, i) => GEARS[g].id === id && running(e, i));

const LIST: Array<{ line: string; met(e: Evening): boolean }> = [
  { line: 'Hold a key to wind its spring', met: (e) => e.wound > 1.2 },
  { line: 'Swap a gear behind the glass', met: (e) => e.swaps > 0 },
  { line: 'Tap the glass', met: (e) => e.taps > 0 },
  { line: 'Get all three springs running', met: (e) => SHOALS.every((_, i) => running(e, i)) },
  { line: 'Find the gear that makes them faster', met: (e) => swimming(e, 'quick') },
  { line: 'Find the gear that turns them over', met: (e) => swimming(e, 'tumble') },
  { line: 'Put two shoals on the same gear', met: (e) => e.inStep >= 2 },
  { line: 'Pull the lamp chain to see them glow', met: (e) => !e.lit },
  { line: 'Put all three shoals on one gear', met: (e) => e.inStep >= SHOALS.length },
];
/** From here on the player knows the keys, so a stopped shoal is worth a word. */
const KNOWS_KEYS = 4;

export function createIdeas(): Ideas {
  const met = LIST.map(() => false);
  let asking = 0;
  return {
    get done() { return met.filter(Boolean).length; },
    reset() { met.fill(false); asking = 0; },
    update(e) {
      LIST.forEach((idea, i) => { if (!met[i] && idea.met(e)) met[i] = true; });
      const answered = asking < LIST.length && met[asking];
      if (answered) { const next = met.indexOf(false); asking = next < 0 ? LIST.length : next; }
      return answered;
    },
    line(e) {
      if (asking > 0) {
        if (e.drives.every((d) => d < 0.04)) return 'All run down. Hold a key to wind it';
        if (e.tension[MAIN] <= 0) return 'The music has stopped. Wind the middle key';
        if (e.tension[MAIN] < 0.16) return 'The music is slowing. Wind the middle key';
      }
      if (asking >= KNOWS_KEYS) {
        const idle = SHOALS.findIndex((_, i) => e.tension[i] <= 0);
        if (idle >= 0) return `Wind the ${SHOALS[idle].key} key for ${SHOALS[idle].fish}`;
      }
      return asking < LIST.length ? LIST[asking].line : 'Play on, or hold the lamp chain to turn in';
    },
  };
}
