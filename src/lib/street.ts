/**
 * One night street, drawn on canvas as a surveillance camera would record it. Every CCTV
 * picture on the site is a view of this same scene, so the figures can be compared.
 * Coordinates are 640 by 360. The scene repeats every LOOP seconds.
 */
export type Box = { id: string; kind: 'person' | 'vehicle' | 'bag' | 'animal'; x: number; y: number; w: number; h: number };
export const W = 640, H = 360, LOOP = 44, PLATE = 'ZZ 07 KX 4183';
type C = CanvasRenderingContext2D;
const g = (n: number) => `rgb(${n},${n + 2},${n + 4})`;
const face = "'Anek Latin Variable', sans-serif";
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mixv = (a: number, b: number, p: number) => a + (b - a) * clamp(p);

let still: HTMLCanvasElement | undefined;
function backdrop(c: C) {
  c.fillStyle = g(26); c.fillRect(0, 0, W, 90); c.fillStyle = g(52); c.fillRect(0, 26, W, 206);
  // upper floor: balconies, windows, wires
  const win = (x: number, on = false) => { c.fillStyle = g(on ? 176 : 30); c.fillRect(x, 40, 34, 40); c.strokeStyle = g(80); c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + 4 + i * 6.5, 40); c.lineTo(x + 4 + i * 6.5, 80); c.stroke(); } };
  [24, 92, 250, 318, 396, 560].forEach((x, i) => win(x, i === 2)); c.fillStyle = g(70); c.fillRect(170, 30, 60, 62); c.fillStyle = g(38); c.fillRect(178, 38, 44, 40); c.fillStyle = g(92); for (let i = 0; i < 8; i++) c.fillRect(171 + i * 8, 76, 3, 16); c.fillRect(168, 74, 64, 3);
  c.strokeStyle = g(14); c.lineWidth = 1.2; [[8, 22], [14, 34], [18, 20]].forEach(([a, b]) => { c.beginPath(); c.moveTo(0, a); c.quadraticCurveTo(320, b + 26, W, a + 4); c.stroke(); });
  // shops
  const shop = (x: number, w: number, name: string, open = false) => {
    c.fillStyle = g(84); c.fillRect(x, 98, w, 26); c.fillStyle = g(214); c.font = `700 15px ${face}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, x + w / 2, 112);
    c.fillStyle = g(open ? 190 : 66); c.fillRect(x + 6, 128, w - 12, 104);
    if (!open) { c.fillStyle = g(56); for (let y = 132; y < 230; y += 7) c.fillRect(x + 6, y, w - 12, 2.4); c.fillStyle = g(100); c.fillRect(x + w / 2 - 9, 222, 18, 4); }
    else { c.fillStyle = g(118); c.fillRect(x + 6, 196, w - 12, 36); c.fillStyle = g(90); for (let i = 0; i < 6; i++) { c.fillRect(x + 14 + i * ((w - 34) / 5), 146, 9, 18); c.fillRect(x + 12 + i * ((w - 34) / 5), 172, 12, 16); } }
  };
  shop(10, 128, 'Gupta Chemist'); shop(148, 118, 'Chai', true); shop(276, 130, 'Cycle Works'); 
  // cash machine
  c.fillStyle = g(104); c.fillRect(456, 98, 124, 134); c.fillStyle = g(228); c.fillRect(456, 98, 124, 26); c.fillStyle = g(24); c.font = `800 18px ${face}`; c.fillText('ATM', 518, 112); c.fillStyle = g(208); c.fillRect(466, 130, 104, 102); c.fillStyle = g(96); c.fillRect(518, 146, 38, 86); c.fillStyle = g(230); c.fillRect(524, 154, 26, 18); c.fillStyle = g(60); c.fillRect(524, 180, 26, 4); c.fillStyle = g(150); c.fillRect(466, 130, 3, 102); c.fillRect(508, 130, 2, 102);
  c.fillStyle = g(58); c.fillRect(416, 98, 34, 134); c.fillStyle = g(44); c.fillRect(421, 140, 24, 92);
  // pavement, kerb, road
  c.fillStyle = g(112); c.fillRect(0, 232, W, 34); c.strokeStyle = g(96); c.lineWidth = 1; for (let x = -20; x < W; x += 34) { c.beginPath(); c.moveTo(x + 12, 232); c.lineTo(x, 266); c.stroke(); } c.fillStyle = g(148); c.fillRect(0, 264, W, 7);
  for (let x = 0; x < W; x += 56) { c.fillStyle = g(40); c.fillRect(x, 264, 28, 7); }
  c.fillStyle = g(46); c.fillRect(0, 271, W, 89); c.fillStyle = g(120); for (let x = 20; x < W; x += 92) c.fillRect(x, 322, 46, 5);
  // lamp
  c.fillStyle = g(22); c.fillRect(434, 14, 5, 252); c.fillRect(398, 12, 41, 5); c.fillStyle = g(250); c.fillRect(392, 14, 24, 6);
  c.fillStyle = 'rgba(255,255,255,.085)'; c.beginPath(); c.moveTo(392, 20); c.lineTo(416, 20); c.lineTo(530, 290); c.lineTo(286, 290); c.fill(); c.fillStyle = 'rgba(255,255,255,.13)'; c.beginPath(); c.ellipse(406, 274, 128, 26, 0, 0, 7); c.fill();
  // parked scooter
  c.save(); c.translate(300, 262); c.strokeStyle = g(18); c.lineWidth = 5; [0, 44].forEach((x) => { c.beginPath(); c.arc(x, -8, 9, 0, 7); c.stroke(); }); c.fillStyle = g(176); c.beginPath(); c.moveTo(-6, -14); c.quadraticCurveTo(4, -34, 20, -30); c.lineTo(26, -16); c.lineTo(36, -16); c.lineTo(40, -44); c.lineTo(48, -44); c.lineTo(50, -14); c.lineTo(30, -8); c.fill(); c.fillStyle = g(24); c.fillRect(-6, -36, 28, 6); c.fillRect(34, -50, 14, 4); c.restore();
}
function person(c: C, x: number, y: number, dir: number, step: number, o: { shirt: number; bag?: boolean; still?: boolean; skirt?: boolean }) {
  const s = o.still ? 0 : Math.sin(step * 7), k = o.still ? 0 : Math.abs(Math.cos(step * 7)) * 1.4;
  c.save(); c.translate(x, y - k); c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, k, 14, 3.4, 0, 0, 7); c.fill(); c.scale(dir, 1); c.lineCap = 'round';
  const limb = (x1: number, y1: number, x2: number, y2: number, w: number, col: number) => { c.strokeStyle = g(col); c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  limb(-1, -52, -s * 8 - 1, -33, 4.4, o.shirt - 30);
  if (o.skirt) { c.fillStyle = g(o.shirt - 16); c.beginPath(); c.moveTo(-7, -40); c.lineTo(7, -40); c.lineTo(11 + s * 2, -3); c.lineTo(-11 + s * 2, -3); c.fill(); } else { limb(0, -30, -s * 10, -2, 6, 30); limb(0, -30, s * 10, -2, 6, 38); }
  c.fillStyle = g(o.shirt); c.beginPath(); c.roundRect(-8, -56, 16, 29, 6); c.fill(); limb(1, -52, s * 8 + 2, -33, 4.6, o.shirt - 14);
  c.fillStyle = g(158); c.beginPath(); c.ellipse(1, -64, 6, 7.4, 0, 0, 7); c.fill(); c.fillStyle = g(20); c.beginPath(); c.arc(0, -66.5, 6.6, Math.PI * 0.92, Math.PI * 2.02); c.fill(); if (o.skirt) { c.beginPath(); c.ellipse(-5, -61, 3.4, 7, 0.2, 0, 7); c.fill(); }
  if (o.bag) bag(c, s * 8 + 4, -14); c.restore();
}
function bag(c: C, x: number, y: number) { c.strokeStyle = g(196); c.lineWidth = 2; c.beginPath(); c.arc(x, y - 13, 5, Math.PI, 0); c.stroke(); c.fillStyle = g(206); c.fillRect(x - 10, y - 13, 20, 14); c.fillStyle = g(150); c.fillRect(x - 10, y - 8, 20, 2); }
function auto(c: C, x: number, t: number) {
  c.save(); c.translate(x, 316); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(46, 2, 58, 6, 0, 0, 7); c.fill(); c.fillStyle = g(190); c.beginPath(); c.moveTo(-2, -12); c.lineTo(2, -60); c.quadraticCurveTo(8, -72, 30, -72); c.lineTo(72, -70); c.quadraticCurveTo(88, -52, 92, -34); c.lineTo(100, -12); c.fill(); c.fillStyle = g(30); c.fillRect(12, -60, 30, 28); c.fillRect(48, -60, 26, 30); c.fillStyle = g(86); c.fillRect(-2, -26, 100, 16); c.fillStyle = g(250); c.beginPath(); c.arc(97, -20, 5, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(98, -24); c.lineTo(210, -34); c.lineTo(210, 14); c.lineTo(98, -14); c.fill(); [14, 82].forEach((w) => { c.fillStyle = g(12); c.beginPath(); c.arc(w, -5, 10, 0, 7); c.fill(); c.strokeStyle = g(130); c.lineWidth = 2; c.beginPath(); c.moveTo(w - 5 * Math.cos(t * 9), -5 - 5 * Math.sin(t * 9)); c.lineTo(w + 5 * Math.cos(t * 9), -5 + 5 * Math.sin(t * 9)); c.stroke(); }); c.restore();
}
export function plate(c: C, x: number, y: number, w: number, h: number, dirt = false) { c.fillStyle = '#f2f3f4'; c.fillRect(x, y, w, h); c.strokeStyle = '#111'; c.lineWidth = h * 0.06; c.strokeRect(x + h * 0.07, y + h * 0.07, w - h * 0.14, h - h * 0.14); c.fillStyle = '#0c0d0e'; c.font = `800 ${h * 0.66}px ${face}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(PLATE, x + w / 2, y + h * 0.55, w * 0.9); if (dirt) { c.fillStyle = 'rgba(80,80,80,.5)'; c.fillRect(x + w * 0.3, y, w * 0.08, h); } }
function car(c: C, x: number) {
  c.save(); c.translate(x, 336); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(74, 4, 88, 7, 0, 0, 7); c.fill(); c.fillStyle = g(150); c.beginPath(); c.moveTo(0, -8); c.lineTo(2, -34); c.lineTo(28, -40); c.lineTo(50, -64); c.lineTo(108, -64); c.lineTo(132, -40); c.lineTo(148, -34); c.lineTo(150, -8); c.fill(); c.fillStyle = g(26); c.beginPath(); c.moveTo(36, -40); c.lineTo(54, -59); c.lineTo(76, -59); c.lineTo(76, -40); c.fill(); c.beginPath(); c.moveTo(82, -40); c.lineTo(82, -59); c.lineTo(104, -59); c.lineTo(122, -40); c.fill();
  c.fillStyle = g(252); c.beginPath(); c.ellipse(5, -26, 4, 6, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(2, -30); c.lineTo(-120, -44); c.lineTo(-120, 8); c.lineTo(2, -18); c.fill(); [32, 118].forEach((w) => { c.fillStyle = g(12); c.beginPath(); c.arc(w, -6, 12, 0, 7); c.fill(); c.fillStyle = g(120); c.beginPath(); c.arc(w, -6, 5, 0, 7); c.fill(); }); plate(c, 58, -22, 38, 9); c.restore();
}
function dog(c: C, x: number, t: number) { const s = Math.sin(t * 11) * 4; c.save(); c.translate(x, 284); c.fillStyle = g(130); c.strokeStyle = g(120); c.lineWidth = 3; c.lineCap = 'round'; [[-9, s], [-7, -s], [9, -s], [11, s]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, -9); c.lineTo(a + b, 0); c.stroke(); }); c.beginPath(); c.ellipse(0, -12, 13, 5, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(15, -17, 5.4, 4, 0.2, 0, 7); c.fill(); c.beginPath(); c.moveTo(-12, -14); c.quadraticCurveTo(-20, -20, -16, -25); c.stroke(); c.restore(); }

