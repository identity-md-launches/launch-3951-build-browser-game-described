// The desk, the wall behind it, the reading lamp and its light, and the things left lying about.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { ease } from './data';
import { gearShape } from './gears';
import { type Materials, Weld } from './materials';
import { drawing, glow, wallpaper, wood } from './textures';

export interface Room {
  lit: boolean;
  /** 0 off to 1 on, as it warms and fades. */
  readonly level: number;
  /** The ball on the end of the lamp chain. */
  readonly pull: THREE.Vector3;
  tug(): void;
  update(dt: number): void;
}

const SHADE = new THREE.Vector3(0.55, 5.4, 0.35);

export function buildRoom(kit: Kit, scene: THREE.Scene, mats: Materials): Room {
  // ---- desk and wall ---------------------------------------------------------
  const top = wood(kit, 3, '#6e3f22', '#26110a', 2.4, 6.5);
  const desk = new THREE.Mesh(new RoundedBoxGeometry(24, 0.4, 38, 3, 0.1), new THREE.MeshStandardMaterial({ map: top, bumpMap: top, bumpScale: 0.7, roughness: 0.56, metalness: 0.04 }));
  desk.position.set(0, -0.28, 14.9);
  desk.receiveShadow = true;
  scene.add(desk);
  const paper = wallpaper(kit);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(34, 20), new THREE.MeshStandardMaterial({ map: paper, bumpMap: paper, bumpScale: 0.5, roughness: 0.85 }));
  wall.position.set(0, 7, -4.2);
  wall.receiveShadow = true;
  scene.add(wall);

  const paperKind = (texture: THREE.Texture): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ map: texture, bumpMap: texture, bumpScale: 0.15, roughness: 0.9 });
  const things = new Weld();
  // A framed plan of a fish.
  things.add(mats.mahogany, new RoundedBoxGeometry(2.9, 2.3, 0.12, 2, 0.04), { x: -5.1, y: 4.5, z: -4.1 });
  things.add(paperKind(drawing(kit, '#23415c', '#dfe9ee')), new THREE.PlaneGeometry(2.5, 1.9), { x: -5.1, y: 4.5, z: -4.03 });
  // A shelf of books.
  things.add(mats.mahogany, new RoundedBoxGeometry(4.6, 0.14, 0.8, 2, 0.03), { x: 5.6, y: 3.2, z: -3.8 });
  const covers = [0x5a2a22, 0x2a4038, 0x6a5230, 0x2c3550, 0x4a2438].map((color) => new THREE.MeshStandardMaterial({ color, map: mats.metal, bumpMap: mats.metal, bumpScale: 0.3, roughness: 0.72, metalness: 0.02 }));
  const pages = new THREE.MeshStandardMaterial({ color: 0xd9caa6, map: mats.ribs, roughness: 0.95 });
  for (let i = 0; i < 12; i += 1) {
    const h = 1.05 + ((i * 37) % 10) * 0.045;
    const w = 0.2 + ((i * 17) % 7) * 0.022;
    const x = 3.6 + i * 0.29;
    things.add(covers[i % 5], new RoundedBoxGeometry(w, h, 0.6, 2, 0.025), { x, y: 3.27 + h / 2, z: -3.75, rz: i === 11 ? 0.2 : 0 });
    things.add(mats.brass, new THREE.BoxGeometry(w * 0.94, 0.025, 0.02), { x, y: 3.27 + h * 0.8, z: -3.445, rz: i === 11 ? 0.2 : 0 });
  }
  // Books stacked on the desk, left.
  const stack: Array<[number, number, number, number]> = [[2, 0.34, 0.12, 0], [1.8, 0.28, -0.1, 1], [1.6, 0.36, 0.2, 3]];
  let y = -0.08;
  for (const [w, h, turn, c] of stack) {
    things.add(covers[c], new RoundedBoxGeometry(w, h, 1.35, 2, 0.04), { x: -4.9, y: y + h / 2, z: -0.7, ry: turn });
    things.add(pages, new THREE.BoxGeometry(w * 0.97, h * 0.72, 1.38), { x: -4.87, y: y + h / 2, z: -0.7, ry: turn });
    y += h;
  }
  // The maker's notebook, a pencil, a screwdriver, spare gears, an oil can.
  // The notebook is shut: the kit's counters stand over this corner, and need it dark.
  things.add(pages, new THREE.BoxGeometry(1.84, 0.06, 1.3), { x: 4.5, y: -0.035, z: 3.0, ry: -0.3 });
  things.add(covers[1], new RoundedBoxGeometry(1.9, 0.03, 1.35, 2, 0.012), { x: 4.5, y: 0.005, z: 3.0, ry: -0.3 });
  things.add(covers[0], new THREE.BoxGeometry(0.07, 0.012, 1.37), { x: 5.14, y: 0.024, z: 3.2, ry: -0.3 });
  const pencil = new THREE.MeshStandardMaterial({ color: 0x8a5a20, map: mats.ribs, roughness: 0.55 });
  things.add(pencil, new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6).rotateZ(Math.PI / 2), { x: 3.1, y: -0.045, z: 2.3, ry: 0.5 });
  things.add(mats.steel, new THREE.CylinderGeometry(0.03, 0.03, 0.9, 10).rotateZ(Math.PI / 2), { x: -3.35, y: -0.04, z: 2.45, ry: -0.35 });
  things.add(covers[0], new THREE.CapsuleGeometry(0.085, 0.42, 6, 14).rotateZ(Math.PI / 2), { x: -4.0, y: 0.01, z: 2.21, ry: -0.35 });
  things.add(mats.brass, gearShape(16, 0.3, 0.07, 5).rotateX(-Math.PI / 2), { x: 1.9, y: -0.04, z: 2.75 });
  things.add(mats.copper, gearShape(12, 0.2, 0.07, 0).rotateX(-Math.PI / 2), { x: 1.42, y: -0.04, z: 2.5 });
  things.add(mats.steel, gearShape(20, 0.24, 0.05, 4).rotateX(-Math.PI / 2 + 0.2), { x: 2.05, y: 0.05, z: 2.45 });
  const can = new THREE.LatheGeometry([[0, 0], [0.42, 0], [0.44, 0.06], [0.42, 0.34], [0.26, 0.52], [0.1, 0.62], [0.08, 0.72], [0.05, 0.75], [0.02, 1.3], [0, 1.3]].map(([a, b]) => new THREE.Vector2(a, b)), 32);
  things.add(mats.copper, can, { x: 4.7, y: -0.08, z: -0.4, rz: 0.03 });
  things.add(mats.brass, new THREE.TorusGeometry(0.2, 0.03, 8, 22, Math.PI * 1.2), { x: 5.16, y: 0.24, z: -0.4, rz: -1.8 });
  // A cup of tea.
  const china = new THREE.MeshPhysicalMaterial({ color: 0xe9e2d2, roughness: 0.2, clearcoat: 0.8, map: mats.metal, side: THREE.DoubleSide });
  const cup = new THREE.LatheGeometry([[0, 0.03], [0.2, 0.03], [0.24, 0.07], [0.36, 0.3], [0.41, 0.52], [0.385, 0.52], [0.33, 0.3], [0.2, 0.1], [0, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)), 36);
  const saucer = new THREE.LatheGeometry([[0, 0], [0.3, 0], [0.62, 0.09], [0.6, 0.11], [0.3, 0.04], [0, 0.04]].map(([a, b]) => new THREE.Vector2(a, b)), 40);
  things.add(china, saucer, { x: 4.85, y: -0.08, z: 1.2 });
  things.add(china, cup, { x: 4.85, y: -0.04, z: 1.2 });
  things.add(china, new THREE.TorusGeometry(0.14, 0.03, 8, 20, Math.PI * 1.1), { x: 5.22, y: 0.26, z: 1.2, rz: -1.75 });
  things.add(new THREE.MeshStandardMaterial({ color: 0x6b3412, roughness: 0.08, metalness: 0.1 }), new THREE.CircleGeometry(0.37, 32).rotateX(-Math.PI / 2), { x: 4.85, y: 0.38, z: 1.2 });
  things.build(scene);

  // ---- the lamp -----------------------------------------------------------------
  const lamp = new Weld();
  lamp.add(mats.brass, new THREE.LatheGeometry([[0, 0], [0.62, 0], [0.62, 0.06], [0.5, 0.14], [0.16, 0.2], [0.09, 0.32], [0, 0.32]].map(([a, b]) => new THREE.Vector2(a, b)), 40), { x: 3.75, y: -0.08, z: -1.6 });
  const stem = new THREE.CatmullRomCurve3([new THREE.Vector3(3.75, 0.1, -1.6), new THREE.Vector3(3.78, 2.6, -1.6), new THREE.Vector3(3.6, 5.2, -1.5), new THREE.Vector3(2.4, 6.7, -0.8), new THREE.Vector3(1.1, 6.75, 0.1), new THREE.Vector3(SHADE.x, 6.3, SHADE.z)]);
  lamp.add(mats.brass, new THREE.TubeGeometry(stem, 80, 0.07, 14));
  for (const t of [0.42, 0.74]) { const p = stem.getPoint(t); lamp.add(mats.brass, new THREE.SphereGeometry(0.13, 18, 14), { x: p.x, y: p.y, z: p.z }); }
  lamp.add(mats.brass, new THREE.CylinderGeometry(0.13, 0.2, 0.24, 24), { x: SHADE.x, y: 6.3, z: SHADE.z });
  const outline = [[0.16, 0.68], [0.3, 0.64], [0.62, 0.46], [0.95, 0.12], [1.02, -0.08]].map(([a, b]) => new THREE.Vector2(a, b));
  const shadeGlass = new THREE.MeshPhysicalMaterial({ color: 0x1f6b48, roughness: 0.14, clearcoat: 1, metalness: 0, emissive: 0x2f8f58, emissiveIntensity: 0.45, map: mats.metal, side: THREE.FrontSide });
  const inside = new THREE.MeshStandardMaterial({ color: 0xfff1d0, emissive: 0xffc676, emissiveIntensity: 1.2, side: THREE.BackSide });
  lamp.add(mats.brass, new THREE.TorusGeometry(1.02, 0.03, 10, 64).rotateX(Math.PI / 2), { x: SHADE.x, y: SHADE.y - 0.08, z: SHADE.z });
  lamp.build(scene, false, true);
  const shell = new THREE.LatheGeometry([...outline].reverse(), 56);
  for (const material of [shadeGlass, inside]) {
    const half = new THREE.Mesh(shell, material);
    half.position.copy(SHADE);
    // The lining sits just inside the glass, or its light shows as a ragged line round the outline.
    if (material === inside) half.scale.setScalar(0.975);
    scene.add(half);
  }
  const bulbGlass = new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffd08a, emissiveIntensity: 5 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 14), bulbGlass);
  bulb.position.set(SHADE.x, SHADE.y + 0.12, SHADE.z);
  scene.add(bulb);
  const chain = new THREE.Group();
  const links = new Weld();
  for (let i = 0; i < 9; i += 1) links.add(mats.brass, new THREE.SphereGeometry(0.02, 8, 6), { y: -i * 0.048 });
  links.add(mats.brass, new THREE.SphereGeometry(0.07, 16, 12), { y: -0.47, sy: 1.25 });
  links.build(chain, false, false);
  chain.position.set(SHADE.x + 0.78, SHADE.y - 0.08, SHADE.z + 0.62);
  scene.add(chain);

  // ---- light ---------------------------------------------------------------------
  const spot = new THREE.SpotLight(0xffd6a0, 80, 22, 0.98, 0.55, 1.7);
  spot.position.set(SHADE.x, SHADE.y + 0.55, SHADE.z + 0.35);
  spot.target.position.set(0, 1.2, 0.3);
  spot.castShadow = true;
  let detail = 0;
  /** The shadow's detail follows the quality setting, also when it is changed in the middle of play. */
  const sharpen = () => {
    const wanted = kit.quality === 'high' ? 2048 : 1024;
    if (wanted === detail) return;
    detail = wanted;
    spot.shadow.mapSize.set(detail, detail);
    spot.shadow.map?.dispose();
    spot.shadow.map = null;
  };
  sharpen();
  spot.shadow.bias = -0.0006;
  spot.shadow.normalBias = 0.02;
  spot.shadow.camera.near = 0.6;
  spot.shadow.camera.far = 14;
  scene.add(spot, spot.target);
  // What bounces back off the desk onto the front of the case.
  const bounce = new THREE.PointLight(0xffc890, 90, 30, 1.6);
  bounce.position.set(-2, 5, 8.5);
  scene.add(bounce);
  const moon = new THREE.DirectionalLight(0x8fb6e0, 0.55);
  moon.position.set(-8, 6, 5);
  scene.add(moon);
  const air = new THREE.HemisphereLight(0x8fa2b8, 0x3a2414, 0.35);
  scene.add(air);
  // The tank's own glow, seen when the lamp is out.
  const nightlight = new THREE.PointLight(0x58d0c4, 0, 6, 1.5);
  nightlight.position.set(0, 3.9, 0.75);
  scene.add(nightlight);

  // Light in the air under the shade, and dust turning in it.
  const soft = glow(kit);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xffc070, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.set(SHADE.x, SHADE.y - 0.1, SHADE.z + 0.4);
  halo.scale.set(4.2, 2.6, 1);
  scene.add(halo);
  const dustCount = 110;
  const spots = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    spots[i * 3] = (Math.random() - 0.5) * 9;
    spots[i * 3 + 1] = Math.random() * 5.5;
    spots[i * 3 + 2] = 1.7 + Math.random() * 2.2;
  }
  const dustShape = new THREE.BufferGeometry();
  const dustAt = new THREE.BufferAttribute(spots, 3);
  dustShape.setAttribute('position', dustAt);
  const dustLook = new THREE.PointsMaterial({ map: soft, color: 0xffd9a0, size: 0.045, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
  scene.add(new THREE.Points(dustShape, dustLook));

  let time = 0;
  let level = 1;
  let swing = 0;
  const room: Room = {
    lit: true,
    get level() { return level; },
    pull: new THREE.Vector3(chain.position.x, chain.position.y - 0.42, chain.position.z),
    tug() { swing = 1; },
    update(dt) {
      time += dt;
      level += ((room.lit ? 1 : 0) - level) * ease(room.lit ? 9 : 5, dt);
      spot.intensity = 0.4 + 80 * level;
      bounce.intensity = 3 + 84 * level;
      moon.intensity = 0.55 + (1 - level) * 0.5;
      nightlight.intensity = (1 - level) * 11;
      bulbGlass.emissiveIntensity = 0.05 + 5 * level;
      inside.emissiveIntensity = 0.02 + 1.2 * level;
      shadeGlass.emissiveIntensity = 0.02 + 0.43 * level;
      halo.material.opacity = 0.22 * level;
      dustLook.opacity = 0.04 + 0.46 * level;
      scene.environmentIntensity = 0.16 + 0.42 * level;
      swing = Math.max(0, swing - dt * 0.9);
      chain.rotation.z = Math.sin(time * 9) * swing * 0.16 + Math.sin(time * 1.1) * 0.01;
      chain.position.y = SHADE.y - 0.08 - Math.max(0, swing - 0.8) * 0.5;
      for (let i = 0; i < dustCount; i += 1) {
        const n = i * 3;
        spots[n] += Math.sin(time * 0.3 + i) * dt * 0.05;
        spots[n + 1] -= dt * (0.02 + (i % 5) * 0.006);
        if (spots[n + 1] < 0) spots[n + 1] = 5.5;
      }
      dustAt.needsUpdate = true;
      dustShape.setDrawRange(0, kit.quality === 'low' ? 40 : dustCount);
      sharpen();
    },
  };
  return room;
}
