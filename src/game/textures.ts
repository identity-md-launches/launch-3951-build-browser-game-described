// Every surface picture, drawn on canvases from the kit: brushed metal, wood grain, fish scales,
// wallpaper, dials, gear faces, and the paper things on the desk.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { seeded, type GearId } from './data';

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

export function paint(kit: Kit, w: number, h: number, draw: Draw, colour = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(w, h);
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function tile(texture: THREE.CanvasTexture, x: number, y: number): THREE.CanvasTexture {
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(x, y);
  return texture;
}

/** Brushed metal with fine scratches and a few dull patches. Grey, so a material can colour it. */
export function brushed(kit: Kit, seed: number): THREE.CanvasTexture {
  return tile(paint(kit, 256, 256, (ctx, w, h) => {
    const rnd = seeded(seed);
    ctx.fillStyle = '#d8d8d8';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i += 1) {
      const r = 20 + rnd() * 60;
      const x = rnd() * w;
      const y = rnd() * h;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(90, 84, 72, ${(0.1 + rnd() * 0.16).toFixed(3)})`);
      g.addColorStop(1, 'rgba(90, 84, 72, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 900; i += 1) {
      const y = rnd() * h;
      const x = rnd() * w;
      ctx.strokeStyle = rnd() < 0.5 ? 'rgba(255, 255, 255, 0.12)' : 'rgba(40, 34, 26, 0.12)';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 20 + rnd() * 70, y + (rnd() - 0.5) * 2);
      ctx.stroke();
    }
  }), 1, 1);
}

/** Wood: long wandering grain over two browns. */
export function wood(kit: Kit, seed: number, base: string, dark: string, repeatX: number, repeatY: number): THREE.CanvasTexture {
  return tile(paint(kit, 1024, 512, (ctx, w, h) => {
    const rnd = seeded(seed);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = dark;
    for (let i = 0; i < 230; i += 1) {
      const y = (i / 230) * h + rnd() * 3;
      const a = 2 + rnd() * 5;
      const f = 1 + Math.floor(rnd() * 2);
      const p = Math.sin((y / h) * Math.PI * 2) * 2;
      ctx.globalAlpha = 0.06 + rnd() * 0.2;
      ctx.lineWidth = 0.6 + rnd() * 2.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 32) ctx.lineTo(x, y + Math.sin((x / w) * Math.PI * 2 * f + p) * a);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 1;
    for (let i = 0; i < 1100; i += 1) {
      const x = rnd() * w;
      const y = rnd() * h;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 6 + rnd() * 16, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }), repeatX, repeatY);
}

/** Overlapping fish scales with a rivet in some of them. Grey, for colour and for relief. */
export function scales(kit: Kit): THREE.CanvasTexture {
  return tile(paint(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c9c9c9';
    ctx.fillRect(0, 0, w, h);
    const size = 32;
    for (let row = 9; row >= -1; row -= 1) {
      for (let col = -1; col <= 9; col += 1) {
        const x = col * size + (row % 2 === 0 ? 0 : size / 2);
        const y = row * (size * 0.8) + 4;
        const g = ctx.createRadialGradient(x, y - 4, 2, x, y, size * 0.62);
        g.addColorStop(0, '#f6f6f6');
        g.addColorStop(0.75, '#cfcfcf');
        g.addColorStop(1, '#6d6d6d');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, size * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }), 2, 1);
}

/** Fine ribs, for fins. */
export function ribs(kit: Kit): THREE.CanvasTexture {
  return tile(paint(kit, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#e6e6e6';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const g = ctx.createLinearGradient(0, y, 0, y + 16);
      g.addColorStop(0, '#7d7d7d');
      g.addColorStop(0.35, '#ffffff');
      g.addColorStop(1, '#8a8a8a');
      ctx.fillStyle = g;
      ctx.fillRect(0, y, w, 16);
    }
  }), 3, 3);
}

/** Dark green wallpaper with a repeated leaf. */
export function wallpaper(kit: Kit): THREE.CanvasTexture {
  return tile(paint(kit, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#24352f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2f463d';
    const leaf = (x: number, y: number, a: number, s: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(s * 0.45, -s * 0.5, 0, -s);
      ctx.quadraticCurveTo(-s * 0.45, -s * 0.5, 0, 0);
      ctx.fill();
      ctx.restore();
    };
    for (const [x, y] of [[64, 88], [192, 216]]) {
      for (let i = -2; i <= 2; i += 1) leaf(x, y, i * 0.62, 58 - Math.abs(i) * 8);
      leaf(x, y, Math.PI, 26);
    }
    ctx.strokeStyle = '#1b2924';
    ctx.lineWidth = 2;
    for (const x of [0, 128, 256]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  }), 9, 5);
}

/** Wet sand and small stones. */
export function gravel(kit: Kit): THREE.CanvasTexture {
  return tile(paint(kit, 256, 256, (ctx, w, h) => {
    const rnd = seeded(77);
    ctx.fillStyle = '#8c7a58';
    ctx.fillRect(0, 0, w, h);
    const tones = ['#b39d70', '#6b5b40', '#a08a62', '#574a36', '#c8b68c'];
    for (let i = 0; i < 1500; i += 1) {
      ctx.fillStyle = tones[Math.floor(rnd() * tones.length)];
      ctx.beginPath();
      ctx.ellipse(rnd() * w, rnd() * h, 1.5 + rnd() * 4, 1 + rnd() * 3, rnd() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }), 4, 2);
}

/** A round spot that fades to nothing. */
export function glow(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.35, 'rgba(255, 255, 255, 0.42)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

/** Long slanting reflections for the front pane. */
export function sheen(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (const [x, width, a] of [[40, 34, 0.5], [92, 12, 0.32], [372, 56, 0.34], [452, 14, 0.24]]) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, `rgba(255, 255, 255, ${a})`);
      g.addColorStop(0.8, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x + 50, 0);
      ctx.lineTo(x + 50 + width, 0);
      ctx.lineTo(x + width - 50, h);
      ctx.lineTo(x - 50, h);
      ctx.fill();
    }
  });
}

/** The enamel dial behind a key: a worn scale from empty to full, clockwise from lower left. */
export const DIAL_FROM = Math.PI * 0.78;
export const DIAL_SWEEP = Math.PI * 1.44;
export function dial(kit: Kit, main: boolean): THREE.CanvasTexture {
  return paint(kit, 256, 256, (ctx, w, h) => {
    const c = w / 2;
    ctx.fillStyle = '#efe4c8';
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(c, c, 30, c, c, c);
    g.addColorStop(0, 'rgba(120, 90, 40, 0)');
    g.addColorStop(1, 'rgba(120, 90, 40, 0.45)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 13;
    ctx.strokeStyle = '#a8322a';
    ctx.beginPath();
    ctx.arc(c, c, 98, DIAL_FROM, DIAL_FROM + DIAL_SWEEP * 0.2);
    ctx.stroke();
    ctx.strokeStyle = main ? '#b8862f' : '#2e6a60';
    ctx.beginPath();
    ctx.arc(c, c, 98, DIAL_FROM + DIAL_SWEEP * 0.22, DIAL_FROM + DIAL_SWEEP);
    ctx.stroke();
    ctx.strokeStyle = '#2a2118';
    for (let i = 0; i <= 10; i += 1) {
      const a = DIAL_FROM + (DIAL_SWEEP * i) / 10;
      ctx.lineWidth = i % 5 === 0 ? 6 : 3;
      ctx.beginPath();
      ctx.moveTo(c + Math.cos(a) * 108, c + Math.sin(a) * 108);
      ctx.lineTo(c + Math.cos(a) * (i % 5 === 0 ? 82 : 90), c + Math.sin(a) * (i % 5 === 0 ? 82 : 90));
      ctx.stroke();
    }
  });
}

/** The sign on a gear's enamel boss, drawn so it reads from across the desk. */
export function gearFace(kit: Kit, id: GearId, enamel: number): THREE.CanvasTexture {
  return paint(kit, 256, 256, (ctx, w) => {
    const c = w / 2;
    ctx.fillStyle = `#${new THREE.Color(enamel).getHexString()}`;
    ctx.fillRect(0, 0, w, w);
    ctx.strokeStyle = '#f7ecd2';
    ctx.fillStyle = '#f7ecd2';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(c, c, 112, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 20;
    ctx.beginPath();
    if (id === 'drift') {
      for (const y of [98, 156]) {
        ctx.moveTo(52, y);
        ctx.bezierCurveTo(84, y - 44, 100, y - 44, 128, y);
        ctx.bezierCurveTo(156, y + 44, 172, y + 44, 204, y);
      }
      ctx.stroke();
    } else if (id === 'quick') {
      for (const x of [66, 128]) { ctx.moveTo(x, 72); ctx.lineTo(x + 58, 128); ctx.lineTo(x, 184); }
      ctx.stroke();
    } else if (id === 'ring') {
      ctx.arc(c, c, 58, 0.5, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(206, 84);
      ctx.lineTo(194, 138);
      ctx.lineTo(150, 104);
      ctx.fill();
    } else if (id === 'eight') {
      ctx.arc(86, c, 38, 0, Math.PI * 2);
      ctx.moveTo(208, c);
      ctx.arc(170, c, 38, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // A fish on its back.
      ctx.ellipse(116, 138, 62, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(168, 138);
      ctx.lineTo(214, 106);
      ctx.lineTo(214, 170);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(96, 166);
      ctx.lineTo(120, 196);
      ctx.lineTo(142, 164);
      ctx.fill();
      ctx.fillStyle = `#${new THREE.Color(enamel).getHexString()}`;
      ctx.beginPath();
      ctx.arc(82, 146, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

export function nameplate(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c99a45';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3a2610';
    ctx.lineWidth = 6;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.fillStyle = '#3a2610';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 74px Georgia, Times New Roman, serif';
    ctx.fillText('Clockwork', w / 2, 94, w - 70);
    ctx.fillText('Aquarium', w / 2, 170, w - 70);
  });
}

/** A maker's drawing of a fish, for the wall and the notebook. */
export function drawing(kit: Kit, paper: string, ink: string): THREE.CanvasTexture {
  return paint(kit, 512, 384, (ctx, w, h) => {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.globalAlpha = 0.9;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(230, 180, 130, 66, 0, 0, Math.PI * 2);
    ctx.moveTo(355, 180);
    ctx.lineTo(430, 120);
    ctx.lineTo(412, 180);
    ctx.lineTo(430, 240);
    ctx.closePath();
    ctx.moveTo(190, 120);
    ctx.quadraticCurveTo(240, 60, 290, 126);
    ctx.stroke();
    for (const [x, y, r] of [[200, 182, 28], [250, 176, 20], [286, 190, 14], [140, 166, 8]]) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.moveTo(x + r * 0.4, y);
      ctx.arc(x, y, r * 0.4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(60, 300 + i * 18);
      for (let x = 60; x < 200 + i * 30; x += 8) ctx.lineTo(x, 300 + i * 18 + ((x * 7 + i * 13) % 9) - 4);
      ctx.stroke();
    }
  });
}

/** A quaver, for the notes that rise from the music box. White, with a dark edge so it reads over brass. */
export function noteSign(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 96, 96, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const trace = () => {
      ctx.beginPath();
      ctx.ellipse(36, 70, 14, 10, -0.4, 0, Math.PI * 2);
      ctx.moveTo(48, 66);
      ctx.lineTo(48, 18);
      ctx.quadraticCurveTo(54, 34, 68, 38);
      ctx.quadraticCurveTo(74, 46, 66, 58);
    };
    trace();
    ctx.strokeStyle = 'rgba(30, 16, 6, 0.75)';
    ctx.lineWidth = 15;
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(36, 70, 14, 10, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  });
}

/** One side of a moth: a fore wing and a hind wing, dusty, with a dark eye on the fore wing. */
export function wing(kit: Kit): THREE.CanvasTexture {
  return paint(kit, 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const sheet = (points: number[], tone: string) => {
      ctx.beginPath();
      ctx.moveTo(points[0], points[1]);
      ctx.quadraticCurveTo(points[2], points[3], points[4], points[5]);
      ctx.quadraticCurveTo(points[6], points[7], points[8], points[9]);
      ctx.closePath();
      ctx.fillStyle = tone;
      ctx.fill();
    };
    sheet([0, 58, 70, 66, 88, 104, 40, 132, 0, 80], '#a88d62');
    sheet([0, 48, 60, 2, 126, 10, 118, 74, 0, 72], '#c9ad7e');
    ctx.strokeStyle = 'rgba(70, 46, 24, 0.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.moveTo(2, 60);
      ctx.lineTo(116, 16 + i * 13);
      ctx.stroke();
    }
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(104, 14);
    ctx.quadraticCurveTo(94, 40, 98, 66);
    ctx.stroke();
    ctx.fillStyle = '#3a2414';
    ctx.beginPath();
    ctx.arc(74, 40, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#efdcb2';
    ctx.beginPath();
    ctx.arc(74, 40, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });
}
