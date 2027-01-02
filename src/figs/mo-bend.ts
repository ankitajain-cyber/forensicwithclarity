import { range } from '../lib/ui'; import { pan, target, tx } from '../lib/target';
type X = { r: number; b: number; u: number; n: string };
const A: X[] = [{ r: 100, b: 0, u: 0.7, n: 'dry and level' }, { r: 100, b: 0, u: 0.3, n: 'wet and level' }, { r: 300, b: 15, u: 0.2, n: 'banked and slippery' }, { r: 50, b: 0, u: 0.7, n: 'dry and level, with a sharp bend' }, { r: 100, b: 10, u: 0.6, n: 'dry and banked' }];
export default (el: HTMLElement) => {
  const V = (x: X) => { const t = Math.tan((x.b * Math.PI) / 180); return Math.sqrt((9.8 * x.r * (x.u + t)) / (1 - x.u * t)); };
  const d = pan('A car seen from behind on a bend', 340), s = range('Speed', 5, 45, 0.5, 10, (v) => `${v} m/s`, () => {});
  target<X>(el, [s], d.el, { word: 'bend', make: (i) => A[i % A.length], ask: (x) => `The road is ${x.n}. Find the greatest safe speed.`, ans: (x) => [Math.round(V(x) * 2) / 2], near: [1], miss: (x) => (s.v > V(x) ? 'Too fast. The tyres slip and leave yaw marks.' : `Safe, but the car can go faster.${x.b ? ' Remember the help of the bank.' : ''}`), why: (x) => `${x.b ? `v² = r g (μ + tan θ) ÷ (1 − μ tan θ)` : 'v = √(μ g r)'}, which gives ${V(x).toFixed(1)} m/s, or ${Math.round(V(x) * 3.6)} km/h. The mass of the car does not matter.`,
    draw: (x, done) => d.set(`<g transform="rotate(${-x.b} 300 230)"><path class="wh" d="M60 232H560"/><path class="re" d="M215 214V160L238 104H362L385 160V214Z"/><path class="wi" d="M246 152L260 116H340L354 152Z"/><rect class="dk" x="222" y="206" width="34" height="26"/><rect class="dk" x="344" y="206" width="34" height="26"/>${done ? '<path class="ar" d="M205 180H100M128 156L96 180L128 204"/>' : ''}</g>${tx(300, 316, `r ${x.r} m, μ ${x.u}, bank ${x.b}°`, 'w')}`) });
};
