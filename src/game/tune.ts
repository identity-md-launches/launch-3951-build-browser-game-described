// The music box's tune: a slow waltz written for this toy, sixteen bars of six eighths each.
// Notes are semitones from the G above middle C; null is a rest.

export const STEPS = 6;
type Note = number | null;
const o: Note = null;

export const MELODY: Note[][] = [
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

/** Root, third and fifth under each bar. */
export const CHORDS: number[][] = [
  [0, 4, 7], [0, 4, 7], [5, 9, 12], [7, 11, 14],
  [0, 4, 7], [-3, 0, 4], [-5, -1, 2], [0, 4, 7],
  [-3, 0, 4], [5, 9, 12], [-5, -1, 2], [-1, 2, 6],
  [5, 9, 12], [0, 4, 7], [-5, -1, 2], [0, 4, 7],
];

export const LENGTH = MELODY.length * STEPS;

/** The melody note at a step, played forward or, on the tumble gear, from the end to the start. */
export function noteAt(step: number, backward: boolean): Note {
  const n = backward ? LENGTH - 1 - (step % LENGTH) : step % LENGTH;
  return MELODY[Math.floor(n / STEPS)][n % STEPS];
}

export function chordAt(step: number, backward: boolean): number[] {
  const n = backward ? LENGTH - 1 - (step % LENGTH) : step % LENGTH;
  return CHORDS[Math.floor(n / STEPS)];
}