/** Where everything is at time t. */
export function actors(time: number) {
  const t = ((time % LOOP) + LOOP) % LOOP, a: (Box & { draw: (c: C) => void })[] = [];
  const add = (id: string, x: number, y: number, dir: number, o: Parameters<typeof person>[5]) => { if (x > -20 && x < W + 20) a.push({ id, kind: 'person', x: x - 13, y: y - 73, w: 26, h: 75, draw: (c) => person(c, x, y, dir, t, o) }); };
  const put = (x: number, y: number) => a.push({ id: 'bag', kind: 'bag', x: x - 12, y: y - 20, w: 24, h: 22, draw: (c) => bag(c, x, y) });
  // One person waits at the tea stall. Another crosses the frame. A third puts a bag down and leaves; a fourth takes it.
  add('waiting', 226, 256, 1, { shirt: 200, still: true });
  if (t < 30) add('walker', mixv(-20, 660, t / 28), 262, 1, { shirt: 92 });
  if (t > 3 && t < 9) add('carrier', mixv(660, 384, (t - 3) / 6), 252, -1, { shirt: 232, bag: true }); else if (t >= 9 && t < 11) add('carrier', 384, 252, -1, { shirt: 232, still: true }); else if (t >= 11 && t < 18) add('carrier', mixv(384, 670, (t - 11) / 7), 252, 1, { shirt: 232 });
  if (t >= 9.6 && t < 32) put(372, 256);
  if (t > 25 && t < 32) add('taker', mixv(-20, 366, (t - 25) / 7), 254, 1, { shirt: 60 }); else if (t >= 32 && t < 41) add('taker', mixv(366, -30, (t - 32) / 8), 254, -1, { shirt: 60, bag: true });
  if (t > 14 && t < 38) add('woman', mixv(670, -30, (t - 14) / 23), 264, -1, { shirt: 168, skirt: true });
  if (t > 6 && t < 13) { const x = mixv(-120, 660, (t - 6) / 7); a.push({ id: 'auto', kind: 'vehicle', x, y: 243, w: 102, h: 74, draw: (c) => auto(c, x, t) }); }
  if (t > 20 && t < 28) { const x = mixv(670, -170, (t - 20) / 8); a.push({ id: 'car', kind: 'vehicle', x, y: 270, w: 150, h: 72, draw: (c) => car(c, x) }); }
  if (t > 28) { const x = mixv(-20, 660, (t - 28) / 13); a.push({ id: 'dog', kind: 'animal', x: x - 18, y: 260, w: 40, h: 26, draw: (c) => dog(c, x, t) }); }
  return a.sort((p, q) => p.y + p.h - q.y - q.h);
}
const inside = (b: Box) => b.x + b.w > 0 && b.x < W;
/** Draws one frame into a 640 by 360 space and returns what is in it. */
export function scene(c: C, time: number, o: { empty?: boolean; only?: string[] } = {}): Box[] {
  if (!still) { still = document.createElement('canvas'); still.width = W * 2; still.height = H * 2; const s = still.getContext('2d')!; s.scale(2, 2); backdrop(s); }
  c.drawImage(still, 0, 0, W, H); if (o.empty) return [];
  const list = actors(time).filter((a) => inside(a) && (!o.only || o.only.includes(a.id))); list.forEach((a) => a.draw(c)); return list.map(({ draw, ...b }) => b);
}
export const label = (c: C, s: string, x: number, y: number, size = 15, align: CanvasTextAlign = 'left') => { c.font = `650 ${size}px ${face}`; c.textAlign = align; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(0,0,0,.85)'; c.lineWidth = size / 4; c.strokeText(s, x, y); c.fillStyle = '#fff'; c.fillText(s, x, y); };
export const clock = (sec: number) => { const s = Math.floor(sec), p = (n: number) => String(Math.floor(n) % 60).padStart(2, '0'); return `${String(Math.floor(s / 3600) % 24).padStart(2, '0')}:${p(s / 60)}:${p(s)}`; };
export const box = (c: C, b: { x: number; y: number; w: number; h: number }, text = '', col = '#ffcd1a') => { c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(b.x, b.y, b.w, b.h); if (text) { c.font = `650 11px ${face}`; const w = c.measureText(text).width + 8; c.fillStyle = col; c.fillRect(b.x - 1, b.y - 15, w, 15); c.fillStyle = '#14110a'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(text, b.x + 3, b.y - 4); } };
export const NAMES = { person: 'Person', vehicle: 'Vehicle', bag: 'Bag', animal: 'Animal' };
let grain: HTMLCanvasElement | undefined;
export function noise(c: C, w: number, h: number, a = 0.12) { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 256; const x = grain.getContext('2d')!, d = x.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'overlay'; const ox = Math.random() * 256, oy = Math.random() * 256; for (let x = -ox; x < w; x += 256) for (let y = -oy; y < h; y += 256) c.drawImage(grain, x, y); c.restore(); }

/** Runs a drawing at camera speed, only while its canvas is on screen. A still frame is shown when motion is reduced. */
export function run(canvas: HTMLElement, draw: (t: number) => void, fps = 15) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let on = false, last = 0, begun = 0;
  const tick = (now: number) => { if (!on || !canvas.isConnected) return; if (now - last >= 1000 / fps - 2) { last = now; begun ||= now; draw((now - begun) / 1000); } requestAnimationFrame(tick); };
  if (calm) { draw(0); document.fonts?.ready.then(() => draw(0)); return; }
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting && !document.hidden; if (on && !was) requestAnimationFrame(tick); }).observe(canvas);
}
/** Sizes a canvas to its box and returns a context scaled to `w` units across. */
export function fit(canvas: HTMLCanvasElement, w: number, h: number) { const d = Math.min(2, devicePixelRatio || 1), cw = canvas.clientWidth || w; const pw = Math.round(cw * d), ph = Math.round((cw * h * d) / w); if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; } const c = canvas.getContext('2d')!; c.setTransform(pw / w, 0, 0, pw / w, 0, 0); return c; }

