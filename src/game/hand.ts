// The player's hand: a small ring moved by the mouse, a thumb or a stick, that takes hold of
// whatever part of the machine is nearest and says what pressing will do. Drawn on the kit's HUD
// canvas, in the room the kit's own pieces leave.
import * as THREE from 'three';
import type { HudLayout, InputState, Kit } from '../platform/kit/types';
import { clamp, ease } from './data';
import { PANE } from './machine';

export type PartKind = 'key' | 'gear' | 'lamp' | 'glass' | 'none';

export interface Part {
  kind: PartKind;
  index: number;
  world: THREE.Vector3;
  /** Its size in the world, for how near the hand must come. */
  radius: number;
}

export interface Label { title: string; hint: string; fill: number | null; tone: string }

export interface Hand {
  /** What the hand is on. The glass and the empty desk count. */
  readonly on: Part;
  /** Where the hand meets the front pane, while it is on the glass. */
  readonly touch: THREE.Vector3;
  /** True when the hand was dragged off the part it held. A mouse that cannot be captured moves only with its button down. */
  readonly slipped: boolean;
  /** Where it is, each axis -1 to 1. */
  readonly x: number;
  readonly y: number;
  reset(part: number): void;
  /** Send the hand to the next part of the machine. */
  hop(camera: THREE.PerspectiveCamera): void;
  /** `held` keeps hold of the part it is on however the hand moves. */
  update(dt: number, input: InputState, camera: THREE.PerspectiveCamera, layout: HudLayout, held: boolean): void;
  press(): void;
  draw(layout: HudLayout, label: Label): void;
  clear(): void;
}

const NOTHING: Part = { kind: 'none', index: 0, world: new THREE.Vector3(), radius: 0 };
const FACE = 'system-ui, -apple-system, Segoe UI, sans-serif';

