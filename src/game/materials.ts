// The shared surfaces, the reflected room, and a small helper that welds many simple
// shapes into one mesh per material so the machine stays cheap to draw.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { brushed, ribs, scales, wood } from './textures';

export interface Materials {
  brass: THREE.MeshStandardMaterial;
  oldBrass: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  iron: THREE.MeshStandardMaterial;
  mahogany: THREE.MeshStandardMaterial;
  scales: THREE.CanvasTexture;
  ribs: THREE.CanvasTexture;
  metal: THREE.CanvasTexture;
}

export function makeMaterials(kit: Kit): Materials {
  const metal = brushed(kit, 5);
  const metalKind = (color: number, roughness: number, metalness = 0.95): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, map: metal, bumpMap: metal, bumpScale: 0.35 });
  const grain = wood(kit, 11, '#5a2618', '#1f0a06', 1, 1);
  return {
    brass: metalKind(0xd9a24c, 0.38),
    oldBrass: metalKind(0x8f7040, 0.5),
    copper: metalKind(0xc26c42, 0.44),
    steel: metalKind(0xc9ced4, 0.26),
    iron: metalKind(0x3b3a3c, 0.55, 0.8),
    mahogany: new THREE.MeshStandardMaterial({ map: grain, bumpMap: grain, bumpScale: 0.5, roughness: 0.42, metalness: 0.05 }),
    scales: scales(kit),
    ribs: ribs(kit),
    metal,
  };
}

/** The room as the metal sees it: a warm lamp overhead, a cool window to the left, dark walls. */
export function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const panel = (color: number, power: number, w: number, h: number, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  const shell = new THREE.Mesh(new THREE.BoxGeometry(24, 14, 24), new THREE.MeshBasicMaterial({ color: 0x1d1a16, side: THREE.BackSide }));
  scene.add(shell);
  panel(0xffd9a0, 9, 5, 5, 2, 6.5, 2);
  panel(0xffc98a, 2.2, 9, 1.2, 0, 2, 11);
  panel(0x9fc4e8, 3.2, 3, 5, -11, 3, 3);
  panel(0x9fc4e8, 1.2, 3, 5, -11, 3, -4);
  panel(0x5a3a20, 1.2, 22, 22, 0, -6.8, 0.01);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const texture = maker.fromScene(scene, 0.03).texture;
  maker.dispose();
  return texture;
}

export interface Place { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; sx?: number; sy?: number; sz?: number }

const euler = new THREE.Euler();
const spin = new THREE.Quaternion();
const at = new THREE.Vector3();
const size = new THREE.Vector3();

/** Collects shapes by material, then makes one mesh for each. */
export class Weld {
  private piles = new Map<THREE.Material, THREE.BufferGeometry[]>();

  add(material: THREE.Material, geometry: THREE.BufferGeometry, p: Place = {}): this {
    const flat = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    for (const name of ['uv1', 'uv2', 'tangent', 'color']) if (flat.hasAttribute(name)) flat.deleteAttribute(name);
    flat.clearGroups();
    flat.applyMatrix4(new THREE.Matrix4().compose(
      at.set(p.x ?? 0, p.y ?? 0, p.z ?? 0),
      spin.setFromEuler(euler.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0)),
      size.set(p.sx ?? 1, p.sy ?? 1, p.sz ?? 1),
    ));
    const pile = this.piles.get(material);
    if (pile) pile.push(flat); else this.piles.set(material, [flat]);
    return this;
  }

  /** Adds the welded meshes to `into` and returns them. */
  build(into: THREE.Object3D, cast = true, receive = true): THREE.Mesh[] {
    const made: THREE.Mesh[] = [];
    this.piles.forEach((pile, material) => {
      const mesh = new THREE.Mesh(mergeGeometries(pile), material);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      into.add(mesh);
      made.push(mesh);
    });
    this.piles.clear();
    return made;
  }
}
