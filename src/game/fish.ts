// The three kinds of tin fish. Each is built from jointed shells: a head, a middle, a rear and a
// tail that swing against one another, with a wind-up key on its back that turns while it runs.
import * as THREE from 'three';
import { type Materials, Weld } from './materials';

export interface FishModel {
  group: THREE.Group;
  /** `wave` is the swim phase, `power` 0 to 1 how hard it is swimming, `key` how far the key turns. */
  pose(wave: number, power: number, key: number): void;
}

export interface FishKit {
  make(kind: number): FishModel;
  /** The glowing parts: eyes and lanterns. Turned up when the room goes dark. */
  setGlow(amount: number): void;
}

interface Shape {
  length: number;
  /** Half height and half width along the body, tail root to nose. */
  high: number[];
  wide: number[];
  radial: number;
}

const SHAPES: Shape[] = [
  { length: 0.52, high: [0.022, 0.052, 0.088, 0.106, 0.1, 0.07, 0.012], wide: [0.012, 0.03, 0.048, 0.058, 0.056, 0.042, 0.01], radial: 16 },
  { length: 0.92, high: [0.045, 0.13, 0.225, 0.262, 0.225, 0.14, 0.02], wide: [0.026, 0.062, 0.1, 0.118, 0.11, 0.08, 0.016], radial: 22 },
  { length: 1.12, high: [0.05, 0.12, 0.21, 0.28, 0.31, 0.26, 0.06], wide: [0.036, 0.09, 0.16, 0.21, 0.23, 0.2, 0.05], radial: 24 },
];

/** Reads a smooth value from a list of stations. */
function along(list: number[], t: number): number {
  const f = Math.max(0, Math.min(1, t)) * (list.length - 1);
  const i = Math.min(list.length - 2, Math.floor(f));
  const u = f - i;
  const s = u * u * (3 - 2 * u);
  return list[i] * (1 - s) + list[i + 1] * s;
}

/** One closed shell of the body between two stations (0 the tail root, 1 the nose). */
function shell(shape: Shape, from: number, to: number, originT: number): THREE.BufferGeometry {
  const steps = 8;
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  const rows: Array<[number, number]> = [[from, 0]];
  for (let i = 0; i <= steps; i += 1) rows.push([from + ((to - from) * i) / steps, 1]);
  rows.push([to, 0]);
  rows.forEach(([t, open]) => {
    for (let j = 0; j <= shape.radial; j += 1) {
      const a = (j / shape.radial) * Math.PI * 2;
      // The belly is a little fuller than the back.
      const belly = Math.sin(a) < 0 ? 0.9 : 1;
      positions.push((t - originT) * shape.length * 0.74, Math.sin(a) * along(shape.high, t) * belly * open, Math.cos(a) * along(shape.wide, t) * open);
      uvs.push(j / shape.radial, t * shape.length * 1.5);
    }
  });
  const row = shape.radial + 1;
  for (let i = 0; i < rows.length - 1; i += 1) {
    for (let j = 0; j < shape.radial; j += 1) {
      const p = i * row + j;
      index.push(p, p + row, p + 1, p + 1, p + row, p + row + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** A thin fin cut from sheet, in the x-y plane. */
function fin(points: Array<[number, number]>, thick: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  const curve = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)));
  shape.setFromPoints(curve.getPoints(26));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 6 });
  geometry.translate(0, 0, -thick / 2);
  return geometry;
}

interface Built { head: THREE.Group; middle: THREE.Group; rear: THREE.Group; tail: THREE.Group; side: THREE.BufferGeometry }

