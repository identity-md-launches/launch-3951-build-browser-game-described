// The room's own small life: steam off the tea, and a moth that circles the lamp while it is lit and
// comes down to the glow of the glass when it is not. A tap on the glass sends it up again.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ease } from './data';
import { PANE } from './machine';
import type { Materials } from './materials';
import { Weld } from './materials';
import { glow, wing } from './textures';

export interface Company {
  startle(): void;
  /** lamp: 1 lit, 0 dark. */
  update(dt: number, lamp: number): void;
}

const CUP = new THREE.Vector3(4.85, 0.42, 1.2);
const LAMP = new THREE.Vector3(0.55, 5.32, 0.35);
const PERCH = new THREE.Vector3(-2.2, 3.7, PANE.z + 0.05);

export function buildCompany(kit: Kit, scene: THREE.Object3D, mats: Materials): Company {
  // ---- steam ---------------------------------------------------------------------
  const soft = glow(kit);
  const wisps = Array.from({ length: 6 }, (_, i) => {
    const material = new THREE.SpriteMaterial({ map: soft, color: 0xffe2bd, transparent: true, opacity: 0, depthWrite: false });
    const sprite = new THREE.Sprite(material);
    scene.add(sprite);
    return { sprite, material, age: i / 6 };
  });

  // ---- the moth ------------------------------------------------------------------
  const moth = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0xb9a07a, map: mats.ribs, bumpMap: mats.ribs, bumpScale: 0.6, roughness: 0.95 });
  const body = new Weld();
  body.add(fur, new THREE.CapsuleGeometry(0.022, 0.09, 4, 10));
  body.add(fur, new THREE.SphereGeometry(0.024, 10, 8), { y: 0.075 });
  for (const s of [-1, 1]) body.add(mats.iron, new THREE.CylinderGeometry(0.002, 0.003, 0.08, 5), { x: s * 0.02, y: 0.12, rz: -s * 0.5 });
  body.build(moth);
  const dusty = wing(kit);
  const sail = new THREE.MeshStandardMaterial({ color: 0x9a9a9a, map: dusty, bumpMap: dusty, bumpScale: 0.3, roughness: 0.9, alphaTest: 0.5, side: THREE.DoubleSide });
  const wings = [-1, 1].map((s) => {
    const hinge = new THREE.Group();
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.24).translate(0.1, 0, 0), sail);
    mesh.scale.x = s;
    mesh.castShadow = true;
    hinge.add(mesh);
    moth.add(hinge);
    return { hinge, side: s };
  });
  moth.position.set(LAMP.x + 1.4, LAMP.y - 0.2, LAMP.z + 0.9);
  scene.add(moth);

  const goal = new THREE.Vector3();
  const before = new THREE.Vector3();
  let time = 0;
  let round = 0;
  let flap = 0;
  let alarm = 0;
  let resting = 0;
  return {
    startle() { alarm = 1; },
    update(dt, lamp) {
      time += dt;
      for (const w of wisps) {
        w.age = (w.age + dt * 0.17) % 1;
        const t = w.age;
        w.sprite.position.set(CUP.x + Math.sin(time * 0.5 + t * 5) * 0.12 * t, CUP.y + t * 1.15, CUP.z);
        w.sprite.scale.set(0.34 + t * 0.4, 0.5 + t * 0.5, 1);
        w.material.opacity = Math.sin(t * Math.PI) * (0.03 + lamp * 0.1);
      }

      alarm = Math.max(0, alarm - dt * 0.35);
      const calm = kit.reducedMotion ? 0.35 : 1;
      const toLamp = lamp > 0.5 || alarm > 0;
      round += dt * calm * (1.5 + alarm * 2);
      if (toLamp) {
        goal.set(LAMP.x + Math.cos(round) * (1.35 + Math.sin(round * 0.37) * 0.3), LAMP.y - 0.3 + Math.sin(round * 1.7) * 0.32, LAMP.z + 0.75 + Math.sin(round) * 0.7);
      } else goal.copy(PERCH);
      before.copy(moth.position);
      moth.position.lerp(goal, ease(toLamp ? 2.6 : 1.5, dt));
      const landed = !toLamp && moth.position.distanceTo(PERCH) < 0.12;
      resting += ((landed ? 1 : 0) - resting) * ease(4, dt);
      const drift = moth.position.x - before.x;
      moth.rotation.z += ((landed ? 0.3 : THREE.MathUtils.clamp((-drift / Math.max(dt, 0.001)) * 0.35, -0.9, 0.9)) - moth.rotation.z) * ease(5, dt);
      moth.rotation.x = -0.5 * (1 - resting);
      // At rest the wings lie open and breathe; in the air they beat.
      flap += dt * (landed ? 1.2 : 30 * calm);
      const open = landed ? 0.25 + Math.sin(flap) * 0.2 : Math.sin(flap) * 0.95;
      for (const w of wings) w.hinge.rotation.y = -w.side * open;
    },
  };
}
