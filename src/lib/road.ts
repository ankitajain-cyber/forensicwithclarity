import { btn, calm, h, range, say, svg } from './ui';
/** A collision at a crossing, told backwards. The reader starts from what was found and goes back to the approach. Traffic keeps to the left. */
const HIT = 0.55, BR = 0.28, L = (a: number, b: number, k: number) => a + (b - a) * k, cl = (v: number) => Math.max(0, Math.min(1, v)), ease = (k: number) => 1 - (1 - k) ** 2.2;
const AX = (t: number) => t < BR ? L(-120, 120, t / BR) : t < HIT ? L(120, 372, ease(cl((t - BR) / (HIT - BR)) * 0.62) / ease(0.62)) : L(372, 566, ease((t - HIT) / (1 - HIT)));
const AY = (t: number) => (t < HIT ? 233 : L(233, 158, ease((t - HIT) / (1 - HIT)))), AR = (t: number) => (t < HIT ? 0 : L(0, -38, ease((t - HIT) / (1 - HIT))));
const BX = (t: number) => (t < HIT ? 452 : L(452, 676, ease((t - HIT) / (1 - HIT)))), BY = (t: number) => (t < HIT ? L(720, 240, t / HIT) : L(240, 92, ease((t - HIT) / (1 - HIT)))), BA = (t: number) => (t < HIT ? 0 : L(0, 118, ease((t - HIT) / (1 - HIT))));
const car = (c: string) => `<g class="car6 ${c}"><rect x="-54" y="-25" width="108" height="50" rx="13"/><path d="M14 -20Q28 0 14 20L30 17Q38 0 30 -17ZM-30 -18Q-36 0 -30 18L-40 15Q-45 0 -40 -15Z"/></g>`;
const path = (f: (t: number) => number, g: (t: number) => number, a: number, b: number, r: (t: number) => number, side: number, back: number) => { if (b <= a) return ''; let d = ''; for (let i = 0; i <= 24; i++) { const t = L(a, b, i / 24), q = (r(t) * Math.PI) / 180, x = f(t) + Math.cos(q) * back - Math.sin(q) * side, y = g(t) + Math.sin(q) * back + Math.cos(q) * side; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return d; };
const glass = Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = 6 + ((i * 37) % 100) * 0.62; return [432 + Math.cos(a) * r + r * 0.7, 214 + Math.sin(a) * r * 0.8 - r * 0.35, i % 3]; });
const TELL: [number, string, string][] = [
  [0.985, 'What was found. ', 'Two cars at rest, three sets of tyre marks and a patch of broken glass. Now go back.'],
  [HIT + 0.012, 'After the impact. ', 'Curved scuff marks lead from the crossing to each car. Both moved to the north-east.'],
  [HIT - 0.012, 'The impact. ', 'The skid bends here and the glass lies here. The front of the yellow car met the left side of the white car.'],
  [BR + 0.01, 'Braking. ', 'The straight skid belongs to the yellow car. Its length gives the least speed at which braking began.'],
  [-1, 'The approach. ', 'No marks remain from this part. The evidence is silent, and so is the reconstruction.'],
];
export function mountRewind(el: HTMLElement) {
  const d = svg('0 0 1000 560', 'A crossing seen from above, with two cars, tyre marks and broken glass', `<rect class="vg6" width="1000" height="560"/><path class="rd6" d="M0 190H400V0H600V190H1000V370H600V560H400V370H0Z"/><path class="ln6" d="M0 280H392M608 280H1000M500 0V182M500 378V560"/><path class="st6" d="M392 286V366M406 378H494M608 194V274M506 182H594"/><g class="sk6"><path/><path/><path/><path/><path/><path/></g><g class="gl6">${glass.map(([x, y, k]) => `<path class="g${k}" d="M${x.toFixed(0)} ${y.toFixed(0)}l7 3l-4 6z"/>`).join('')}</g>${car('b6')}${car('a6')}<g class="no6"><path d="M952 110V46M938 66L952 44L966 66"/><text x="952" y="142" text-anchor="middle">N</text></g>`, 'cross6');
  const a = d.querySelector('.a6')!, b = d.querySelector('.b6')!, sk = [...d.querySelectorAll('.sk6 path')], gl = d.querySelector<SVGGElement>('.gl6')!, s = say(); let raf = 0;
  const r = range('Time', 0, 100, 0.5, 100, (v) => (v >= 99 ? 'As found' : v / 100 > HIT + 0.012 ? 'After the impact' : v / 100 > HIT - 0.012 ? 'Impact' : v / 100 > BR + 0.01 ? 'Braking' : 'Approach'), () => { cancelAnimationFrame(raf); play.textContent = 'Go back in time'; draw(); });
  const draw = () => {
    const t = r.v / 100; a.setAttribute('transform', `translate(${AX(t)} ${AY(t)}) rotate(${AR(t)})`); b.setAttribute('transform', `translate(${BX(t)} ${BY(t)}) rotate(${BA(t) - 90})`);
    const e = Math.min(t, HIT), z = () => 0; [[-19, 34], [19, 34]].forEach(([y, x], i) => sk[i].setAttribute('d', path(AX, AY, BR, e, z, y, x))); [[-19, 34], [19, 34]].forEach(([y, x], i) => sk[2 + i].setAttribute('d', path(AX, AY, HIT, t, AR, y, x))); [[-19, -34], [19, 34]].forEach(([y, x], i) => sk[4 + i].setAttribute('d', path(BX, BY, HIT, t, (q) => BA(q) - 90, y, x)));
    gl.style.opacity = t >= HIT ? '1' : '0'; const k = TELL.find((q) => t >= q[0])!; s.replaceChildren(h('strong', {}, k[1]), k[2]); el.dataset.t = t.toFixed(2);
  };
  const play = btn('Go back in time', () => { cancelAnimationFrame(raf); if (calm()) { const c = r.v / 100; r.v = c > 0.9 ? 75 : c > HIT + 0.02 ? HIT * 100 : c > HIT - 0.02 ? 42 : c > BR ? 10 : 100; draw(); return; } if (r.v < 1) { r.v = 100; draw(); return; } let last = performance.now(); const go = (n: number) => { r.v = Math.max(0, r.v - ((n - last) / 1000) * 15); last = n; draw(); if (r.v > 0) raf = requestAnimationFrame(go); else play.textContent = 'Return to the scene'; }; raf = requestAnimationFrame(go); });
  el.append(d, h('div', { class: 'side' }, r.el, s, play)); draw();
}
