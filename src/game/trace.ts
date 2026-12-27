// The way a gear sends its shoal, drawn in the water as a string of lights: bright for a few seconds
// after a gear is swapped, and faint while the hand rests on that gear or on the key that drives it.
// It answers a press at once, and shows which key, gear and fish belong together.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { SHOALS, clamp, ease } from './data';
import type { Shoals } from './shoals';
import { glow } from './textures';

export interface Traces {
  /** Draw a shoal's path from its first fish onward. */
  show(shoal: number): void;
  clear(): void;
  /** hover: the shoal the hand's part belongs to, or -1. */
  update(dt: number, shoals: Shoals, gears: number[], hover: number): void;
}

const BEADS = 84;
const LASTS = 3.4;
/** The colours of the fish, lightened. */
const TONES = [0xff8a66, 0xffce6a, 0x7cc4ff];

export function buildTraces(kit: Kit, scene: THREE.Object3D): Traces {
  const map = glow(kit);
  const point = new THREE.Vector3();
  const lines = SHOALS.map((_, i) => {
    const at = new THREE.BufferAttribute(new Float32Array(BEADS * 3), 3);
    const tint = new THREE.BufferAttribute(new Float32Array(BEADS * 3), 3);
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', at);
    shape.setAttribute('color', tint);
    const points = new THREE.Points(shape, new THREE.PointsMaterial({ map, vertexColors: true, size: 0.36, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    points.frustumCulled = false;
    points.visible = false;
    scene.add(points);
    return { at, tint, points, tone: new THREE.Color(TONES[i]), age: LASTS, faint: 0 };
  });
  return {
    show(shoal) { lines[shoal].age = 0; },
    clear() { for (const line of lines) { line.age = LASTS; line.faint = 0; line.points.visible = false; } },
    update(dt, shoals, gears, hover) {
      lines.forEach((line, i) => {
        line.age = Math.min(LASTS, line.age + dt);
        line.faint += ((hover === i ? 0.3 : 0) - line.faint) * ease(6, dt);
        const bright = clamp((LASTS - line.age) / 1.4, 0, 1);
        line.points.visible = bright > 0 || line.faint > 0.01;
        if (!line.points.visible) return;
        for (let n = 0; n < BEADS; n += 1) {
          const u = n / BEADS;
          shoals.route(i, gears[i], u * Math.PI * 2, point);
          line.at.setXYZ(n, point.x, point.y, point.z);
          // The light runs out along the path once, then the whole of it fades.
          const lead = line.age / 0.7 - u;
          const drawn = lead < 0 ? 0 : bright * (0.8 + 1.6 * Math.exp(-lead * 7));
          const level = Math.max(drawn, line.faint);
          line.tint.setXYZ(n, line.tone.r * level, line.tone.g * level, line.tone.b * level);
        }
        line.at.needsUpdate = true;
        line.tint.needsUpdate = true;
      });
    },
  };
}
