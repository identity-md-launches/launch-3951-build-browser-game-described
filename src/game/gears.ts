// The three spindles on the back plate. Each carries one gear, driven by a small pinion below it.
// Pressing one draws the gear back through the plate and brings the next one out.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { COLUMN, GEARS, ease } from './data';
import { type Materials, Weld } from './materials';
import { gearFace } from './textures';

export const SPINDLE_Y = 3.42;
const SPINDLE_Z = -0.96;
const PINION = 0.15;

/** A toothed wheel with spokes cut out of it, flat to the z axis and centred. */
export function gearShape(teeth: number, radius: number, depth: number, spokes: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const tooth = Math.min(0.09, (radius * Math.PI) / teeth * 0.62);
  const inner = radius - tooth;
  for (let i = 0; i < teeth; i += 1) {
    const a = (i / teeth) * Math.PI * 2;
    const step = (Math.PI * 2) / teeth;
    const points: Array<[number, number]> = [[inner, 0], [inner, 0.22], [radius, 0.36], [radius, 0.66], [inner, 0.8]];
    for (const [r, f] of points) {
      const x = Math.cos(a + step * f) * r;
      const y = Math.sin(a + step * f) * r;
      if (i === 0 && f === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
  }
  shape.closePath();
  const outer = inner * 0.84;
  const hub = inner * 0.56;
  for (let i = 0; i < spokes; i += 1) {
    const from = (i / spokes) * Math.PI * 2 + 0.16;
    const to = ((i + 1) / spokes) * Math.PI * 2 - 0.16;
    const hole = new THREE.Path();
    hole.absarc(0, 0, outer, from, to, false);
    hole.absarc(0, 0, hub, to, from, true);
    hole.closePath();
    shape.holes.push(hole);
  }
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1, curveSegments: 10 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

export interface Spindle {
  gear: number;
  readonly world: THREE.Vector3;
  /** The visible radius of the wheel, for the hand to find it by. */
  radius(): number;
  /** Bring the next gear round. False while one is already on its way. */
  swap(): boolean;
  set(gear: number): void;
  /** `turn` is how far the wheel turns this frame, in radians. */
  update(dt: number, turn: number): void;
}

export function buildSpindles(kit: Kit, scene: THREE.Object3D, mats: Materials): Spindle[] {
  const shapes = GEARS.map((g) => gearShape(g.teeth, g.radius, 0.09, g.teeth > 18 ? 6 : 4));
  const faces = GEARS.map((g) => {
    const face = gearFace(kit, g.id, g.enamel);
    return new THREE.MeshStandardMaterial({ color: 0x8c8c8c, map: face, roughness: 0.7, metalness: 0, bumpMap: face, bumpScale: 0.2, envMapIntensity: 0.4, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: 0.03 });
  });
  const pinionShape = gearShape(8, PINION, 0.09, 0);

  return [-1, 0, 1].map((side) => {
    const x = side * COLUMN;
    const holder = new THREE.Group();
    holder.position.set(x, SPINDLE_Y, SPINDLE_Z);
    scene.add(holder);

    // The port the wheel comes out of: a dark hole with a brass rim.
    const port = new Weld();
    port.add(mats.brass, new THREE.TorusGeometry(0.74, 0.045, 10, 48), { z: -0.2 });
    port.add(mats.iron, new THREE.CircleGeometry(0.73, 48), { z: -0.215 });
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      port.add(mats.brass, new THREE.SphereGeometry(0.026, 8, 6), { x: Math.cos(a) * 0.82, y: Math.sin(a) * 0.82, z: -0.2 });
    }
    port.build(holder, false, true);

    const wheel = new THREE.Group();
    holder.add(wheel);
    const wheels = GEARS.map((g, i) => {
      const one = new THREE.Group();
      const body = new THREE.Mesh(shapes[i], mats.brass);
      body.castShadow = true;
      body.receiveShadow = true;
      const boss = new THREE.Mesh(new THREE.CylinderGeometry(g.radius * 0.52, g.radius * 0.56, 0.07, 32).rotateX(Math.PI / 2), mats.copper);
      boss.position.z = 0.06;
      const face = new THREE.Mesh(new THREE.CircleGeometry(g.radius * 0.5, 36), faces[i]);
      face.position.z = 0.097;
      one.add(body, boss, face);
      wheel.add(one);
      return { one, body, boss };
    });

    const pinion = new THREE.Mesh(pinionShape, mats.steel);
    pinion.castShadow = true;
    holder.add(pinion);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 10), mats.oldBrass);
    rod.castShadow = true;
    holder.add(rod);

    let gear = 0;
    let coming = -1;
    /** 0 seated, 1 fully drawn back. */
    let back = 0;
    let turned = side;
    const show = () => wheels.forEach((w, i) => { w.one.visible = i === gear; });
    const place = () => {
      // The pinion slides on its arm to meet whichever wheel is seated.
      const reach = GEARS[gear].radius + PINION - 0.035;
      pinion.position.y = -reach;
      const end = 1.5 - SPINDLE_Y;
      rod.position.set(0, (-reach + end) / 2, -0.03);
      rod.scale.y = Math.max(0.1, -reach - end);
    };
    show();
    place();

    const spindle: Spindle = {
      gear,
      world: new THREE.Vector3(x, SPINDLE_Y, SPINDLE_Z + 0.1),
      radius: () => GEARS[gear].radius,
      swap() {
        if (coming >= 0) return false;
        coming = (gear + 1) % GEARS.length;
        // The shoal takes up the new gear at once; the wheel follows.
        spindle.gear = coming;
        return true;
      },
      set(next) { gear = next; coming = -1; back = 0; spindle.gear = next; show(); place(); },
      update(dt, turn) {
        if (coming >= 0) {
          back = Math.min(1, back + dt * 4.2);
          if (back === 1) { gear = coming; coming = -1; show(); place(); }
        } else if (back > 0) back = Math.max(0, back - dt * 3.4);
        const s = back * back * (3 - 2 * back);
        wheel.position.z = -s * 0.26;
        wheel.scale.setScalar(1 - s * 0.86);
        const spec = GEARS[gear];
        turned += turn * (0.6 / spec.radius);
        const w = wheels[gear];
        w.body.rotation.z = turned + s * 3;
        w.boss.rotation.z = turned;
        pinion.rotation.z = -turned * (spec.radius / PINION);
        // The enamel face stays upright so its sign can always be read, rocking a little as it runs.
        const face = w.one.children[2];
        face.rotation.z += (Math.sin(turned * 2) * 0.12 - face.rotation.z) * ease(8, dt);
      },
    };
    return spindle;
  });
}
