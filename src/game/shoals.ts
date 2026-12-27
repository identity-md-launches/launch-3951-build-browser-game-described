// How the fish swim. Each shoal follows the path its gear gives it, as fast as its spring drives it.
// Shoals on the same gear fall into step and share one large path. A tap sends them all bolting, and a
// shoal whose spring has run out sinks to the gravel until it is wound again.
import * as THREE from 'three';
import { GEARS, SHOALS, WATER, clamp, ease, seeded, type GearId } from './data';
import type { FishKit, FishModel } from './fish';

interface Swimmer {
  shoal: number;
  slot: number;
  model: FishModel;
  at: THREE.Vector3;
  speed: THREE.Vector3;
  /** 1 just after a fright, falling to 0. */
  fright: number;
  wave: number;
  key: number;
  roll: number;
  /** Where it lies when it is run down. */
  rest: THREE.Vector3;
  lean: number;
  offset: THREE.Vector3;
  size: number;
}

export interface Shoals {
  /** Returns how many fish were near enough to bolt. */
  scatter(point: THREE.Vector3, power: number): number;
  reset(): void;
  /** drives: 0 to about 1 for each shoal. gears: which gear each is on. */
  update(dt: number, drives: number[], gears: number[]): void;
  /** How many shoals are in step with another. */
  inStep(): number;
  /** How frightened the tank is, 0 to 1, for the sound. */
  readonly swimmers: ReadonlyArray<{ readonly shoal: number; readonly at: THREE.Vector3; readonly fright: number }>;
  /** The place `along` radians on from the head of a shoal, on the path its gear gives it now. */
  route(shoal: number, gear: number, along: number, out: THREE.Vector3): THREE.Vector3;
}

const X = new THREE.Vector3(1, 0, 0);
const UP = new THREE.Vector3(0, 1, 0);

/** The point at phase `s` on a gear's path, round the origin. */
function path(id: GearId, s: number, reach: number, out: THREE.Vector3): THREE.Vector3 {
  if (id === 'ring') return out.set(Math.cos(s) * 1.72 * reach, Math.sin(s) * -0.5 * (0.4 + reach * 0.6), Math.sin(s) * 0.66 * (0.35 + reach * 0.65));
  if (id === 'eight') return out.set(Math.sin(s) * 2.0 * (0.3 + reach * 0.7), Math.sin(s * 2) * 0.62 * (0.4 + reach * 0.6), Math.cos(s) * 0.42);
  if (id === 'quick') return out.set(Math.sin(s) * 2.15, Math.sin(s * 3) * 0.1, Math.cos(s) * 0.6);
  if (id === 'tumble') return out.set(-Math.sin(s) * 2.0, Math.sin(s * 2 + 1) * 0.16, Math.cos(s) * 0.5);
  return out.set(Math.sin(s) * 2.05, Math.sin(s * 2 + 0.6) * 0.2, Math.cos(s) * 0.52);
}

/** The same point in the tank: at the height the shoal keeps, or on the large path that shoals in step share. */
function spot(id: GearId, shoal: number, joined: boolean, s: number, out: THREE.Vector3): THREE.Vector3 {
  const spec = SHOALS[shoal];
  path(id, s, joined ? 1.12 : spec.reach, out);
  out.y += joined ? 2.95 : id === 'tumble' ? spec.homeY + 0.25 : spec.homeY;
  out.z += 0.18;
  return out;
}

/** On these paths fish spread out evenly all the way round. On the others they keep together. */
const spread = (id: GearId): boolean => id === 'ring' || id === 'eight';