export function buildFishKit(mats: Materials): FishKit {
  const enamel = (color: number): THREE.MeshPhysicalMaterial => new THREE.MeshPhysicalMaterial({
    color, map: mats.scales, bumpMap: mats.scales, bumpScale: 1.1, metalness: 0.55, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2,
  });
  const sheet = (color: number): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({
    color, map: mats.ribs, bumpMap: mats.ribs, bumpScale: 0.8, metalness: 0.75, roughness: 0.36, side: THREE.DoubleSide,
  });
  const skins = [enamel(0xe0563a), enamel(0xf0b23e), enamel(0x3f7fb0)];
  const fins = [sheet(0xf0b878), sheet(0xd9793a), sheet(0xd8a850)];
  const eye = new THREE.MeshStandardMaterial({ color: 0xfff4d8, emissive: 0xffc46a, emissiveIntensity: 0.5, roughness: 0.2 });
  const pupil = new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: 0.15, metalness: 0.2 });
  const lantern = new THREE.MeshStandardMaterial({ color: 0xffe9b0, emissive: 0xffb84a, emissiveIntensity: 2.4, roughness: 0.3 });

  // One body of each kind is built once; every fish shares its shapes.
  const kinds: Built[] = SHAPES.map((shape, kind) => {
    const L = shape.length;
    const skin = skins[kind];
    const sheeted = fins[kind];
    const span = L * 0.74;
    const jointA = 0.62;
    const jointB = 0.3;
    const collar = (weld: Weld, t: number, x: number) => {
      weld.add(mats.brass, new THREE.TorusGeometry(1, 0.09, 8, 26).rotateY(Math.PI / 2), { x, sy: along(shape.high, t) * 0.96, sz: along(shape.wide, t) * 0.96, sx: L * 0.16 });
    };
    const head = new THREE.Group();
    const middle = new THREE.Group();
    const rear = new THREE.Group();
    const tail = new THREE.Group();

    const h = new Weld().add(skin, shell(shape, jointA, 1, jointA));
    const eyeT = 0.82;
    for (const s of [-1, 1]) {
      const place = { x: (eyeT - jointA) * span, y: along(shape.high, eyeT) * 0.3, z: s * along(shape.wide, eyeT) * 0.86 };
      const r = L * (kind === 2 ? 0.06 : 0.052);
      h.add(mats.brass, new THREE.TorusGeometry(r, r * 0.3, 8, 18), place);
      h.add(eye, new THREE.SphereGeometry(r * 0.96, 14, 10), { ...place, sz: 0.6 });
      h.add(pupil, new THREE.SphereGeometry(r * 0.5, 10, 8), { x: place.x + r * 0.15, y: place.y, z: place.z + s * r * 0.45 });
      // The gill plate.
      h.add(mats.brass, new THREE.TorusGeometry(L * 0.075, L * 0.008, 6, 14, Math.PI), { x: (0.7 - jointA) * span, y: 0, z: s * along(shape.wide, 0.7) * 0.97, rz: Math.PI / 2 });
    }
    if (kind === 2) {
      const stalk = new THREE.CatmullRomCurve3([new THREE.Vector3(0.1, 0.24, 0), new THREE.Vector3(0.24, 0.44, 0), new THREE.Vector3(0.44, 0.44, 0), new THREE.Vector3(0.5, 0.33, 0)]);
      h.add(mats.brass, new THREE.TubeGeometry(stalk, 18, 0.012, 7));
      h.add(lantern, new THREE.SphereGeometry(0.052, 14, 12), { x: 0.5, y: 0.27 });
      h.add(mats.brass, new THREE.CylinderGeometry(0.02, 0.045, 0.035, 12), { x: 0.5, y: 0.325 });
      // An underslung jaw.
      h.add(mats.brass, new THREE.SphereGeometry(0.17, 16, 8, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), { x: 0.16, y: -0.07, sx: 1.2, sz: 0.95 });
    }
    h.build(head);

    const m = new Weld().add(skin, shell(shape, jointB, jointA, 0.46));
    collar(m, jointA, (jointA - 0.46) * span);
    collar(m, jointB, (jointB - 0.46) * span);
    const back = along(shape.high, 0.5);
    if (kind === 0) m.add(sheeted, fin([[0.1, back * 0.7], [0.03, back + 0.07], [-0.08, back + 0.06], [-0.09, back * 0.7]], 0.008));
    if (kind === 1) {
      m.add(sheeted, fin([[0.16, back * 0.8], [0.02, back + 0.2], [-0.2, back + 0.3], [-0.13, back * 0.7]], 0.012));
      m.add(sheeted, fin([[0.1, -back * 0.75], [0, -back - 0.12], [-0.17, -back - 0.2], [-0.12, -back * 0.65]], 0.012));
    }
    if (kind === 2) m.add(sheeted, fin([[-0.06, back * 0.8], [-0.1, back + 0.13], [-0.24, back + 0.12], [-0.24, back * 0.55]], 0.014));
    m.build(middle);

    new Weld().add(skin, shell(shape, 0, jointB, jointB)).build(rear);
    const s = L * (kind === 1 ? 0.34 : 0.27);
    const t = new Weld().add(sheeted, fin([[0.03, 0.02], [-s * 0.55, s * 0.85], [-s, s * 0.95], [-s * 0.68, 0], [-s, -s * 0.95], [-s * 0.55, -s * 0.85], [0.03, -0.02]], L * 0.012));
    t.add(mats.brass, new THREE.CylinderGeometry(L * 0.022, L * 0.022, L * 0.1, 10));
    t.build(tail);

    // Eyes, collars and gill plates lie against the body, inside its shadow: drawing them again for the lamp shows nothing.
    for (const part of [head, middle, rear, tail]) part.traverse((o) => { if (o instanceof THREE.Mesh && o.material !== skin && o.material !== sheeted) o.castShadow = false; });

    const side = fin([[0.02, 0.01], [-0.08 * L * 1.6, -0.12 * L * 1.6], [-0.2 * L * 1.6, -0.13 * L * 1.6], [-0.05 * L, -0.02]], L * 0.01);
    return { head, middle, rear, tail, side };
  });

  const keyParts = new Weld();
  keyParts.add(mats.steel, new THREE.CylinderGeometry(0.014, 0.014, 0.1, 8), { y: 0.05 });
  for (const s of [-1, 1]) keyParts.add(mats.steel, new THREE.TorusGeometry(0.045, 0.014, 8, 16), { x: s * 0.05, y: 0.13 });
  const keyModel = new THREE.Group();
  keyParts.build(keyModel);

  return {
    make(kind) {
      const built = kinds[kind];
      const shape = SHAPES[kind];
      const span = shape.length * 0.74;
      const group = new THREE.Group();
      const middle = built.middle.clone();
      const head = built.head.clone();
      const rear = built.rear.clone();
      const tail = built.tail.clone();
      head.position.x = (0.62 - 0.46) * span;
      rear.position.x = (0.3 - 0.46) * span;
      tail.position.x = -0.3 * span;
      rear.add(tail);
      middle.add(head, rear);
      group.add(middle);
      const sides = [-1, 1].map((s) => {
        const one = new THREE.Mesh(built.side, fins[kind]);
        one.castShadow = true;
        one.position.set(0.12 * span, -along(shape.high, 0.55) * 0.3, s * along(shape.wide, 0.55) * 0.92);
        middle.add(one);
        return one;
      });
      const key = keyModel.clone();
      key.position.set(kind === 1 ? 0.12 : 0.03, along(shape.high, kind === 1 ? 0.62 : 0.5) * 0.93, 0);
      key.scale.setScalar(kind === 0 ? 0.62 : kind === 1 ? 0.95 : 1.2);
      middle.add(key);
      return {
        group,
        pose(wave, power, turn) {
          const swing = 0.1 + power * 0.26;
          head.rotation.y = Math.sin(wave + 1.4) * swing * 0.45;
          rear.rotation.y = Math.sin(wave) * swing;
          tail.rotation.y = Math.sin(wave - 0.9) * swing * 1.7;
          sides[0].rotation.x = 0.7 + Math.sin(wave * 0.5) * 0.35 * (0.3 + power);
          sides[1].rotation.x = -0.7 - Math.sin(wave * 0.5) * 0.35 * (0.3 + power);
          key.rotation.y = turn;
        },
      };
    },
    setGlow(amount) {
      eye.emissiveIntensity = 0.35 + amount * 2.2;
      lantern.emissiveIntensity = 1.6 + amount * 2.6;
    },
  };
}
