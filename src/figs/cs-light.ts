import { canvas, h, range, say } from '../lib/ui';
/** A shoe print in soil, shaded from its own relief. Low light throws shadows into the pattern. */
const W = 420, H = 230;
export default (el: HTMLElement) => {
  const cv = canvas(W, H, 'A shoe print in soil, lit from one side'), c = cv.getContext('2d')!, s = say(), z = new Float32Array(W * H);
  const wide = (u: number) => (u < 0.4 ? 27 + 9 * Math.sin((u / 0.4) * Math.PI) : u < 0.55 ? 30 - 6 * Math.sin(((u - 0.4) / 0.15) * Math.PI) : 30 + 16 * Math.sin(((u - 0.55) / 0.45) * Math.PI * 0.8)) * Math.min(1, Math.sqrt(Math.min(u, 1 - u) * 16));
  let r = 7; const rn = () => ((r = (r * 16807) % 2147483647) / 2147483647), lump = Array.from({ length: 60 }, () => [rn() * W, rn() * H, 8 + rn() * 26, rn() - 0.5]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x - 40) / 340, v = y - H / 2 - Math.sin(u * 3) * 6; let q = (rn() - 0.5) * 0.35; for (const [a, b, d, k] of lump) { const e = ((x - a) ** 2 + (y - b) ** 2) / (d * d); if (e < 4) q += k * Math.exp(-e) * 1.6; }
    if (u > 0 && u < 1) { const w = wide(u) * 1.45, e = Math.min(1, Math.max(0, (w - Math.abs(v)) / 5)); if (e > 0 && !(u > 0.42 && u < 0.5)) { const heel = u < 0.42, pat = heel ? Math.sin(x / 3.4) > 0.1 : Math.sin((x + Math.abs(v) * 0.9) / 4.2) > 0.05; const cut = !heel && Math.hypot(x - 300, v + 14) < 9; q -= e * (3.2 + (pat && !cut ? 2.4 : 0)); } } z[y * W + x] = q;
  }
  const img = c.createImageData(W, H), a = range('Height of the light', 5, 90, 5, 90, (v) => `${v}°`, () => draw()), b = range('Direction of the light', 0, 345, 15, 45, (v) => `${v}°`, () => draw());
  const draw = () => {
    const A = (a.v * Math.PI) / 180, B = (b.v * Math.PI) / 180, lx = Math.cos(A) * Math.cos(B), ly = Math.cos(A) * Math.sin(B), lz = Math.sin(A), gain = 0.92 / Math.max(0.42, lz ** 0.6);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, dx = (z[i + (x < W - 1 ? 1 : 0)] - z[i - (x ? 1 : 0)]) * 0.42, dy = (z[y < H - 1 ? i + W : i] - z[y ? i - W : i]) * 0.42, l = Math.max(0.06, ((-dx * lx - dy * ly + lz) / Math.sqrt(dx * dx + dy * dy + 1)) * gain); img.data.set([Math.min(255, 176 * l), Math.min(255, 142 * l), Math.min(255, 104 * l), 255], i * 4); }
    c.putImageData(img, 0, 0); s.replaceChildren(h('strong', {}, a.v >= 65 ? 'The pattern is flat. ' : a.v > 45 ? 'Some relief appears. ' : a.v >= 10 ? 'The pattern stands out. ' : 'The light is too low. '), a.v >= 65 ? 'Light from above fills every groove, so there are no shadows.' : a.v > 45 ? 'Lower the light further.' : a.v >= 10 ? 'Turn the light around. Bars that run along the beam lose their shadows, so photographs are taken from several sides.' : 'Long shadows begin to cover the detail.');
  };
  el.append(h('div', { class: 'rake' }, cv, h('div', { class: 'side' }, a.el, b.el, s))); draw();
};