export function buildShoals(scene: THREE.Object3D, fishKit: FishKit): Shoals {
  const rnd = seeded(404);
  const swimmers: Swimmer[] = [];
  SHOALS.forEach((spec, shoal) => {
    for (let slot = 0; slot < spec.count; slot += 1) {
      const model = fishKit.make(shoal);
      scene.add(model.group);
      const restX = shoal === 0 ? -2.1 + slot * 0.68 + rnd() * 0.2 : shoal === 1 ? -1.35 + slot * 1.3 : slot === 0 ? -1.9 : 1.85;
      const lift = [0.1, 0.2, 0.24][shoal];
      const size = 0.92 + rnd() * 0.18;
      model.group.scale.setScalar(size);
      swimmers.push({
        shoal, slot, model, size,
        at: new THREE.Vector3(), speed: new THREE.Vector3(),
        fright: 0, wave: rnd() * 6, key: rnd() * 6, roll: 0,
        rest: new THREE.Vector3(restX, WATER.floor + lift, shoal === 0 ? 0.55 + rnd() * 0.4 : shoal === 1 ? 0.05 + rnd() * 0.3 : 0.2),
        lean: (rnd() < 0.5 ? -1 : 1) * (0.7 + rnd() * 0.4),
        offset: new THREE.Vector3(0, (rnd() - 0.5) * (shoal === 0 ? 0.42 : 0.2), (rnd() - 0.5) * (shoal === 0 ? 0.5 : 0.24)),
      });
    }
  });

  const phase = SHOALS.map(() => 0);
  let together = 0;
  let shared = SHOALS.map(() => false);
  const target = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  const push = new THREE.Vector3();
  const heading = new THREE.Vector3();
  const across = new THREE.Vector3();
  const upward = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  const wanted = new THREE.Quaternion();
  const rolled = new THREE.Quaternion();

  return {
    swimmers,
    inStep: () => together,
    route: (shoal, gear, along, out) => spot(GEARS[gear].id, shoal, shared[shoal], phase[shoal] + along, out),
    reset() {
      phase.forEach((_, i) => { phase[i] = i * 1.9; });
      for (const f of swimmers) {
        f.at.copy(f.rest);
        f.speed.set(0, 0, 0);
        f.fright = 0;
        f.roll = 0;
        f.model.group.quaternion.setFromAxisAngle(UP, f.slot % 2 === 0 ? 0.3 : Math.PI - 0.4);
      }
    },
    scatter(point, power) {
      let bolted = 0;
      for (const f of swimmers) {
        push.copy(f.at).sub(point);
        const d = push.length();
        const near = clamp(1.25 - d / 3.4, 0.16, 1) * power;
        if (near > 0.4) bolted += 1;
        push.y = push.y * 0.8 + (Math.random() - 0.4) * 0.5;
        push.z = Math.min(push.z, 0.2) - 0.1 + (Math.random() - 0.5) * 0.5;
        push.x += (Math.random() - 0.5) * 0.5;
        push.normalize().multiplyScalar(5.4 * near);
        f.speed.add(push);
        f.fright = Math.max(f.fright, near);
      }
      return bolted;
    },
    update(dt, drives, gears) {
      // Shoals on the same gear, both running, fall into step: they share the phase of the first.
      const lead = SHOALS.map((_, i) => i);
      together = 0;
      for (let i = 0; i < SHOALS.length; i += 1) {
        if (drives[i] <= 0.05) continue;
        for (let j = 0; j < i; j += 1) if (drives[j] > 0.05 && gears[j] === gears[i]) { lead[i] = lead[j]; break; }
      }
      const members = SHOALS.map((_, i) => SHOALS.reduce((n, s, j) => (lead[j] === i ? n + s.count : n), 0));
      shared = SHOALS.map((_, i) => lead.filter((l) => l === lead[i]).length > 1);
      together = shared.filter(Boolean).length;
      const placed = SHOALS.map(() => 0);
      SHOALS.forEach((_, i) => {
        if (lead[i] !== i) return;
        let sum = 0;
        let n = 0;
        lead.forEach((l, j) => { if (l === i) { sum += drives[j]; n += 1; } });
        phase[i] += GEARS[gears[i]].pace * (sum / Math.max(1, n)) * dt;
      });
      SHOALS.forEach((_, i) => { if (lead[i] !== i) phase[i] = phase[lead[i]]; });

      for (const f of swimmers) {
        const gear = GEARS[gears[f.shoal]];
        const drive = drives[f.shoal];
        const joined = shared[f.shoal];
        const group = lead[f.shoal];
        const position = placed[group];
        placed[group] += 1;
        const count = members[group];
        const gap = spread(gear.id) ? (Math.PI * 2) / count : joined ? 0.3 : f.shoal === 0 ? 0.17 : 0.42;
        const s = phase[f.shoal] - position * gap;
        const alive = drive > 0.03;

        f.fright = Math.max(0, f.fright - dt / 1.5);
        if (alive) {
          spot(gear.id, f.shoal, joined, s, target);
          spot(gear.id, f.shoal, joined, s + 0.03, ahead).sub(target).multiplyScalar((gear.pace * drive) / 0.03);
          const loose = spread(gear.id) ? 0.3 : 1;
          target.addScaledVector(f.offset, loose);
          // A tired spring lets its fish hang lower in the water.
          target.y -= (1 - Math.min(1, drive * 1.35)) * (target.y - WATER.low) * 0.55;
        } else {
          target.copy(f.rest);
          ahead.set(0, 0, 0);
        }
        const calm = (1 - f.fright) * (1 - f.fright);
        const pull = alive ? 7 * calm : 1.1 * calm;
        const drag = alive ? 4.6 * calm + 1.1 : 2.4;
        push.copy(target).sub(f.at).multiplyScalar(pull);
        push.addScaledVector(ahead, drag * (alive ? 1 : 0)).addScaledVector(f.speed, -drag);
        // Fish keep a little water between them.
        for (const other of swimmers) {
          if (other === f) continue;
          across.copy(f.at).sub(other.at);
          const room = f.shoal === 0 && other.shoal === 0 ? 0.24 : 0.52;
          const d = across.length();
          if (d < room && d > 0.001) push.addScaledVector(across, ((room - d) / d) * 14);
        }
        const strength = push.length();
        if (strength > 16) push.multiplyScalar(16 / strength);
        f.speed.addScaledVector(push, dt);
        f.at.addScaledVector(f.speed, dt);
        const low = alive ? WATER.low : f.rest.y;
        if (f.at.x > WATER.x) { f.at.x = WATER.x; f.speed.x *= -0.4; } else if (f.at.x < -WATER.x) { f.at.x = -WATER.x; f.speed.x *= -0.4; }
        if (f.at.y > WATER.high) { f.at.y = WATER.high; f.speed.y *= -0.3; } else if (f.at.y < low) { f.at.y += (low - f.at.y) * ease(5, dt); if (f.speed.y < 0) f.speed.y *= 0.8; }
        if (f.at.z > WATER.front) { f.at.z = WATER.front; f.speed.z *= -0.4; } else if (f.at.z < WATER.back) { f.at.z = WATER.back; f.speed.z *= -0.4; }

        // Facing: along the way it is going, flattened, with the roll its gear asks for.
        const pace = f.speed.length();
        heading.copy(f.speed);
        heading.y *= 0.6;
        const body = f.model.group;
        if (pace < 0.12 || !alive) { heading.copy(X).applyQuaternion(body.quaternion); heading.y *= alive ? 1 : 0.6; }
        heading.normalize();
        const roll = !alive ? f.lean : gear.id === 'tumble' ? Math.PI : 0;
        f.roll += (roll - f.roll) * ease(alive ? 2.6 : 1.4, dt);
        across.crossVectors(heading, UP);
        if (across.lengthSq() < 0.001) across.set(0, 0, 1);
        across.normalize();
        upward.crossVectors(across, heading);
        basis.makeBasis(heading, upward, across);
        wanted.setFromRotationMatrix(basis).multiply(rolled.setFromAxisAngle(X, f.roll));
        body.quaternion.slerp(wanted, ease(7 + f.fright * 8, dt));
        body.position.copy(f.at);

        const effort = alive ? clamp(pace / 2.2 + f.fright * 0.8, 0.12, 1.3) : f.fright * 0.5;
        f.wave += dt * (alive ? 3 + effort * 17 : f.fright * 14);
        f.key += dt * drive * (alive ? 2.6 + effort * 3 : 0);
        f.model.pose(f.wave, effort, f.key);
      }
    },
  };
}
