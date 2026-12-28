import { name } from '../lib/marks';
const sw = (y: number, a: number, l: number, p = 0) => { let d = ''; for (let x = 0; x <= 620; x += 10) d += `${d ? 'L' : 'M'}${x} ${(y + a * Math.sin(x / l + p)).toFixed(1)}`; return d; };
const tyre = (y: number, w: number, c = '') => `<path class="ty9 ${c}" style="stroke-width:${w}" d="M0 ${y}H620"/><path class="tz9" style="stroke-width:${w - 4}" d="M0 ${y}H620"/>`;
const vees = (y: number, w: number) => Array.from({ length: 21 }, (_, i) => `<path class="vb9" d="M${i * 30} ${y - w}l16 ${w}l-16 ${w}"/>`).join('');
const hoof = [40, 130, 220, 310, 400, 490, 580].map((x, i) => `<g transform="translate(${x} ${150 + (i % 2 ? 16 : -16)})"><path class="ty9f" d="M-2 -9c12 -3 18 4 18 8h-20zM-2 9c12 3 18 -4 18 -8h-20z"/></g>`).join('');
const v = (s: string) => `<g transform="translate(0 40)">${s}</g>`;
export default (el: HTMLElement) => name(el, 'Tracks on soft ground, seen from above', 'yardfig9', [
  { name: 'Bicycle', art: v(`<path class="ty9" style="stroke-width:9" d="${sw(150, 26, 62)}"/><path class="ty9 late" style="stroke-width:9" d="${sw(150, 12, 62, -0.7)}"/>`), why: 'One narrow line swings across another. The straighter one is the rear wheel.' },
  { name: 'Auto-rickshaw', art: v(tyre(70, 22) + tyre(150, 22) + tyre(230, 22)), why: 'Three lines: one front wheel between two rear wheels.' },
  { name: 'Car', art: v(tyre(62, 34) + tyre(238, 34)), why: 'Two lines, since the rear tyres follow the front.' },
  { name: 'Truck', art: v(tyre(42, 30) + tyre(78, 30) + tyre(222, 30) + tyre(258, 30)), why: 'The rear axle carries paired tyres on each side.' },
  { name: 'Tractor', art: v(`<path class="ty9 fnt" style="stroke-width:60" d="M0 66H620M0 234H620"/>${vees(66, 27)}${vees(234, 27)}`), why: 'Broad tyres with deep bars that meet in a V.' },
  { name: 'Bullock cart', art: v(`<path class="ty9" style="stroke-width:12" d="M0 58H620M0 242H620"/>${hoof}`), why: 'Two narrow lines with hoof prints between them.' },
], 'Which vehicle passed here?');
