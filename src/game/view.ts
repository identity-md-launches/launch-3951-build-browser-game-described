// The camera. It stands still in front of the desk and only ever moves to fit the aquarium into the
// part of the view the kit leaves free, on a desktop, an upright phone or a phone on its side, or to
// lean in close to the glass.
import * as THREE from 'three';
import type { HudLayout, Kit } from '../platform/kit/types';
import { ease } from './data';

export type Shot = 'title' | 'desk' | 'close';

/** What must be in the picture for each shot, on a plane through the front of the tank. */
interface Frame { left: number; right: number; low: number; high: number }
const DESK: Frame = { left: -3.2, right: 3.2, low: -0.05, high: 5.75 };
/** Behind the title card: the whole case, feet and corners included. */
const TITLE: Frame = { left: -3.45, right: 3.45, low: -0.1, high: 5.75 };
/** Low enough that the brass sill clears the kit's meters, whose labels cannot be read over it. */
const CLOSE: Frame = { left: -2.75, right: 2.75, low: 1, high: 4.6 };
/** On an upright phone leaning in shows part of the tank, and the camera follows the hand along it. The keys stay above the buttons. */
const CLOSE_UPRIGHT: Frame = { left: -1.7, right: 1.7, low: -0.6, high: 4.7 };
const FOLLOW = 1.3;
const FOV = 34;
const TILT = 0.115;
const PLANE_Z = 0.7;

export interface View {
  camera: THREE.PerspectiveCamera;
  /** How far the camera stands from the tank, for the haze behind it. */
  distance(): number;
  /** `look` leans the camera a little toward the hand, each axis -1 to 1. */
  update(dt: number, layout: HudLayout, shot: Shot, lookX: number, lookY: number): void;
  nudge(amount: number): void;
  snap(): void;
}

export function createView(kit: Kit): View {
  const camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.3, 80);
  camera.rotation.order = 'YXZ';
  const goal = new THREE.Vector3(0, 3, 14);
  const at = new THREE.Vector3(0, 3, 14);
  let yaw = 0;
  let pitch = -TILT;
  let slideX = 0;
  let slideY = 0;
  let settled = false;
  let shake = 0;
  let time = 0;

  return {
    camera,
    distance: () => at.z,
    snap() { settled = false; },
    nudge(amount) { if (!kit.reducedMotion) shake = Math.max(shake, amount); },
    update(dt, layout, shot, lookX, lookY) {
      time += dt;
      const w = Math.max(1, layout.width);
      const h = Math.max(1, layout.height);
      const follows = shot === 'close' && layout.shape === 'upright';
      const frame = follows ? CLOSE_UPRIGHT : shot === 'close' ? CLOSE : shot === 'title' ? TITLE : DESK;
      // The part of the view to fill, in pixels.
      let left = 0;
      let right = w;
      let up = 0;
      let down = h;
      if (shot === 'title') {
        // The kit's card stands on the left of a wide view and in the middle of an upright one.
        if (layout.shape === 'short') left = Math.min(w * 0.62, 440) + 40;
        else if (w > h) left = Math.min(w * 0.53, 536);
        // Above the card on a tall screen, so the toy itself is on the first screen.
        else if (h > 640) { up = 10; down = Math.max(150, h / 2 - 226); }
      } else if (layout.shape === 'wide') {
        up = 8;
        down = layout.say ? Math.max(h * 0.7, layout.say.bottom - 20) : h - 80;
        // A tablet: beside the action buttons when it lies on its side, above them when it stands.
        if (layout.actions) { if (w > h) right = Math.max(w * 0.7, layout.actions.left); else down = Math.min(down, layout.actions.top - 8); }
      } else {
        left = layout.free.left + 4;
        right = layout.free.right - 4;
        up = layout.free.top + 4;
        // On an upright phone the desk may run on down behind the read-outs.
        down = layout.shape === 'upright' ? Math.max(layout.free.bottom, h * 0.6) : (layout.meters ? layout.meters.top - 2 : h - layout.inset.bottom - 6);
        if (down - up < 90) { up = 0; down = h; }
      }
      const perPixel = Math.max((frame.right - frame.left) / Math.max(40, right - left), (frame.high - frame.low) / Math.max(40, down - up));
      const distance = (perPixel * h) / (2 * Math.tan((FOV * Math.PI) / 360));
      const offX = (left + right) / 2 - w / 2;
      const offY = (up + down) / 2 - h / 2;
      const midX = (frame.left + frame.right) / 2;
      const midY = (frame.low + frame.high) / 2;
      goal.set(midX, midY + Math.sin(TILT) * distance, PLANE_Z + Math.cos(TILT) * distance);
      const sway = kit.reducedMotion ? 0 : 1;
      goal.x += follows ? lookX * FOLLOW : lookX * 0.45 * sway;
      goal.y += lookY * 0.18 * sway;
      const k = settled ? ease(4, dt) : 1;
      settled = true;
      at.lerp(goal, k);
      // The picture is slid across the lens, not the camera across the room, so the tank is always seen square on.
      slideX += (offX / w - slideX) * k;
      slideY += (offY / h - slideY) * k;
      camera.setViewOffset(w, h, -slideX * w, -slideY * h, w, h);
      yaw += ((follows ? 0 : Math.atan2(lookX * 0.45 * sway, distance)) - yaw) * k;
      pitch += (-TILT - (Math.atan2(lookY * 0.18 * sway, distance)) - pitch) * k;
      shake = Math.max(0, shake - dt * 4);
      const jolt = shake * shake * 0.03;
      camera.position.set(at.x + Math.sin(time * 61) * jolt, at.y + Math.sin(time * 47) * jolt, at.z);
      camera.rotation.set(pitch, yaw, 0);
      camera.updateMatrixWorld();
    },
  };
}