const START = 22 * 3600 + 40 * 60;
/** What each camera on the monitor wall shows. The key is the note it leads to. */
const VIEWS: Record<string, (c: C, t: number) => void> = {
  'cctv-basics': (c, t) => { scene(c, t); },
  'camera-types': (c, t) => { const z = 2.1, x = (Math.sin(t / 5) * 0.5 + 0.5) * (W - W / z), y = 70; c.save(); c.scale(z, z); c.translate(-x, -y - Math.sin(t / 7) * 12); scene(c, t); c.restore(); label(c, `Pan ${Math.round((x / (W - W / z)) * 180)}°`, 620, 340, 22, 'right'); },
  'lenses-and-ptz': (c, t) => { c.fillStyle = '#050607'; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.arc(320, 180, 176, 0, 7); c.clip(); for (let i = 7; i >= 0; i--) { const r = 176 * Math.sin(((i + 1) / 8) * 1.5708), k = 0.62 + (1 - i / 7) * 0.5; c.save(); c.beginPath(); c.arc(320, 180, r + 1, 0, 7); c.clip(); c.translate(320, 180); c.scale(k, k); c.translate(-320, -196); scene(c, t); c.restore(); } c.restore(); },
  'night-cameras': (c, t) => { scene(c, t); c.save(); c.globalCompositeOperation = 'difference'; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#8f8f8f'; c.fillRect(0, 0, W, H); c.restore(); actors(t).filter((a) => a.kind === 'person' || a.kind === 'animal').forEach((a) => { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(a.x + a.w / 2, a.y + a.h / 2, a.w * 0.42, a.h * 0.5, 0, 0, 7); c.fill(); }); },
  'resolution-and-pixel-density': (c, t) => { scene(c, t); const n = 40; for (let y = 0; y < 23; y++) for (let x = 20; x < n; x++) c.drawImage(c.canvas, ((x + 0.5) / n) * c.canvas.width, Math.min(c.canvas.height - 2, ((y + 0.5) / 22.5) * c.canvas.height), 1, 1, x * 16, y * 16, 16.5, 16.5); c.fillStyle = '#fff'; c.fillRect(318, 0, 4, H); },
  'networked-and-mobile-cameras': (c, t) => { c.save(); c.translate(320, 180); c.rotate(Math.sin(t * 0.5) * 0.09); c.scale(1.25, 1.25); c.translate(-320 + Math.sin(t * 0.3) * 40, -190 + Math.cos(t * 0.4) * 14); scene(c, t); c.restore(); c.strokeStyle = '#fff'; c.lineWidth = 4; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(320 + x * 70, 180 + y * 100); c.lineTo(320 + x * 100, 180 + y * 100); c.lineTo(320 + x * 100, 180 + y * 70); c.stroke(); } label(c, `Height ${(14 + Math.sin(t * 0.4)).toFixed(1)} m`, 20, 338, 26); },
  'dvr-nvr-and-cables': (c, t) => { scene(c, t); const y = ((t * 46) % 460) - 60; c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(0, y, W, 34); c.drawImage(c.canvas, 0, ((y + 34) * c.canvas.height) / H, c.canvas.width, Math.max(1, (12 * c.canvas.height) / H), 14, y + 34, W, 12); },
  'storage-and-sensors': (c, t) => { scene(c, t); const p = (t / 20) % 1; c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(20, 318, 600, 22); for (let i = 0; i < 30; i++) { c.fillStyle = i / 30 < p ? '#fff' : 'rgba(255,255,255,.32)'; c.fillRect(24 + i * 19.8, 322, 17, 14); } },
  'vms-and-networks': (c, t) => { [[0, 0, 0], [1, 0, 11], [0, 1, 21], [1, 1, 32]].forEach(([x, y, d]) => { c.save(); c.beginPath(); c.rect(x * 322, y * 182, 318, 178); c.clip(); c.translate(x * 322, y * 182); c.scale(0.5, 0.5); scene(c, t + d); c.restore(); }); c.fillStyle = '#000'; c.fillRect(318, 0, 4, H); c.fillRect(0, 178, W, 4); },
  'monitoring-stations': (c, t) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { c.save(); c.beginPath(); c.rect((i % 3) * 215, Math.floor(i / 3) * 121, 210, 117); c.clip(); c.translate((i % 3) * 215, Math.floor(i / 3) * 121); c.scale(0.33, 0.33); if (i !== 7) scene(c, t + i * 4.7); c.restore(); } if (Math.floor(t * 1.5) % 2) label(c, 'Video lost', 320, 306, 26, 'center'); },
  'system-design-and-bandwidth': (c, t) => { const k = Math.floor(t / 1.6) * 1.6; scene(c, k); const p = 0.72 + Math.sin(t * 1.7) * 0.24; c.fillStyle = 'rgba(0,0,0,.66)'; c.fillRect(20, 306, 600, 34); c.fillStyle = p > 0.84 ? '#ff5a4d' : '#fff'; c.fillRect(24, 310, 592 * p, 26); },
  'acquisition-and-custody': (c, t) => { scene(c, t + 5); label(c, `Recorder ${clock(START + 720 + t)}`, 20, 304, 26); label(c, `Correct ${clock(START + t)}`, 20, 338, 26); },
  'recorder-extraction': (c, t) => { scene(c, t); const p = (t / 14) % 1; c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(120, 128, 400, 104); label(c, `Exporting ${Math.round(p * 100)}%`, 144, 172, 28); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(144, 190, 352, 18); c.fillStyle = '#ffcd1a'; c.fillRect(144, 190, 352 * p, 18); },
  'hashing-and-authentication': (c, t) => { scene(c, t); const n = Math.floor(t * 3); c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(0, 268, W, 92); c.fillStyle = '#fff'; c.font = '600 25px ui-monospace, monospace'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; for (let r = 0; r < 2; r++) c.fillText(Array.from({ length: 36 }, (_, i) => '0123456789abcdef'[Math.floor(Math.abs(Math.sin((i + 1) * 12.9 + r * 78 + n) * 43758)) % 16]).join(''), 22, 306 + r * 34); },
  'video-enhancement': (c, t) => { scene(c, t + 18); const x = (Math.sin(t / 2) * 0.32 + 0.5) * W; c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(0, 0, x, H); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(x, 0, W - x, H); c.fillStyle = '#fff'; c.fillRect(x - 1.5, 0, 3, H); },
  'frames-and-tools': (c, t) => { const n = Math.floor(t * 1.5); scene(c, 20 + (n % 12) * 0.6); c.fillStyle = '#0c0d0e'; c.fillRect(0, 296, W, 64); for (let i = -1; i < 9; i++) { c.save(); c.beginPath(); c.rect(i * 80 + 3, 302, 74, 52); c.clip(); c.translate(i * 80 + 3, 302); c.scale(0.145, 0.145); scene(c, 20 + (((n + i - 4) % 12) + 12) % 12 * 0.6); c.restore(); } c.strokeStyle = '#ffcd1a'; c.lineWidth = 5; c.strokeRect(322, 300, 76, 56); },
  'cctv-in-court': (c, t) => { scene(c, Math.floor(t / 4) * 4 + 12); c.strokeStyle = '#fff'; c.lineWidth = 12; c.strokeRect(6, 6, W - 12, H - 12); c.fillStyle = '#fff'; c.fillRect(0, 300, 260, 60); c.fillStyle = '#111'; c.font = `750 28px ${face}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Section 63 BSA', 20, 332); },
  'cctv-cases': (c, t) => { c.fillStyle = '#1b1713'; c.fillRect(0, 0, W, H); [[150, 190, -0.13, 9.4], [470, 176, 0.09, 24], [310, 200, -0.03, 33 + Math.floor(t / 3) % 5]].forEach(([x, y, r, k]) => { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = '#f3efe4'; c.fillRect(-160, -106, 320, 212); c.beginPath(); c.rect(-150, -96, 300, 169); c.clip(); c.translate(-150, -96); c.scale(0.469, 0.469); scene(c, k); c.restore(); }); },
  'video-analytics': (c, t) => { const b = scene(c, t), x = 340; const hit = b.some((o) => o.kind === 'person' && Math.abs(o.x + o.w / 2 - x) < 14); c.strokeStyle = hit ? '#ff3b30' : '#ffcd1a'; c.lineWidth = 5; c.setLineDash([14, 9]); c.beginPath(); c.moveTo(x + 14, 236); c.lineTo(x - 40, 356); c.stroke(); c.setLineDash([]); if (hit) { c.fillStyle = '#ff3b30'; c.fillRect(0, 312, 210, 48); c.fillStyle = '#fff'; c.font = `750 25px ${face}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Line crossed', 20, 338); } },
  detection: (c, t) => { scene(c, t).forEach((b) => box(c, b, NAMES[b.kind])); },
  'number-plates-and-faces': (c, t) => { const s = 20.6 + ((t / 2.2) % 5.6), car = actors(s).find((a) => a.id === 'car'); c.save(); if (car) { c.scale(3.6, 3.6); c.translate(-clamp(car.x - 4, 0, W - 178), -258); } scene(c, s); if (car) box(c, { x: car.x + 56, y: 312, w: 42, h: 13 }); c.restore(); },
  'crowds-and-behaviour': (c, t) => { scene(c, t, { empty: true }); const all = Array.from({ length: 9 }, (_, i) => actors(t * 0.6 + i * 4.9).filter((a) => a.kind === 'person' && a.id !== 'waiting').map((a) => ({ a, dy: ((i * 37) % 5) * 5 - 6 }))).flat().sort((p, q) => p.a.y + p.dy - q.a.y - q.dy); all.forEach(({ a, dy }) => { c.save(); c.translate(0, dy); a.draw(c); c.restore(); }); label(c, `Estimate ${all.length} ± ${Math.max(2, Math.round(all.length * 0.15))}`, 20, 338, 28); },
  'tracking-and-surveillance': (c, t) => { const b = scene(c, t); const p = b.find((x) => x.id === 'walker') ?? b.find((x) => x.id === 'woman'); c.fillStyle = '#ffcd1a'; if (p) { for (let i = 0; i < 26; i++) { const q = actors(t - i * 0.45).find((x) => x.id === p.id); if (q && t % LOOP > i * 0.45) c.fillRect(q.x + q.w / 2 - 2, q.y + q.h - 2, 4, 4); } box(c, p, 'Track 01'); } },
  'future-of-analytics': (c, t) => { const b = scene(c, t); b.filter((o) => o.kind === 'bag' || (o.id === 'carrier' && t % LOOP < 9) || (o.id === 'taker' && t % LOOP > 32)).forEach((o) => box(c, o)); c.fillStyle = '#fff'; c.fillRect(20, 298, 430, 44); c.fillStyle = '#111'; c.font = `600 25px ${face}`; c.textAlign = 'left'; c.textBaseline = 'middle'; const q = 'person with a white bag'; c.fillText(q.slice(0, Math.min(q.length, Math.floor((t % 12) * 5))) + (Math.floor(t * 2) % 2 ? '|' : ''), 36, 322); },
};
export function mountStreets(root: ParentNode = document) {
  root.querySelectorAll<HTMLCanvasElement>('canvas[data-street]').forEach((el, i) => {
    const key = el.dataset.street!, view = VIEWS[key];
    if (key === 'title') return run(el, (t) => { const r = el.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1); el.width = r.width * d; el.height = r.height * d; const c = el.getContext('2d')!, k = Math.max(el.width / W, el.height / 300); c.setTransform(k, 0, 0, k, (el.width - W * k) * 0.7, el.height - H * k); scene(c, t + 4); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(6,8,10,.62)'; c.fillRect(0, 0, el.width, el.height); noise(c, el.width, el.height, 0.14); }, 12);
    run(el, (t) => { const c = fit(el, W, H); (view ?? VIEWS['cctv-basics'])(c, t + i * 3.7 + 6); noise(c, W, H); label(c, `CAM ${String(i + 1).padStart(2, '0')}`, 20, 38, 26); label(c, clock(START + t + i * 3.7), 620, 38, 26, 'right'); }, 12);
  });
}
