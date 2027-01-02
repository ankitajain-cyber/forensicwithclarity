import { range } from '../lib/ui'; import { one } from '../lib/bench'; import { rgb } from '../lib/colour'; import { pan, target, tx } from '../lib/target';
type X = [number, number];
const band = (w: number, g: number, y: number) => { const p = (w / g / 1000) * 76; return Array.from({ length: 150 }, (_, i) => `<rect x="${i * 4}" y="${y}" width="4.5" height="120" style="fill:${rgb(w, Math.cos((Math.PI * (i * 4 + 2 - 300)) / p) ** 2)}"/>`).join(''); };
export default (el: HTMLElement) => {
  const d = pan('Two strips of bright and dark fringes', 350), w = range('Wavelength', 430, 670, 20, 550, (v) => `${v} nm`, () => t?.draw()), g = range('Gap between slits', 0.2, 1, 0.1, 0.9, (v) => `${v.toFixed(1)} mm`, () => t?.draw());
  let t: { draw: () => void } | undefined; t = target<X>(el, [w, g], d.el, { word: 'pattern', make: () => [one([450, 490, 530, 590, 650]), one([0.2, 0.3, 0.4, 0.5, 0.6])], ask: () => 'Make your fringes equal to those of the sample. Match the colour first, then the spacing.', ans: (x) => x, near: [20, 0.01], miss: (x) => (Math.abs(w.v - x[0]) > 20 ? 'The colour does not agree.' : g.v > x[1] ? 'Your fringes are too close together. Bring the slits nearer to each other.' : 'Your fringes are too wide. Move the slits apart.'), why: (x) => `${x[0]} nm with a gap of ${x[1]} mm gives a fringe width of ${(x[0] / x[1] / 1000).toFixed(2)} mm on a screen 1 m away. A wider gap gives narrower fringes.`,
    draw: (x) => d.set(`${tx(12, 34, 'Sample', 'w', 'start')}${band(x[0], x[1], 46)}${tx(12, 208, 'Yours', 'w', 'start')}${band(w.v, g.v, 220)}`) });
};
