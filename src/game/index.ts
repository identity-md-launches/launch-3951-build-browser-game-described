// Clockwork Aquarium: a wind-up toy on a desk under a reading lamp.
//
// Three keys wind three springs. Each spring drives one spindle behind the glass, and the gear on
// that spindle decides how its shoal swims. The centre spring also plays the music box. Springs run
// down, the tune drags, the fish sink, and they are wound again: play goes round with no score to
// chase and no way to fail. The evening is over only when the player chooses to turn in, by holding
// the lamp chain.
//
// This file ties the parts together: the hand (hand.ts), the machine (machine.ts, gears.ts), the
// fish (fish.ts, shoals.ts, trace.ts), the water, the room and what lives in it (company.ts), the glints
// and notes (sparks.ts), the camera (view.ts), the sound and the line that says what to do next (ideas.ts).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { buildCompany } from './company';
import { GEARS, MAIN, SHOALS, WIND_SECONDS, clamp, driveOf } from './data';
import { buildFishKit } from './fish';
import { buildSpindles } from './gears';
import { createHand, type Label, type Part } from './hand';
import { type Evening, createIdeas } from './ideas';
import { PANE, buildMachine } from './machine';
import { makeMaterials, reflections } from './materials';
import { buildRoom } from './room';
import { buildShoals } from './shoals';
import { createSound } from './sound';
import { buildSparks } from './sparks';
import { buildTraces } from './trace';
import { createView } from './view';
import { buildWater } from './water';

