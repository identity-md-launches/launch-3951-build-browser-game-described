// What is in the tank besides the fish: light playing on the back plate and the gravel, the surface,
// shafts of light, bubbles, spring weed, copper fans, and a sunken pocket watch that keeps time.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { WATER, ease, seeded } from './data';
import { gearShape } from './gears';
import { type Materials, Weld } from './materials';
import { glow, gravel } from './textures';

export interface Water {
  /** drive: the main spring. lamp: 1 with the lamp on, 0 with it off. */
  update(dt: number, drive: number, lamp: number): void;
  /** A ring runs out over the glass from where it was tapped, and bubbles jump. */
  ripple(x: number, y: number, z: number): void;
  /** A few bubbles let go at a point: a fish waking, or bolting. */
  puff(at: THREE.Vector3, count: number): void;
  /** Bubbles rise from the whole length of the bed for a few seconds. */
  curtain(): void;
}

const VERTEX = 'varying vec2 vPos; void main() { vPos = (modelMatrix * vec4(position, 1.0)).xy + (modelMatrix * vec4(position, 1.0)).zz * vec2(0.3, 0.8); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// Light bent by the surface: thin bright lines where three slow waves agree.
const LIGHT = `
varying vec2 vPos;
uniform float uTime;
uniform float uPower;
uniform vec3 uColor;
void main() {
  vec2 p = vPos * 2.1;
  float sum = 0.0;
  for (int i = 0; i < 4; i++) {
    float n = float(i) + 1.0;
    p += vec2(sin(p.y * 1.3 + uTime * 0.6 + n), cos(p.x * 1.2 - uTime * 0.5 + n * 1.7)) * 0.55;
    sum += 1.0 / (0.35 + 9.0 * abs(sin(p.x + p.y * 0.6 + n)));
  }
  float line = pow(sum * 0.18, 2.6);
  gl_FragColor = vec4(uColor * min(line, 1.6) * uPower, 1.0);
}`;
const SHAFT_VERTEX = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const SHAFT = `
varying vec2 vUv;
uniform float uTime;
uniform float uPower;
uniform vec3 uColor;
void main() {
  float x = vUv.x * 9.0 + (1.0 - vUv.y) * 0.9;
  float beam = 0.5 + 0.5 * sin(x * 2.0 + uTime * 0.23) * sin(x * 3.7 - uTime * 0.31);
  float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
  gl_FragColor = vec4(uColor * beam * beam * edge * pow(vUv.y, 1.4) * uPower, 1.0);
}`;

