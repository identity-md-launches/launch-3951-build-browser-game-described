// Two small effects that leave the machine: glints of brass thrown by a click, a full spring or a wheel
// going home, and the notes of the tune, which rise from the music box window as each one is plucked.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { COLUMN, seeded } from './data';
import { glow, noteSign } from './textures';

export interface Sparks {
  /** Glints flying out from a point, or from a circle of `radius` round it. */
  burst(at: THREE.Vector3, count: number, radius: number): void;
  /** One note of the tune: 0 the melody, 1 the sprats' thread, 2 the lanternfish's bass. */
  note(voice: number, backward: boolean): void;
  clear(): void;
  update(dt: number): void;
}

const GLINTS = 120;
const NOTES = 12;
/** The colours the three shoals have everywhere else. */
const VOICES = [0xffce6a, 0xff8a66, 0x7cc4ff];
const WINDOW = new THREE.Vector3(COLUMN / 2 + 0.035, 0.98, 1.78);

export function buildSparks(kit: Kit, scene: THREE.Object3D): Sparks {
  const rnd = seeded(77);
  const at = new THREE.BufferAttribute(new Float32Array(GLINTS * 3), 3);
  const tint = new THREE.BufferAttribute(new Float32Array(GLINTS * 3), 3);
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', at);
  shape.setAttribute('color', tint);
  const look = new THREE.PointsMaterial({ map: glow(kit), vertexColors: true, size: 0.13, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(shape, look);
  points.frustumCulled = false;
  points.renderOrder = 7;
  points.visible = false;
  scene.add(points);
  const glints = Array.from({ length: GLINTS }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, lasts: 1 }));
  let next = 0;

  const sign = noteSign(kit);
  const notes = Array.from({ length: NOTES }, () => {
    const material = new THREE.SpriteMaterial({ map: sign, transparent: true, opacity: 0, depthWrite: false });
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    sprite.renderOrder = 7;
    scene.add(sprite);
    return { sprite, material, age: 9, lasts: 1.9, x: 0, phase: 0, size: 0.2, falls: false };
  });
  let turn = 0;

  return {
    burst(from, count, radius) {
      const many = kit.reducedMotion ? Math.ceil(count / 4) : kit.quality === 'low' ? Math.ceil(count / 2) : count;
      for (let i = 0; i < many; i += 1) {
        const g = glints[next];
        next = (next + 1) % GLINTS;
        const a = ((i + rnd() * 0.8) / many) * Math.PI * 2;
        const speed = 0.5 + rnd() * 0.9;
        g.x = from.x + Math.cos(a) * radius;
        g.y = from.y + Math.sin(a) * radius;
        g.z = from.z;
        g.vx = Math.cos(a) * speed;
        g.vy = Math.sin(a) * speed + 0.3;
        g.vz = 0.2 + rnd() * 0.5;
        g.lasts = 0.35 + rnd() * 0.45;
        g.life = g.lasts;
      }
      points.visible = true;
    },
    note(voice, backward) {
      // With less motion asked for, only the melody shows, and it does not drift (see update).
      if (voice > 0 && (kit.reducedMotion || kit.quality === 'low')) return;
      const n = notes[turn];
      turn = (turn + 1) % NOTES;
      n.age = 0;
      n.falls = backward;
      n.lasts = voice === 0 ? 2 : 1.4;
      n.size = voice === 0 ? 0.24 : 0.16;
      n.x = WINDOW.x + (rnd() - 0.5) * 0.5;
      n.phase = rnd() * 6;
      n.material.color.setHex(VOICES[voice]);
    },
    clear() {
      for (const g of glints) g.life = 0;
      for (const n of notes) { n.age = 9; n.sprite.visible = false; }
      points.visible = false;
    },
    update(dt) {
      if (points.visible) {
        let alive = 0;
        glints.forEach((g, i) => {
          g.life = Math.max(0, g.life - dt);
          if (g.life > 0) {
            alive += 1;
            g.vy -= dt * 2.4;
            g.x += g.vx * dt;
            g.y += g.vy * dt;
            g.z += g.vz * dt;
          }
          const level = (g.life / g.lasts) * 1.5;
          at.setXYZ(i, g.x, g.y, g.z);
          tint.setXYZ(i, level, level * 0.72, level * 0.32);
        });
        at.needsUpdate = true;
        tint.needsUpdate = true;
        points.visible = alive > 0;
      }
      for (const n of notes) {
        n.age += dt;
        const t = n.age / n.lasts;
        n.sprite.visible = t < 1;
        if (t >= 1) continue;
        // Forward, a note leaves the box and rises; backward, it comes down upside down and goes in.
        const up = kit.reducedMotion ? 0.35 : n.falls ? 1 - t : t;
        n.sprite.position.set(n.x + Math.sin(n.phase + up * 5) * 0.1 * up, WINDOW.y + up * 1.05, WINDOW.z);
        n.sprite.scale.setScalar(n.size * (0.75 + up * 0.35));
        n.material.rotation = (n.falls ? Math.PI : 0) + Math.sin(n.phase + n.age * 2.2) * 0.22;
        n.material.opacity = 0.9 * Math.min(1, t * 7) * Math.min(1, (1 - t) * 2.2);
      }
    },
  };
}
