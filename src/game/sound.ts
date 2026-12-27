// Every sound, made from oscillators and noise: the music box, the ticking works, water, and the
// ratchets, clunks and taps of the player's hand. All of it goes to the kit's output.
import type { Kit } from '../platform/kit/types';
import { STEPS, chordAt, graceAt, noteAt } from './tune';

export type Knock = 'swap' | 'seat' | 'glass' | 'full' | 'lampOn' | 'lampOff' | 'wood' | 'stop' | 'hop' | 'step' | 'wake' | 'done' | 'lean' | 'goodnight';

export interface Playing {
  /** The three drives: sprats, main, lanterns. The tune is the main one's; the others add their voices. */
  drives: number[];
  /** The gear on the centre spindle turns the tune too: quick plays it faster, tumble backward. */
  fast: boolean;
  backward: boolean;
  /** 1 in play, less behind the title. */
  level: number;
  /** The hand is leaning in: the water is nearer than the room. */
  close: boolean;
  /** The lamp is out, and the night outside can be heard. */
  dark: boolean;
}

export interface Sound {
  update(dt: number, playing: Playing): void;
  /** `side` is -1 for the left of the desk, 0 the middle, 1 the right. */
  play(name: Knock, side?: number): void;
  /** One click of the ratchet; `tension` 0 to 1 raises its pitch. */
  click(tension: number, side: number): void;
  /** How far the barrel has turned, in radians. */
  barrel(): number;
}

const pitch = (n: number): number => 392 * Math.pow(2, n / 12);