export function buildWater(kit: Kit, scene: THREE.Object3D, mats: Materials): Water {
  const rnd = seeded(90);
  const light = { uTime: { value: 0 }, uPower: { value: 1 }, uColor: { value: new THREE.Color(0xffe0a4) } };
  const shaft = { uTime: { value: 0 }, uPower: { value: 1 }, uColor: { value: new THREE.Color(0xffd9a0) } };
  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide };
  const caustics = new THREE.ShaderMaterial({ uniforms: light, vertexShader: VERTEX, fragmentShader: LIGHT, ...additive });
  const shafts = new THREE.ShaderMaterial({ uniforms: shaft, vertexShader: SHAFT_VERTEX, fragmentShader: SHAFT, ...additive });

  // The gravel bed, heaped a little toward the back.
  const bedMap = gravel(kit);
  const bedShape = new THREE.PlaneGeometry(5.5, 2.3, 60, 24).rotateX(-Math.PI / 2);
  const spots = bedShape.attributes.position;
  const bedHeight = (x: number, z: number): number => 0.04 * Math.sin(x * 2.3 + 1) * Math.cos(z * 2) + Math.max(0, -z) * 0.12 + 0.03 * Math.sin(x * 5 + z * 7);
  for (let i = 0; i < spots.count; i += 1) spots.setY(i, bedHeight(spots.getX(i), spots.getZ(i)));
  bedShape.computeVertexNormals();
  const bed = new THREE.Mesh(bedShape, new THREE.MeshStandardMaterial({ map: bedMap, bumpMap: bedMap, bumpScale: 2, roughness: 0.92, metalness: 0.05 }));
  bed.position.y = WATER.floor;
  bed.receiveShadow = true;
  scene.add(bed);
  const floorLight = new THREE.Mesh(bedShape, caustics);
  floorLight.position.y = WATER.floor + 0.012;
  scene.add(floorLight);
  const wallLight = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.9), caustics);
  wallLight.position.set(0, 2.92, -1.14);
  scene.add(wallLight);

  // Loose shot and glass beads on the bed.
  const bead = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.35, map: mats.metal }), 260);
  const matrix = new THREE.Matrix4();
  const tint = new THREE.Color();
  const beadTones = [0xc99a45, 0x9c5a38, 0x3f7f78, 0xd8cfb8, 0x5b4a35, 0x7b2f26];
  for (let i = 0; i < 260; i += 1) {
    const x = (rnd() - 0.5) * 5.3;
    const z = (rnd() - 0.5) * 2.1;
    const r = 0.018 + rnd() * rnd() * 0.055;
    matrix.makeScale(r, r, r).setPosition(x, WATER.floor + bedHeight(x, z) + r * 0.5, z);
    bead.setMatrixAt(i, matrix);
    bead.setColorAt(i, tint.setHex(beadTones[Math.floor(rnd() * beadTones.length)]));
  }
  bead.castShadow = true;
  bead.receiveShadow = true;
  scene.add(bead);

  // Weed: coils of copper wire that sway, and riveted fans.
  const weeds: Array<{ group: THREE.Group; phase: number; amount: number }> = [];
  const verdigris = new THREE.MeshStandardMaterial({ color: 0x4f9c86, map: mats.metal, bumpMap: mats.metal, bumpScale: 0.6, metalness: 0.6, roughness: 0.48 });
  const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x3e8a5e, map: mats.ribs, bumpMap: mats.ribs, bumpScale: 0.7, metalness: 0.55, roughness: 0.42, side: THREE.DoubleSide });
  const coil = (x: number, z: number, height: number, radius: number, material: THREE.Material) => {
    const points: THREE.Vector3[] = [];
    const turns = height * 5.5;
    for (let i = 0; i <= 90; i += 1) {
      const t = i / 90;
      const r = radius * (1 - t * 0.72);
      points.push(new THREE.Vector3(Math.cos(t * turns * Math.PI * 2) * r, t * height, Math.sin(t * turns * Math.PI * 2) * r));
    }
    const group = new THREE.Group();
    const weld = new Weld().add(material, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 220, 0.017, 6));
    weld.add(mats.brass, new THREE.SphereGeometry(0.045, 12, 10), { x: radius * 0.28, y: height + 0.02 });
    weld.build(group);
    group.position.set(x, WATER.floor + bedHeight(x, z) - 0.02, z);
    scene.add(group);
    weeds.push({ group, phase: rnd() * 6, amount: 0.05 });
  };
  coil(-2.45, -0.55, 1.35, 0.12, mats.copper);
  coil(-2.15, -0.25, 0.85, 0.1, verdigris);
  coil(-2.5, 0.35, 0.55, 0.09, mats.copper);
  coil(2.5, -0.4, 1.5, 0.12, verdigris);
  coil(2.18, -0.62, 1.0, 0.11, mats.copper);
  coil(0.72, -0.78, 0.7, 0.09, verdigris);
  const frond = (x: number, z: number, height: number, count: number) => {
    const group = new THREE.Group();
    for (let i = 0; i < count; i += 1) {
      const blade = new THREE.PlaneGeometry(0.15, height * (0.75 + rnd() * 0.4), 2, 14);
      const p = blade.attributes.position;
      const tall = height;
      for (let j = 0; j < p.count; j += 1) {
        const v = (p.getY(j) + tall / 2) / tall;
        p.setX(j, p.getX(j) * (1 - v * v * 0.85));
        p.setZ(j, p.getZ(j) + v * v * 0.34 + Math.abs(p.getX(j)) * 0.4);
        p.setY(j, p.getY(j) + tall / 2);
      }
      blade.computeVertexNormals();
      const mesh = new THREE.Mesh(blade, leafMaterial);
      mesh.castShadow = true;
      mesh.rotation.y = (i / count) * Math.PI * 2 + rnd();
      group.add(mesh);
    }
    group.position.set(x, WATER.floor + bedHeight(x, z) - 0.03, z);
    scene.add(group);
    weeds.push({ group, phase: rnd() * 6, amount: 0.035 });
  };
  frond(-1.05, -0.72, 0.8, 5);
  frond(1.35, -0.7, 0.95, 6);
  frond(2.4, 0.45, 0.5, 5);
  frond(-1.75, -0.8, 1.1, 5);

  // The sunken watch, half in the gravel.
  const watch = new THREE.Group();
  const wornFace = new THREE.MeshStandardMaterial({ color: 0xe9dcbc, map: mats.metal, roughness: 0.5, metalness: 0.05 });
  const body = new Weld();
  body.add(mats.brass, new THREE.CylinderGeometry(0.42, 0.42, 0.11, 40).rotateX(Math.PI / 2));
  body.add(mats.brass, new THREE.TorusGeometry(0.41, 0.045, 10, 44), { z: 0.05 });
  body.add(wornFace, new THREE.CircleGeometry(0.375, 40), { z: 0.062 });
  body.add(mats.brass, new THREE.TorusGeometry(0.09, 0.02, 8, 20), { y: 0.55 });
  body.add(mats.brass, new THREE.CylinderGeometry(0.045, 0.045, 0.09, 12), { y: 0.45 });
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    body.add(mats.iron, new THREE.BoxGeometry(i % 3 === 0 ? 0.024 : 0.012, 0.07, 0.01), { x: Math.sin(a) * 0.31, y: Math.cos(a) * 0.31, z: 0.066, rz: -a });
  }
  body.build(watch);
  const hand = (long: number, thick: number, z: number): THREE.Mesh => {
    const one = new THREE.Mesh(new THREE.BoxGeometry(thick, long, 0.012).translate(0, long / 2 - 0.03, 0), mats.iron);
    one.position.z = z;
    watch.add(one);
    return one;
  };
  const minute = hand(0.3, 0.02, 0.078);
  const hour = hand(0.2, 0.03, 0.072);
  watch.position.set(-0.42, WATER.floor + 0.3, -0.52);
  watch.rotation.set(-0.28, 0.32, 0.36);
  scene.add(watch);
  // A lost gear or two.
  const lost = new Weld();
  lost.add(mats.oldBrass, gearShape(18, 0.26, 0.05, 5), { x: 0.42, y: WATER.floor + 0.1, z: 0.12, rx: -1.2, rz: 0.4 });
  lost.add(mats.copper, gearShape(12, 0.17, 0.05, 0), { x: -1.15, y: WATER.floor + 0.05, z: 0.5, rx: -1.45, ry: 0.2 });
  lost.build(scene);

  // The surface, seen nearly edge on, and the light coming down through it.
  const surfaceShape = new THREE.PlaneGeometry(5.6, 2.4, 40, 14).rotateX(-Math.PI / 2);
  const surface = new THREE.Mesh(surfaceShape, new THREE.MeshPhysicalMaterial({ color: 0xa9d8cf, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false }));
  surface.position.y = WATER.surface;
  scene.add(surface);
  const waves = surfaceShape.attributes.position;
  for (const [z, s] of [[-0.7, 1], [0.1, 0.9], [0.7, 0.8]]) {
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.8), shafts);
    beam.position.set(0, WATER.floor + 1.42, z);
    beam.scale.x = s;
    scene.add(beam);
  }

  // Bubbles from a brass pipe in the corner; a few more are kicked up by a tap.
  const bubbleCount = kit.quality === 'low' ? 36 : 96;
  const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 10), new THREE.MeshPhysicalMaterial({ color: 0xdff6f0, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.42, clearcoat: 1 }), bubbleCount);
  bubbles.frustumCulled = false;
  scene.add(bubbles);
  const rising = Array.from({ length: bubbleCount }, () => ({ x: 0, y: 99, z: 0, r: 0.02, s: 0 }));
  let next = 0;
  let due = 0;
  const release = (x: number, y: number, z: number) => {
    const b = rising[next];
    next = (next + 1) % bubbleCount;
    b.x = x + (rnd() - 0.5) * 0.08;
    b.y = y;
    b.z = z;
    b.r = 0.014 + rnd() * 0.03;
    b.s = rnd() * 6;
  };
  const pipe = new Weld();
  const bend = new THREE.CatmullRomCurve3([new THREE.Vector3(1.05, 1.45, -1), new THREE.Vector3(1.05, 1.72, -0.95), new THREE.Vector3(1.02, 1.78, -0.7), new THREE.Vector3(1.0, 1.9, -0.55)]);
  pipe.add(mats.copper, new THREE.TubeGeometry(bend, 20, 0.045, 10));
  pipe.add(mats.brass, new THREE.TorusGeometry(0.055, 0.018, 8, 18), { x: 1.0, y: 1.9, z: -0.55, rx: -0.9 });
  pipe.build(scene);

  // Rings on the glass.
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xfff0cc, map: glow(kit), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const rings = [0, 1].map((i) => {
    const material = ringMaterial.clone();
    material.map = null;
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 64), material);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, material, age: 9, late: i * 0.12 };
  });

  let time = 0;
  let clock = 0;
  let rush = 0;
  let rushDue = 0;
  return {
    puff(at, count) { for (let i = 0; i < count; i += 1) release(at.x + (rnd() - 0.5) * 0.2, at.y + 0.05 + rnd() * 0.12, at.z + (rnd() - 0.5) * 0.15); },
    curtain() { rush = 2.6; rushDue = 0; },
    ripple(x, y, z) {
      for (const r of rings) { r.age = -r.late; r.mesh.position.set(x, y, z); }
      for (let i = 0; i < 9; i += 1) release(x + (rnd() - 0.5) * 0.5, y + (rnd() - 0.5) * 0.4, z - 0.25 - rnd() * 0.5);
    },
    update(dt, drive, lamp) {
      time += dt;
      light.uTime.value += dt * 1.1;
      shaft.uTime.value += dt;
      light.uPower.value = 0.05 + lamp * 0.34;
      shaft.uPower.value = 0.015 + lamp * 0.11;
      for (const w of weeds) {
        w.group.rotation.z = Math.sin(time * 0.8 + w.phase) * w.amount;
        w.group.rotation.x = Math.sin(time * 0.6 + w.phase * 2) * w.amount * 0.6;
      }
      for (let i = 0; i < waves.count; i += 1) waves.setY(i, Math.sin(waves.getX(i) * 3 + time * 1.4) * 0.014 + Math.sin(waves.getZ(i) * 5 - time * 1.1 + waves.getX(i)) * 0.012);
      waves.needsUpdate = true;
      clock += dt * drive;
      minute.rotation.z = -clock * 0.5;
      hour.rotation.z = -clock * 0.5 / 12 - 2;
      due -= dt * (0.15 + drive);
      if (due <= 0) { due = 0.12 + rnd() * 0.5; if (drive > 0.02) release(1.0, 1.95, -0.53); }
      if (rush > 0) {
        rush -= dt;
        rushDue -= dt;
        if (rushDue <= 0) { rushDue = kit.quality === 'low' ? 0.11 : 0.045; release((rnd() - 0.5) * 5, WATER.floor + 0.1, -0.5 + rnd() * 1.3); }
      }
      for (let i = 0; i < bubbleCount; i += 1) {
        const b = rising[i];
        if (b.y < WATER.surface - 0.03) {
          b.y += dt * (0.5 + b.r * 14);
          matrix.makeScale(b.r, b.r, b.r).setPosition(b.x + Math.sin(b.y * 5 + b.s) * 0.04, b.y, b.z);
        } else matrix.makeScale(0, 0, 0);
        bubbles.setMatrixAt(i, matrix);
      }
      bubbles.instanceMatrix.needsUpdate = true;
      for (const r of rings) {
        r.age += dt;
        const t = r.age / 0.75;
        r.mesh.visible = t > 0 && t < 1;
        if (!r.mesh.visible) continue;
        r.mesh.scale.setScalar(0.08 + ease(3, t) * 0.95);
        r.material.opacity = (1 - t) * 0.75;
      }
    },
  };
}