export function createHand(kit: Kit, parts: Part[]): Hand {
  const glass: Part = { kind: 'glass', index: 0, world: new THREE.Vector3(0.9, 2.2, PANE.z), radius: 0.4 };
  // The order a player meets them: keys, gears, the glass, and the lamp last.
  const stops: Part[] = [...parts.filter((p) => p.kind !== 'lamp'), glass, ...parts.filter((p) => p.kind === 'lamp')];
  const screen = new THREE.Vector3();
  const ray = new THREE.Vector3();
  const touch = new THREE.Vector3();
  let x = 0;
  let y = 0;
  let on: Part = NOTHING;
  let stop = 0;
  let going = -1;
  let pulse = 0;
  let ringX = 0;
  let ringY = 0;
  let ringR = 16;
  let fresh = true;
  let drag = 0;
  let slipped = false;

  const project = (part: Part, camera: THREE.PerspectiveCamera): void => { screen.copy(part.world).project(camera); };

  const hand: Hand = {
    get on() { return on; },
    touch,
    get slipped() { return slipped; },
    get x() { return x; },
    get y() { return y; },
    reset(part) {
      stop = part;
      going = part;
      x = 0;
      y = 0;
      on = NOTHING;
      fresh = true;
    },
    hop(camera) {
      // From wherever the hand is now, on to the next part in order that is in the picture.
      const here = on.kind === 'none' ? stop : stops.indexOf(on);
      for (let i = 1; i <= stops.length; i += 1) {
        const next = (Math.max(0, here) + i) % stops.length;
        project(stops[next], camera);
        if (Math.abs(screen.x) < 1.7 && Math.abs(screen.y) < 0.98) { stop = next; going = next; return; }
      }
    },
    press() { pulse = 1; },
    update(dt, input, camera, layout, held) {
      const w = Math.max(1, layout.width);
      const h = Math.max(1, layout.height);
      // A captured mouse moves the hand as far as it moves; a thumb a little further than it drags.
      const reach = input.device === 'touch' ? 1.7 / 0.006 : input.device === 'gamepad' ? 0.36 * Math.min(w, 1100) : 1 / 0.0024;
      const glide = Math.min(w, h * 1.5, 1100) * 0.62;
      let dx = input.look.x * reach + input.move.x * glide * dt;
      let dy = -input.look.y * reach - input.move.y * glide * dt;
      const moving = Math.abs(dx) + Math.abs(dy) > 0.01;
      // A small tremor does not loosen the hold; a real pull does.
      drag = held ? drag * Math.exp(-dt * 2.5) + Math.hypot(dx, dy) : 0;
      slipped = drag > 44;
      if (held) { dx = 0; dy = 0; }
      if (moving && !held) going = -1;
      if (going >= 0) {
        project(stops[going], camera);
        const k = ease(14, dt);
        // It stays with the part until the player moves it, so a camera still settling cannot leave it behind.
        x += (screen.x - x) * k;
        y += (screen.y - y) * k;
      }
      x = clamp(x + (dx * 2) / w, -0.97, 0.97);
      y = clamp(y - (dy * 2) / h, -0.95, 0.95);

      if (!held) {
        let best = NOTHING;
        let nearest = 1;
        const tall = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
        for (const part of parts) {
          project(part, camera);
          const px = ((screen.x - x) * w) / 2;
          const py = ((screen.y - y) * h) / 2;
          const size = (part.radius * tall) / camera.position.distanceTo(part.world);
          const near = Math.hypot(px, py) / (Math.max(size, part.kind === 'lamp' ? 24 : 18) * (part.kind === 'gear' ? 0.95 : 1.2));
          if (near < nearest) { nearest = near; best = part; }
        }
        // Where the line of sight through the hand meets the front pane.
        ray.set(x, y, 0.5).unproject(camera).sub(camera.position).normalize();
        const t = (PANE.z - camera.position.z) / ray.z;
        touch.copy(camera.position).addScaledVector(ray, t);
        if (best === NOTHING && touch.x > PANE.left && touch.x < PANE.right && touch.y > PANE.low && touch.y < PANE.high) best = glass;
        on = best;
        if (going < 0 && on.kind !== 'none') stop = stops.indexOf(on);
      }

      // The ring closes round what it is on.
      let wantX = ((x + 1) / 2) * w;
      let wantY = ((1 - y) / 2) * h;
      let wantR = 15;
      if (on.kind !== 'none' && on.kind !== 'glass') {
        project(on, camera);
        wantX = ((screen.x + 1) / 2) * w;
        wantY = ((1 - screen.y) / 2) * h;
        wantR = Math.max(16, (on.radius * h) / (2 * Math.tan((camera.fov * Math.PI) / 360)) / camera.position.distanceTo(on.world) * 1.12);
      }
      const k = fresh ? 1 : ease(on.kind === 'glass' || on.kind === 'none' ? 40 : 18, dt);
      fresh = false;
      ringX += (wantX - ringX) * k;
      ringY += (wantY - ringY) * k;
      ringR += (wantR - ringR) * ease(16, dt);
      pulse = Math.max(0, pulse - dt * 4);
    },
    clear() {
      const ctx = kit.hud.canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, kit.hud.canvas.width, kit.hud.canvas.height);
    },
    draw(layout, label) {
      const ctx = kit.hud.canvas.getContext('2d');
      if (!ctx) return;
      const w = layout.width;
      const h = layout.height;
      ctx.clearRect(0, 0, kit.hud.canvas.width, kit.hud.canvas.height);
      // Kept inside the picture and off the kit's pieces: the notice, the meters and the buttons.
      ctx.save();
      const free = layout.shape === 'wide'
        ? { left: 10 + layout.inset.left, top: layout.free.top + 4, right: w - 10 - layout.inset.right, bottom: h - layout.inset.bottom - 10 }
        : { left: layout.free.left + 6, top: layout.free.top + 4, right: layout.free.right - 6, bottom: layout.free.bottom - 4 };

      const r = ringR * (1 - pulse * 0.14);
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(20, 12, 4, 0.6)';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(ringX, ringY, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = label.fill === null ? '#fff2d0' : 'rgba(255, 242, 208, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      if (label.fill !== null && label.fill > 0) {
        ctx.strokeStyle = label.tone;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(ringX, ringY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, label.fill));
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(20, 12, 4, 0.6)';
      ctx.beginPath();
      ctx.arc(((x + 1) / 2) * w, ((1 - y) / 2) * h, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff2d0';
      ctx.beginPath();
      ctx.arc(((x + 1) / 2) * w, ((1 - y) / 2) * h, 3, 0, Math.PI * 2);
      ctx.fill();

      if (label.title && free.right - free.left > 80) {
        ctx.font = `700 15px ${FACE}`;
        const first = ctx.measureText(label.title).width;
        ctx.font = `500 13px ${FACE}`;
        const second = label.hint ? ctx.measureText(label.hint).width : 0;
        const bw = Math.min(free.right - free.left, Math.max(first, second) + 24);
        const bh = label.hint ? 46 : 28;
        // Above what it names, or below when there is no room above.
        let by = ringY - r - bh - 10;
        if (by < free.top) by = ringY + r + 10;
        if (by + bh > free.bottom) by = Math.max(free.top, free.bottom - bh);
        const bx = clamp(ringX - bw / 2, free.left, Math.max(free.left, free.right - bw));
        const over = (box: { left: number; top: number; right: number; bottom: number } | null): boolean => box !== null && bx < box.right + 4 && bx + bw > box.left - 4 && by < box.bottom + 4 && by + bh > box.top - 4;
        if (over(layout.actions) || over(layout.meters) || over(layout.pause)) { ctx.restore(); return; }
        ctx.fillStyle = 'rgba(28, 19, 11, 0.86)';
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 8);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff2d0';
        ctx.font = `700 15px ${FACE}`;
        ctx.fillText(label.title, bx + bw / 2, by + (label.hint ? 15 : 14), bw - 16);
        if (label.hint) {
          ctx.fillStyle = '#e8d3a4';
          ctx.font = `500 13px ${FACE}`;
          ctx.fillText(label.hint, bx + bw / 2, by + 32, bw - 16);
        }
      }
      ctx.restore();
    },
  };
  return hand;
}
