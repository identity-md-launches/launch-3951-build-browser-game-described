// The case: a mahogany and brass base with three keys on their dials, a maker's plate, a window onto
// the music box, and the glass tank above with its brass frame and back plate.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { COLUMN, MAIN, ease, seeded } from './data';
import { gearShape } from './gears';
import { type Materials, Weld } from './materials';
import { DIAL_FROM, DIAL_SWEEP, dial, nameplate, sheen } from './textures';

export const KEY_Y = 0.74;
export const FRONT = 1.52;
/** The front pane: where a tap lands. */
export const PANE = { left: -2.8, right: 2.8, low: 1.52, high: 4.42, z: 1.24 };

export interface Key {
  readonly world: THREE.Vector3;
  /** Turned by the hand this frame, in radians. */
  wind(turn: number): void;
  /** The spring has come to the top: the dial lights up. */
  full(): void;
  /** The rim of its dial, for effects. */
  readonly rim: number;
  /** Pressed while it is already full: the key only knocks against its stop. */
  knock(): void;
}

export interface Machine {
  keys: Key[];
  /** tensions and drives for the three springs; notes: how far the music box has played. */
  update(dt: number, tensions: number[], drives: number[], barrel: number): void;
}

export function buildMachine(kit: Kit, scene: THREE.Object3D, mats: Materials): Machine {
  // ---- the base ------------------------------------------------------------
  const base = new Weld();
  base.add(mats.mahogany, new RoundedBoxGeometry(6.2, 1.08, 2.9, 3, 0.06), { y: 0.72 });
  base.add(mats.brass, new RoundedBoxGeometry(6.42, 0.13, 3.1, 2, 0.05), { y: 0.17 });
  base.add(mats.brass, new RoundedBoxGeometry(6.36, 0.12, 3.02, 2, 0.05), { y: 1.31 });
  base.add(mats.brass, new RoundedBoxGeometry(6.02, 0.14, 2.7, 2, 0.05), { y: 1.42 });
  for (const x of [-2.9, 2.9]) for (const z of [-1.3, 1.3]) base.add(mats.brass, new THREE.SphereGeometry(0.17, 18, 12), { x, y: 0.05, z, sy: 0.75 });
  for (const x of [-3.0, 3.0]) base.add(mats.brass, new RoundedBoxGeometry(0.12, 0.98, 0.12, 2, 0.03), { x, y: 0.74, z: 1.4 });
  for (let i = 0; i < 22; i += 1) base.add(mats.oldBrass, new THREE.SphereGeometry(0.024, 8, 6), { x: -3.05 + (i / 21) * 6.1, y: 1.31, z: 1.515 });
  base.build(scene);

  const plate = nameplate(kit);
  const plateMaterial = new THREE.MeshStandardMaterial({ map: plate, bumpMap: plate, bumpScale: 1.2, metalness: 0.7, roughness: 0.36 });
  const sign = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.36, 0.04, 2, 0.015), plateMaterial);
  sign.position.set(-COLUMN / 2 - 0.035, KEY_Y, 1.47);
  sign.receiveShadow = true;
  scene.add(sign);

  // ---- the music box window --------------------------------------------------
  const music = new THREE.Group();
  music.position.set(COLUMN / 2 + 0.035, KEY_Y, 1.44);
  music.scale.setScalar(0.8);
  scene.add(music);
  const frame = new Weld();
  frame.add(mats.iron, new THREE.PlaneGeometry(0.76, 0.42), { z: 0.015 });
  for (const s of [-1, 1]) {
    frame.add(mats.brass, new RoundedBoxGeometry(0.86, 0.05, 0.24, 2, 0.02), { y: s * 0.235, z: 0.06 });
    frame.add(mats.brass, new RoundedBoxGeometry(0.05, 0.5, 0.24, 2, 0.02), { x: s * 0.405, z: 0.06 });
  }
  // The comb: steel teeth, long to short.
  for (let i = 0; i < 17; i += 1) frame.add(mats.steel, new THREE.BoxGeometry(0.028, 0.13 - i * 0.003, 0.014), { x: -0.31 + i * 0.0385, y: 0.12 + i * 0.0015, z: 0.2, rx: 0.35 });
  frame.build(music, false, true);
  const barrel = new THREE.Group();
  const pins = new Weld();
  pins.add(mats.brass, new THREE.CylinderGeometry(0.135, 0.135, 0.7, 30).rotateZ(Math.PI / 2));
  const rnd = seeded(12);
  for (let i = 0; i < 120; i += 1) {
    const a = rnd() * Math.PI * 2;
    pins.add(mats.steel, new THREE.BoxGeometry(0.012, 0.03, 0.012), { x: -0.31 + Math.floor(rnd() * 17) * 0.0385, y: Math.cos(a) * 0.142, z: Math.sin(a) * 0.142, rx: a });
  }
  pins.build(barrel, false, true);
  barrel.position.set(0, -0.03, 0.09);
  music.add(barrel);

  // ---- the keys ----------------------------------------------------------------
  const keyShape = new THREE.Group();
  const bow = new Weld();
  bow.add(mats.brass, new THREE.CylinderGeometry(0.05, 0.05, 0.34, 14).rotateX(Math.PI / 2), { z: 0.17 });
  bow.add(mats.brass, new THREE.CylinderGeometry(0.085, 0.085, 0.1, 18).rotateX(Math.PI / 2), { z: 0.33 });
  for (const s of [-1, 1]) {
    bow.add(mats.brass, new THREE.TorusGeometry(0.135, 0.042, 12, 28), { x: s * 0.2, z: 0.34, sy: 0.92 });
    bow.add(mats.brass, new THREE.CylinderGeometry(0.03, 0.045, 0.1, 10).rotateZ(Math.PI / 2), { x: s * 0.06, z: 0.34 });
  }
  bow.build(keyShape);
  const enamel = new THREE.MeshStandardMaterial({ color: 0x9c2f22, roughness: 0.4, metalness: 0.2, map: mats.metal });
  const springs = [-1, 0, 1].map((side, i) => {
    const post = new THREE.Group();
    post.position.set(side * COLUMN, KEY_Y, 1.45);
    scene.add(post);
    const size = i === MAIN ? 1.1 : 0.95;
    const picture = dial(kit, i === MAIN);
    const look = new THREE.MeshStandardMaterial({ map: picture, roughness: 0.4, metalness: 0.02, bumpMap: picture, bumpScale: 0.2, emissive: 0xffb050, emissiveMap: picture, emissiveIntensity: 0 });
    const face = new Weld();
    face.add(mats.brass, new THREE.TorusGeometry(0.46 * size, 0.045, 12, 48), { z: 0.03 });
    face.add(mats.brass, new THREE.CylinderGeometry(0.47 * size, 0.49 * size, 0.05, 40).rotateX(Math.PI / 2), { z: 0 });
    face.add(look, new THREE.CircleGeometry(0.45 * size, 44), { z: 0.03 });
    face.add(mats.brass, new THREE.CylinderGeometry(0.12, 0.14, 0.06, 24).rotateX(Math.PI / 2), { z: 0.055 });
    face.build(post);
    const needle = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.3, 4).rotateZ(-Math.PI / 2).translate(0.27 * size, 0, 0), enamel);
    needle.position.z = 0.05;
    post.add(needle);
    const key = keyShape.clone();
    key.scale.set(size, size, 0.8);
    key.position.z = 0.04;
    post.add(key);
    return { needle, key, look, shown: 0, turn: side * 0.5 + 0.35, pull: 0, flash: 0, jar: 0 };
  });

  // ---- the tank ------------------------------------------------------------------
  const tank = new Weld();
  for (const x of [-2.85, 2.85]) {
    for (const z of [-1.24, 1.24]) {
      tank.add(mats.brass, new RoundedBoxGeometry(0.13, 3.1, 0.13, 2, 0.03), { x, y: 2.98, z });
      tank.add(mats.brass, new THREE.SphereGeometry(0.1, 16, 12), { x, y: 4.72, z });
      tank.add(mats.brass, new THREE.CylinderGeometry(0.045, 0.08, 0.08, 14), { x, y: 4.62, z });
    }
  }
  for (const z of [-1.24, 1.24]) tank.add(mats.brass, new RoundedBoxGeometry(5.86, 0.14, 0.15, 2, 0.04), { y: 4.52, z });
  for (const x of [-2.85, 2.85]) tank.add(mats.brass, new RoundedBoxGeometry(0.15, 0.14, 2.5, 2, 0.04), { x, y: 4.52 });
  for (let i = 0; i < 15; i += 1) tank.add(mats.oldBrass, new THREE.SphereGeometry(0.02, 8, 6), { x: -2.6 + (i / 14) * 5.2, y: 4.52, z: 1.32 });
  tank.build(scene);

  // The back plate: old blue-green metal, with the slow train of the clock on it.
  const patina = new THREE.MeshStandardMaterial({ color: 0x2c5a58, map: mats.metal, bumpMap: mats.metal, bumpScale: 1, metalness: 0.45, roughness: 0.6 });
  const back = new THREE.Mesh(new THREE.BoxGeometry(5.7, 3, 0.05), patina);
  back.position.set(0, 2.95, -1.2);
  back.receiveShadow = true;
  scene.add(back);
  const train = [
    { x: -0.92, y: 2.52, r: 0.5, n: 30, way: 0.32, m: mats.oldBrass },
    { x: 0.92, y: 2.4, r: 0.56, n: 34, way: -0.28, m: mats.oldBrass },
    { x: -0.9, y: 3.98, r: 0.3, n: 18, way: -0.55, m: mats.copper },
    { x: 0.9, y: 3.95, r: 0.33, n: 20, way: 0.5, m: mats.copper },
    { x: 0.02, y: 2.3, r: 0.4, n: 24, way: 0.42, m: mats.oldBrass },
  ].map((g) => {
    const mesh = new THREE.Mesh(gearShape(g.n, g.r, 0.05, g.r > 0.35 ? 5 : 4), g.m);
    mesh.position.set(g.x, g.y, -1.12);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return { mesh, way: g.way };
  });

  // The panes. A faint tint, and a painted sheen on the front.
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xcfeae2, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide, specularIntensity: 0 });
  const pane = (w: number, x: number, z: number, turn: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.98), glass);
    mesh.position.set(x, 2.98, z);
    mesh.rotation.y = turn;
    mesh.renderOrder = 5;
    scene.add(mesh);
  };
  pane(5.6, 0, PANE.z, 0);
  pane(2.4, -2.85, 0, Math.PI / 2);
  pane(2.4, 2.85, 0, Math.PI / 2);
  const shine = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.95), new THREE.MeshBasicMaterial({ map: sheen(kit), transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }));
  shine.position.set(0, 2.98, PANE.z + 0.01);
  shine.renderOrder = 6;
  scene.add(shine);

  let time = 0;
  return {
    keys: springs.map((s, i) => ({
      world: new THREE.Vector3((i - 1) * COLUMN, KEY_Y, FRONT + 0.2),
      rim: 0.47 * (i === MAIN ? 1.1 : 0.95),
      wind(turn: number) { s.turn -= turn; s.pull = 1; },
      full() { s.flash = 1; },
      knock() { s.jar = 1; },
    })),
    update(dt, tensions, drives, played) {
      time += dt;
      springs.forEach((s, i) => {
        s.shown += (tensions[i] - s.shown) * ease(9, dt);
        s.pull = Math.max(0, s.pull - dt * 5);
        s.turn += drives[i] * dt * 0.22;
        const shiver = drives[i] > 0.02 && drives[i] < 0.6 ? Math.sin(time * 23) * 0.012 : 0;
        s.needle.rotation.z = -(DIAL_FROM + DIAL_SWEEP * s.shown) + shiver;
        s.flash = Math.max(0, s.flash - dt * 0.9);
        s.jar = Math.max(0, s.jar - dt * 3.5);
        s.look.emissiveIntensity = s.pull * 0.22 + s.flash * s.flash * 0.75;
        s.key.rotation.z = s.turn - Math.sin(s.jar * 16) * s.jar * 0.09;
        s.key.position.z = 0.04 + s.pull * 0.03;
      });
      for (const g of train) g.mesh.rotation.z += g.way * drives[MAIN] * dt;
      barrel.rotation.x = played;
    },
  };
}
