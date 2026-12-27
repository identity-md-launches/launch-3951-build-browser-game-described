// The music box's tune: a slow waltz written for this toy, six eighths to a bar. Two parts of sixteen
// bars, played plain, then with grace notes, then the darker second part, then the first again: about
// a minute and a quarter before it comes round, on a full spring.
// Notes are semitones from the G above middle C; null is a rest.

export const STEPS = 6;
type Note = number | null;
const o: Note = null;

const FIRST: Note[][] = [
  [7, o, 12, o, 11, 9],
  [7, o, 4, o, o, o],
  [5, o, 9, o, 7, 5],
  [4, o, 2, o, o, o],
  [7, o, 12, o, 14, 12],
  [16, o, 12, o, o, 11],
  [14, o, 11, o, 9, 6],
  [7, o, o, o, o, o],
  [16, o, 16, 17, 16, 14],
  [12, o, 9, o, o, o],
  [14, o, 14, 16, 14, 12],
  [11, o, 6, o, o, o],
  [9, o, 12, o, 11, 9],
  [7, o, 4, o, 7, 4],
  [5, 4, 2, o, -1, o],
  [0, o, o, o, 2, 4],
];

const SECOND: Note[][] = [
  [16, o, o, 14, 12, o],
  [9, o, 12, o, o, o],
  [14, o, 17, o, 14, 12],
  [12, o, 9, o, o, o],
  [12, o, 9, o, 5, 9],
  [7, o, 4, o, o, o],
  [8, o, 11, o, 14, 11],
  [12, o, o, o, 9, 11],
  [12, o, 12, 14, 12, 9],
  [7, o, 16, o, o, o],
  [14, o, 14, 16, 17, 14],
  [11, o, 14, o, o, o],
  [12, o, 9, o, 12, 17],
  [16, o, 12, o, 7, o],
  [14, o, 11, o, 7, 9],
  [7, o, o, o, 2, 4],
];

/** Root, third and fifth under each bar. */
const FIRST_CHORDS: number[][] = [
  [0, 4, 7], [0, 4, 7], [5, 9, 12], [7, 11, 14],
  [0, 4, 7], [-3, 0, 4], [-5, -1, 2], [0, 4, 7],
  [-3, 0, 4], [5, 9, 12], [-5, -1, 2], [-1, 2, 6],
  [5, 9, 12], [0, 4, 7], [-5, -1, 2], [0, 4, 7],
];
const SECOND_CHORDS: number[][] = [
  [-3, 0, 4], [-3, 0, 4], [2, 5, 9], [-3, 0, 4],
  [5, 9, 12], [0, 4, 7], [4, 8, 11], [-3, 0, 4],
  [5, 9, 12], [0, 4, 7], [2, 5, 9], [-5, -1, 2],
  [5, 9, 12], [0, 4, 7], [-5, -1, 2], [0, 4, 7],
];

/** The order the parts are played in, and whether each is dressed with grace notes. */
const FORM = [
  { notes: FIRST, chords: FIRST_CHORDS, dressed: false },
  { notes: FIRST, chords: FIRST_CHORDS, dressed: true },
  { notes: SECOND, chords: SECOND_CHORDS, dressed: false },
  { notes: FIRST, chords: FIRST_CHORDS, dressed: true },
];
const BARS = 16;
export const LENGTH = FORM.length * BARS * STEPS;

/** Where a step falls, played forward or, on the tumble gear, from the end to the start. */
const place = (step: number, backward: boolean): number => (backward ? LENGTH - 1 - (step % LENGTH) : step % LENGTH);
const partOf = (n: number) => FORM[Math.floor(n / (BARS * STEPS))];
const barOf = (n: number): number => Math.floor(n / STEPS) % BARS;

export function noteAt(step: number, backward: boolean): Note {
  const n = place(step, backward);
  return partOf(n).notes[barOf(n)][n % STEPS];
}

export function chordAt(step: number, backward: boolean): number[] {
  const n = place(step, backward);
  return partOf(n).chords[barOf(n)];
}

/** A quiet note between those of the melody, when a part comes round dressed. */
export function graceAt(step: number, backward: boolean): Note {
  const n = place(step, backward);
  const part = partOf(n);
  const at = n % STEPS;
  if (!part.dressed || at % 2 === 0 || part.notes[barOf(n)][at] !== null) return null;
  return part.chords[barOf(n)][(at - 1) / 2] + 12;
}