/** Seconds of holding the lamp chain that put the toy to bed. */
const GOODNIGHT_SECONDS = 1.6;
const CLICK_TURN = Math.PI / 7;
const WIND_TURN = Math.PI * 2 * 0.95;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d100e);
  const haze = new THREE.Fog(0x0d100e, 20, 46);
  scene.fog = haze;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.58;
  kit.renderer.toneMappingExposure = 1.02;

  const mats = makeMaterials(kit);
  const room = buildRoom(kit, scene, mats);
  const machine = buildMachine(kit, scene, mats);
  const spindles = buildSpindles(kit, scene, mats);
  const water = buildWater(kit, scene, mats);
  const fishKit = buildFishKit(mats);
  const shoals = buildShoals(scene, fishKit);
  const traces = buildTraces(kit, scene);
  const sparks = buildSparks(kit, scene);
  const company = buildCompany(kit, scene, mats);
  const backward = (): boolean => GEARS[gears[MAIN]].id === 'tumble';
  const sound = createSound(kit, (voice) => sparks.note(voice, backward()));
  const ideas = createIdeas();
  const view = createView(kit);

  const parts: Part[] = [
    ...machine.keys.map((k, index): Part => ({ kind: 'key', index, world: k.world, radius: 0.5 })),
    ...spindles.map((s, index): Part => ({ kind: 'gear', index, world: s.world, radius: 0.72 })),
    { kind: 'lamp', index: 0, world: room.pull, radius: 0.24 },
  ];
  const hand = createHand(kit, parts);

  // ---- the state of the toy ------------------------------------------------
  const tension: number[] = SHOALS.map(() => 0.7);
  const drives: number[] = SHOALS.map(() => 0);
  const gears: number[] = SHOALS.map((s) => s.firstGear);
  const wasRunning: boolean[] = SHOALS.map(() => true);
  const seen = new Set<string>();
  const touch = new THREE.Vector3();
  const drawn = new THREE.Vector2();
  /** Seconds until each wheel goes home after a swap; 0 when it is there. */
  const seatIn: number[] = SHOALS.map(() => 0);
  let clickIn = 0;
  let gripping: Part | null = null;
  let holding = 0;
  let close = false;
  let evening = 0;
  let turns = 0;
  let swaps = 0;
  let taps = 0;
  let wasInStep = 0;
  let wound = 0;
  let over = false;
  let progress = 0;
  let startle = 0;
  let tune = 0;
  let longest = 0;
  spindles.forEach((s, i) => s.set(gears[i]));
  shoals.reset();

  /** Seconds a line of the kit's has left to show. */
  let notice = 0;
  const tell = (text: string) => { notice = 4; kit.hud.say(text, notice); };

  const pressWord = (input: InputState): string => (input.device === 'touch' ? 'Press' : input.device === 'gamepad' ? 'Right trigger' : 'Click');
  const holdWord = (input: InputState): string => (input.device === 'touch' ? 'Hold Press' : input.device === 'gamepad' ? 'Hold right trigger' : 'Hold click or F');

  /** The parts every frame moves, in play and behind the menus. */
  const run = (dt: number, level: number) => {
    haze.near = view.distance() + 3;
    haze.far = view.distance() + 22;
    for (let i = 0; i < SHOALS.length; i += 1) {
      const gear = GEARS[gears[i]];
      tension[i] = Math.max(0, tension[i] - (dt / SHOALS[i].lasts) * gear.thirst);
      const fresh = tension[i] > 0.93 ? 1.12 : 1;
      drives[i] += (driveOf(tension[i]) * fresh - drives[i]) * Math.min(1, dt * 4);
      const running = drives[i] > 0.04;
      if (running !== wasRunning[i]) {
        wasRunning[i] = running;
        if (level === 1) {
          sound.play(running ? 'wake' : 'stop', i - MAIN);
          if (running) for (const f of shoals.swimmers) if (f.shoal === i) water.puff(f.at, i === 0 ? 1 : 3);
          if (!running) tell(`${SHOALS[i].fish.replace('the', 'The')} have run down.`);
        }
      }
      spindles[i].update(dt, drives[i] * gear.pace * dt * 1.1 * (i === MAIN ? -1 : 1));
    }
    machine.update(dt, tension, drives, sound.barrel());
    water.update(dt, drives[MAIN], room.level);
    room.update(dt);
    shoals.update(dt, drives, gears);
    // Frightened eyes and lanterns flare, unless the player asked for no flashes.
    startle = Math.max(0, startle - dt * 1.1);
    fishKit.setGlow(Math.max(1 - room.level, kit.reducedMotion ? 0 : startle));
    sound.update(dt, { drives, fast: GEARS[gears[MAIN]].id === 'quick', backward: backward(), level, close, dark: !room.lit });
    company.update(dt, room.level);
    sparks.update(dt);
  };

  const wind = (index: number, dt: number) => {
    const before = tension[index];
    if (before >= 1) return;
    const step = dt / WIND_SECONDS;
    tension[index] = Math.min(1, before + step);
    // The key goes stiff near the end.
    const turn = (WIND_TURN * dt * (1.15 - before * 0.4));
    machine.keys[index].wind(turn);
    turns += turn / (Math.PI * 2);
    wound += dt;
    clickIn -= turn;
    if (clickIn <= 0) { clickIn += CLICK_TURN; sound.click(tension[index], index - MAIN); sparks.burst(machine.keys[index].world, 2, 0.14); }
    if (tension[index] >= 1) {
      sound.play('full', index - MAIN);
      machine.keys[index].full();
      sparks.burst(machine.keys[index].world, 26, machine.keys[index].rim);
      view.nudge(0.6);
      hand.press();
    }
  };

  const swap = (index: number) => {
    spindles[index].swap();
    gears[index] = spindles[index].gear;
    swaps += 1;
    seatIn[index] = 0.32;
    traces.show(index);
    sound.play('swap', index - MAIN);
  };

  /** Where the hand is, or the nearest place on the pane when it is off the glass. */
  const tapGlass = () => {
    touch.x = clamp(hand.touch.x, PANE.left + 0.35, PANE.right - 0.35);
    touch.y = clamp(hand.touch.y, PANE.low + 0.4, PANE.high - 0.3);
    water.ripple(touch.x, touch.y, PANE.z + 0.02);
    touch.z = 0.9;
    shoals.scatter(touch, 1);
    for (const f of shoals.swimmers) if (f.fright > 0.6) water.puff(f.at, 1);
    startle = 1;
    taps += 1;
    sound.play('glass', clamp(touch.x / 1.4, -1, 1));
    company.startle();
    view.nudge(1);
  };

  const clockOf = (time: number): string => {
    const seconds = Math.floor(time % 60);
    return `${Math.floor(time / 60)}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const goodnight = () => {
    over = true;
    gripping = null;
    room.lit = false;
    sound.play('goodnight');
    hand.clear();
    kit.end({
      won: true,
      title: 'Lamp out',
      reason: 'The aquarium ticks on in the dark.',
      results: [
        { label: 'Evening', value: clockOf(evening) },
        { label: 'Longest tune', value: clockOf(longest) },
        { label: 'Key turns', value: String(Math.round(turns)) },
        { label: 'Gear swaps', value: String(swaps) },
        { label: 'Glass taps', value: String(taps) },
      ],
    });
  };

  const labelFor = (input: InputState): Label => {
    const on = gripping ?? hand.on;
    if (on.kind === 'key') {
      const full = tension[on.index] >= 1;
      return {
        title: SHOALS[on.index].spring,
        hint: full ? 'Fully wound' : gripping ? 'Winding' : `${holdWord(input)} to wind`,
        fill: tension[on.index], tone: tension[on.index] < 0.22 ? '#ff8a5c' : '#ffc65a',
      };
    }
    if (on.kind === 'gear') {
      const gear = GEARS[gears[on.index]];
      return { title: `${gear.name}: ${gear.does}`, hint: `${pressWord(input)} to swap for ${SHOALS[on.index].fish}`, fill: null, tone: '#ffc65a' };
    }
    if (on.kind === 'lamp') {
      return { title: 'Lamp chain', hint: gripping ? 'Keep holding to turn in' : `${pressWord(input)} for ${room.lit ? 'dark' : 'light'}, hold to turn in`, fill: gripping ? holding / GOODNIGHT_SECONDS : null, tone: '#ffc65a' };
    }
    if (on.kind === 'glass' && taps < 3) return { title: `${pressWord(input)} to tap the glass`, hint: '', fill: null, tone: '#ffc65a' };
    return { title: '', hint: '', fill: null, tone: '#ffc65a' };
  };

  const now = (): Evening => ({ tension, drives, gears, wound, swaps, taps, inStep: wasInStep, lit: room.lit });

  const musicWord = (): string => {
    if (drives[MAIN] < 0.04) return 'Stopped';
    if (drives[MAIN] < 0.85) return tension[MAIN] < 0.42 ? 'Slowing' : 'Starting';
    const id = GEARS[gears[MAIN]].id;
    return id === 'quick' ? 'Quick' : id === 'tumble' ? 'Backward' : 'Steady';
  };

  /** The state of the toy, always in view: what to do, how tight each spring is, what is moving. */
  const showState = () => {
    kit.hud.objective(ideas.line(now()));
    SHOALS.forEach((s, i) => kit.hud.meter(s.id, s.spring, tension[i]));
    const swimming = SHOALS.reduce((n, s, i) => (drives[i] > 0.04 ? n + s.count : n), 0);
    kit.hud.counter('music', 'Music', musicWord());
    kit.hud.counter('fish', 'Swimming', `${swimming} of ${SHOALS.reduce((n, s) => n + s.count, 0)}`);
  };

  let composer: EffectComposer | null = null;
  let composedAt = '';

  return {
    scene,
    camera: view.camera,
    start() {
      // The last of last night's winding: the tune drags, and two springs have already stopped.
      tension[0] = 0;
      tension[1] = 0.15;
      tension[2] = 0;
      SHOALS.forEach((s, i) => { gears[i] = s.firstGear; spindles[i].set(s.firstGear); drives[i] = driveOf(tension[i]); wasRunning[i] = tension[i] > 0; });
      shoals.reset();
      seen.clear();
      seatIn.fill(0);
      gripping = null;
      holding = 0;
      close = false;
      notice = 0;
      evening = 0;
      turns = 0;
      swaps = 0;
      taps = 0;
      wound = 0;
      wasInStep = 0;
      progress = 0;
      startle = 0;
      tune = 0;
      longest = 0;
      over = false;
      ideas.reset();
      traces.clear();
      sparks.clear();
      room.lit = true;
      hand.reset(MAIN);
      showState();
    },
    update(dt, input) {
      evening += dt;
      notice = Math.max(0, notice - dt);
      const layout = kit.hud.layout();

      if (input.pressed('use')) {
        close = !close;
        sound.play('lean');
        // Close to, the keys are out of the picture except on an upright phone.
        if (close && !gripping && hand.on.kind === 'key' && layout.shape !== 'upright') hand.toGlass();
      }
      if (input.pressed('jump') && !gripping) { hand.hop(view.camera); sound.play('hop'); }

      view.update(dt, layout, close ? 'close' : 'desk', hand.x, hand.y);
      hand.update(dt, input, view.camera, layout, gripping !== null);

      if (input.pressed('primary')) {
        hand.press();
        const on = hand.on;
        if (on.kind === 'key') { gripping = on; clickIn = 0; if (tension[on.index] >= 1) { sound.play('wood', on.index - MAIN); machine.keys[on.index].knock(); sparks.burst(on.world, 4, 0.2); } }
        else if (on.kind === 'gear') swap(on.index);
        else if (on.kind === 'glass') tapGlass();
        else if (on.kind === 'lamp') { gripping = on; holding = 0; room.lit = !room.lit; room.tug(); sound.play(room.lit ? 'lampOn' : 'lampOff'); }
        else sound.play('wood');
      }
      // The glass can be tapped wherever the hand is, even over a gear or with a key in it.
      if (input.pressed('secondary')) { hand.press(); tapGlass(); }
      if (gripping && (hand.slipped || !input.held('primary'))) gripping = null;
      if (gripping?.kind === 'key') wind(gripping.index, dt);
      if (gripping?.kind === 'lamp') {
        holding += dt;
        if (holding >= GOODNIGHT_SECONDS) { run(dt, 1); goodnight(); return; }
      }

      spindles.forEach((spindle, i) => {
        if (seatIn[i] <= 0) return;
        seatIn[i] -= dt;
        if (seatIn[i] > 0) return;
        sound.play('seat', i - MAIN);
        touch.copy(spindle.world);
        touch.z += 0.15;
        sparks.burst(touch, 18, GEARS[gears[i]].radius);
        view.nudge(0.4);
      });

      run(dt, 1);
      const on = gripping ?? hand.on;
      traces.update(dt, shoals, gears, on.kind === 'key' || on.kind === 'gear' ? on.index : -1);
      tune = drives[MAIN] > 0.04 ? tune + dt : 0;
      longest = Math.max(longest, tune);

      // What has been seen: each shoal on each gear, once its spring is really driving it.
      gears.forEach((g, i) => { if (drives[i] > 0.3) seen.add(`${i}-${g}`); });
      progress = Math.max(progress, seen.size / (SHOALS.length * GEARS.length));
      const together = shoals.inStep();
      if (together > wasInStep) {
        sound.play('step');
        gears.forEach((g, i) => { if (drives[i] > 0.05 && gears.some((other, j) => j !== i && other === g && drives[j] > 0.05)) traces.show(i); });
        if (together === SHOALS.length) water.curtain();
        tell(together === SHOALS.length ? 'All three shoals fall into step.' : 'Two shoals share a gear and fall into step.');
      }
      wasInStep = together;
      if (ideas.update(now())) sound.play('done');

      showState();
      hand.draw(kit.hud.layout(), labelFor(input), notice > 0);
    },
    idle(dt) {
      // Behind the menus the toy keeps itself wound; once the lamp is out, only just.
      for (let i = 0; i < tension.length; i += 1) tension[i] = Math.max(tension[i], over ? 0.3 : 0.6);
      if (!over) room.lit = true;
      hand.clear();
      traces.clear();
      close = false;
      view.update(dt, kit.hud.layout(), 'title', 0, 0);
      run(dt, over ? 0.6 : 0.45);
    },
    snapshot() {
      return {
        score: 0,
        progress,
        health: 1,
        stats: {
          spratSpring: tension[0], mainSpring: tension[1], lanternSpring: tension[2],
          spratGear: gears[0], mainGear: gears[1], lanternGear: gears[2],
          swimsSeen: seen.size, ideasTried: ideas.done, inStep: wasInStep, keyTurns: Math.round(turns * 10) / 10,
          gearsSwapped: swaps, taps, lampLit: room.lit ? 1 : 0, close: close ? 1 : 0,
        },
      };
    },
    resize() { view.snap(); },
    render(renderer) {
      if (kit.quality === 'low') { renderer.render(scene, view.camera); return; }
      renderer.getDrawingBufferSize(drawn);
      const key = `${drawn.x}x${drawn.y}`;
      if (!composer) {
        const target = new THREE.WebGLRenderTarget(drawn.x, drawn.y, { type: THREE.HalfFloatType, samples: 4 });
        composer = new EffectComposer(renderer, target);
        composer.setPixelRatio(1);
        composer.addPass(new RenderPass(scene, view.camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(drawn.x / 2, drawn.y / 2), 0.2, 0.5, 1.4));
        composer.addPass(new OutputPass());
        composedAt = '';
      }
      if (key !== composedAt) { composedAt = key; composer.setSize(drawn.x, drawn.y); }
      composer.render();
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Clockwork Aquarium',
  tagline: 'A wind-up toy for a quiet desk',
  briefing: 'Wind the three keys and the brass fish swim. Swap the gears behind the glass to change how they go. Tap the glass and they scatter. There is no hurry.',
  theme: { accent: '#e0a63f', ink: '#fff2d0', surface: '#1c130b' },
  actions: { primary: 'Press', secondary: 'Tap', jump: 'Next', use: 'Lean in' },
  setup,
};