/** `plucked` is told of each note of the tune as it sounds: 0 the melody, 1 the sprats' thread, 2 the bass. */
export function createSound(kit: Kit, plucked: (voice: number) => void): Sound {
  const { ctx, out } = kit.audio;
  // One mix for everything, brought up to a comfortable level, with a soft ceiling for the moments when much happens at once.
  const ceiling = ctx.createDynamicsCompressor();
  ceiling.threshold.value = -9;
  ceiling.knee.value = 6;
  ceiling.ratio.value = 12;
  ceiling.attack.value = 0.002;
  ceiling.release.value = 0.16;
  ceiling.connect(out);
  const mix = ctx.createGain();
  mix.gain.value = 1.9;
  mix.connect(ceiling);
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  dry.connect(mix);

  // A small wooden room.
  const length = Math.floor(ctx.sampleRate * 1.9);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.6);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  reverb.connect(wet).connect(mix);
  const musicOut = ctx.createGain();
  musicOut.gain.value = 0;
  musicOut.connect(dry);
  musicOut.connect(reverb);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  // Everything the hand does is heard from where it is done: left, middle or right of the desk.
  const places = [-1, 0, 1].map((side) => {
    const pan = ctx.createStereoPanner();
    pan.pan.value = side * 0.45;
    pan.connect(dry);
    return pan;
  });
  let place = places[1];
  const from = (side: number) => { place = places[Math.round(Math.max(-1, Math.min(1, side))) + 1]; };

  // Water: low noise that swells, louder while the works run.
  const waterFilter = ctx.createBiquadFilter();
  waterFilter.type = 'lowpass';
  waterFilter.frequency.value = 260;
  const waterGain = ctx.createGain();
  waterGain.gain.value = 0;
  const water = ctx.createBufferSource();
  water.buffer = noise;
  water.loop = true;
  water.connect(waterFilter).connect(waterGain).connect(dry);
  water.start();

  /** One steel tooth of the comb: a pure tone with a short bright edge. */
  const tine = (n: number, when: number, loud: number, ring: number) => {
    const f = pitch(n);
    const partials: Array<[number, number, number]> = [[1, 1, ring], [2.01, 0.16, ring * 0.55], [5.4, 0.2, 0.09], [8.9, 0.06, 0.04]];
    for (const [ratio, level, last] of partials) {
      if (f * ratio > 15000) continue;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = f * ratio;
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(loud * level, when + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + last);
      osc.connect(gain).connect(musicOut);
      osc.start(when);
      osc.stop(when + last + 0.03);
    }
  };
  const tone = (type: OscillatorType, start: number, to: number, late: number, last: number, loud: number, echo = 0.4) => {
    const when = ctx.currentTime + late;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(start, when);
    if (to !== start) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), when + last);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(loud, when + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + last);
    osc.connect(gain).connect(place);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(reverb); }
    osc.start(when);
    osc.stop(when + last + 0.03);
  };
  const hush = (kind: BiquadFilterType, start: number, to: number, late: number, last: number, loud: number, q = 1) => {
    const when = ctx.currentTime + late;
    const node = ctx.createBufferSource();
    node.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(start, when);
    if (to !== start) filter.frequency.exponentialRampToValueAtTime(to, when + last);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(loud, when + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + last);
    node.connect(filter).connect(gain).connect(place);
    gain.connect(reverb);
    node.start(when, Math.random() * 1.5);
    node.stop(when + last + 0.03);
  };

  let step = 0;
  let due = 0;
  let tick = 0;
  let tock = false;
  let blub = 1;
  let turned = 0;
  let chirp = 1.5;

  return {
    barrel: () => turned,
    update(dt, playing) {
      const now = ctx.currentTime;
      from(0);
      const main = playing.drives[1];
      const most = Math.max(playing.drives[0], main, playing.drives[2]);
      musicOut.gain.setTargetAtTime(0.68 * playing.level, now, 0.2);
      waterGain.gain.setTargetAtTime((0.095 + most * 0.045) * (playing.close ? 1.9 : 1) * playing.level, now, 0.5);
      waterFilter.frequency.setTargetAtTime(230 + Math.sin(now * 0.7) * 60 + most * 80 + (playing.close ? 160 : 0), now, 0.4);
      // With the lamp out, a cricket somewhere outside.
      if (playing.dark) {
        chirp -= dt;
        if (chirp <= 0) {
          chirp = 0.9 + Math.random() * 1.6;
          from(Math.random() < 0.7 ? -1 : 1);
          for (let i = 0; i < 3; i += 1) tone('sine', 4150, 4250, i * 0.055, 0.04, 0.011, 0.8);
          from(0);
        }
      }
      // The tune keeps the time of the main spring: a slack spring drags every note.
      const beat = main > 0.015 ? 0.2 / (main * (playing.fast ? 1.45 : 1)) : 0;
      if (beat > 0) {
        turned -= (dt / beat) * ((Math.PI * 2) / (STEPS * 8)) * (playing.backward ? -1 : 1);
        if (due < now - 0.4) due = now + 0.05;
        while (due < now + 0.1) {
          const melody = noteAt(step, playing.backward);
          const chord = chordAt(step, playing.backward);
          const at = step % STEPS;
          const wobble = (1 - Math.min(1, main)) * (Math.random() - 0.5) * 0.25 * beat;
          const when = Math.max(now, due + wobble);
          if (melody !== null) { tine(melody + 12, when, 0.17, 1.9); plucked(0); }
          const grace = graceAt(step, playing.backward);
          if (grace !== null) tine(grace + 12, when, 0.055, 1);
          if (at === 2 || at === 4) { tine(chord[1], when, 0.045, 1.2); tine(chord[2], when, 0.04, 1.2); }
          // The lanternfish carry the bass; the sprats a high thread of notes.
          if (at === 0) { tine(chord[0] - 12, when, playing.drives[2] > 0.1 ? 0.13 : 0.05, 2.4); if (playing.drives[2] > 0.1) plucked(2); }
          if (at === 3 && playing.drives[2] > 0.1) tine(chord[2] - 12, when, 0.07, 1.8);
          if (playing.drives[0] > 0.1) { tine(chord[(step * 2) % 3] + 24, when, 0.026, 0.7); if (at === 5) plucked(1); }
          step += 1;
          due += Math.min(1.4, beat);
        }
      }
      if (most > 0.02) {
        tick -= dt * (0.4 + most);
        if (tick <= 0) {
          tick = 0.5;
          tock = !tock;
          hush('bandpass', tock ? 2300 : 1700, tock ? 2300 : 1700, 0, 0.03, 0.05 * playing.level, 6);
        }
        blub -= dt * (0.3 + main);
        if (blub <= 0) {
          blub = 0.5 + Math.random() * 1.8;
          const f = 380 + Math.random() * 420;
          for (let i = 0; i < 1 + Math.floor(Math.random() * 3); i += 1) tone('sine', f * (1 + i * 0.14), f * (1.7 + i * 0.14), i * 0.07, 0.07, 0.022 * playing.level, 0.3);
        }
      }
    },
    click(tension, side) {
      from(side);
      hush('bandpass', 1900 + tension * 1900, 1500 + tension * 1500, 0, 0.04, 0.34, 3);
      tone('triangle', 210 + tension * 190, 130 + tension * 120, 0, 0.05, 0.12, 0.15);
    },
    play(name, side = 0) {
      from(side);
      if (name === 'glass') {
        // A knuckle on thick glass with water behind it, then a rush.
        tone('sine', 1180, 1130, 0, 0.42, 0.16, 0.5);
        tone('sine', 2790, 2740, 0, 0.16, 0.07, 0.4);
        tone('triangle', 190, 90, 0, 0.12, 0.3, 0.2);
        hush('bandpass', 420, 1500, 0.03, 0.42, 0.16, 0.9);
        for (let i = 0; i < 6; i += 1) tone('sine', 420 + Math.random() * 500, 900 + Math.random() * 600, 0.08 + i * 0.055, 0.06, 0.035, 0.3);
      } else if (name === 'swap') {
        hush('bandpass', 900, 380, 0, 0.16, 0.3, 1.4);
        tone('square', 120, 70, 0, 0.07, 0.07, 0.2);
        for (let i = 0; i < 4; i += 1) hush('bandpass', 2600, 2200, 0.05 + i * 0.045, 0.025, 0.14, 5);
      } else if (name === 'seat') {
        tone('triangle', 330, 160, 0, 0.12, 0.26, 0.4);
        tone('sine', 1560, 1540, 0, 0.32, 0.05, 0.5);
        hush('lowpass', 1200, 300, 0, 0.08, 0.3);
      } else if (name === 'full') {
        tone('triangle', 260, 130, 0, 0.1, 0.24, 0.3);
        tone('sine', pitch(24), pitch(24), 0.02, 0.9, 0.09, 0.8);
        tone('sine', pitch(31), pitch(31), 0.12, 1.1, 0.07, 0.8);
      } else if (name === 'lampOn' || name === 'lampOff') {
        const f = name === 'lampOn' ? 2100 : 1500;
        hush('bandpass', f, f, 0, 0.03, 0.4, 3);
        hush('bandpass', f * 0.7, f * 0.7, 0.07, 0.03, 0.3, 3);
        tone('sine', 900, 860, 0.02, 0.3, 0.02, 0.5);
      } else if (name === 'wood') {
        tone('triangle', 150, 80, 0, 0.09, 0.24, 0.3);
        hush('lowpass', 700, 250, 0, 0.05, 0.22);
      } else if (name === 'stop') {
        tone('triangle', 240, 90, 0, 0.2, 0.12, 0.5);
        hush('bandpass', 1300, 500, 0, 0.12, 0.12, 3);
      } else if (name === 'hop') {
        hush('bandpass', 2400, 2400, 0, 0.018, 0.09, 4);
      } else if (name === 'lean') {
        // The room draws back and the water comes near.
        hush('lowpass', 260, 900, 0, 0.5, 0.14);
        tone('sine', 300, 520, 0.05, 0.16, 0.02, 0.5);
      } else if (name === 'wake') {
        // The works catch: two soft teeth, and air let go.
        for (let i = 0; i < 3; i += 1) hush('bandpass', 1500 + i * 350, 1300 + i * 350, i * 0.06, 0.03, 0.16, 5);
        for (let i = 0; i < 5; i += 1) tone('sine', 300 + Math.random() * 260, 700 + Math.random() * 500, 0.1 + i * 0.07, 0.07, 0.03, 0.3);
      } else if (name === 'done') {
        [7, 12].forEach((n, i) => tone('sine', pitch(n + 12), pitch(n + 12), i * 0.11, 0.9, 0.05, 0.9));
      } else if (name === 'step') {
        [0, 4, 7, 12].forEach((n, i) => tone('sine', pitch(n + 12), pitch(n + 12), i * 0.09, 1.2, 0.06, 0.9));
      } else {
        [12, 7, 4, 0].forEach((n, i) => tone('sine', pitch(n), pitch(n), i * 0.24, 1.8, 0.09, 0.9));
      }
    },
  };
}
