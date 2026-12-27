import { btn, h, pick, range, say, svg } from '../lib/ui';
type C = { a: string; b: string; ta: string; tb: string; keep: [number, number] };
const K: Record<string, C> = { car: { a: 'Car door', b: 'Cyclist’s sleeve', ta: 'paint flakes', tb: 'fibres', keep: [7, 16] }, shoe: { a: 'Wet soil', b: 'Shoe sole', ta: 'soil grains', tb: 'rubber specks', keep: [9, 20] }, glass: { a: 'Broken window', b: 'Woollen cuff', ta: 'glass fragments', tb: 'fibres', keep: [4, 30] } };
const N = 40, R = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export default function (el: HTMLElement) {
  let kind = 'car', force = 'f', met = false; const s = say(), d = svg('0 0 600 330', 'Two surfaces and the particles on each', '<g data-g></g>'), g = d.querySelector('[data-g]')!, hours = range('Time since contact', 0, 24, 1, 0, (v) => (v ? `${v} ${v === 1 ? 'hour' : 'hours'}` : 'At once'), () => draw());
  const go = btn('Bring them together', () => { met = !met; hours.v = 0; draw(true); });
  const draw = (move = false) => {
    const c = K[kind], t = hours.v, moved = force === 'f' ? 26 : 9, dots = (own: boolean) => Array.from({ length: N }, (_, i) => { const over = met && i < moved, held = R(i, 9) < Math.exp(-t / c.keep[own ? 0 : 1]), home = own ? 0 : 330, away = own ? 330 : 0, x = (over ? away : home) + 24 + R(i, own ? 1 : 3) * 222, y = over && !held ? 306 + R(i, 5) * 14 : 62 + R(i, own ? 2 : 4) * 176; return { over, held, svg: own ? `<rect x="${x - 5}" y="${y - 5}" width="11" height="11" transform="rotate(${R(i, 6) * 90} ${x} ${y})" class="pa${over ? ' over' : ''}"/>` : `<path d="M${x - 9} ${y}q9 ${R(i, 7) * 22 - 11} 18 0" class="pb${over ? ' over' : ''}"/>` }; });
    const A = dots(true), B = dots(false), left = (z: typeof A) => z.filter((x) => x.over && x.held).length;
    g.innerHTML = `<rect x="0" y="44" width="270" height="212" class="sa"/><rect x="330" y="44" width="270" height="212" class="sb"/><text x="0" y="28">${c.a}</text><text x="330" y="28">${c.b}</text><path d="M0 296H600" class="floor"/>${A.map((x) => x.svg).join('')}${B.map((x) => x.svg).join('')}`;
    if (move) g.animate([{ opacity: 0.2 }, { opacity: 1 }], 260); go.textContent = met ? 'Separate and start again' : 'Bring them together'; hours.input.disabled = !met;
    s.textContent = met ? `${c.b}: ${left(A)} of ${moved} ${c.ta} remain. ${c.a}: ${left(B)} of ${moved} ${c.tb} remain.` : 'No contact yet. Each surface carries only its own material.';
  };
  el.append(h('div', { class: 'two ex' }, d, h('div', { class: 'side' }, pick('Contact', [['car', 'Car and cyclist'], ['shoe', 'Shoe and soil'], ['glass', 'Window and cuff']], 'car', (v) => { kind = v; met = false; hours.v = 0; draw(); }).el, pick('Force', [['l', 'Light'], ['f', 'Firm']], 'f', (v) => { force = v; draw(); }).el, go, hours.el, s)), h('p', { class: 'note' }, 'An illustration. The rates of loss are not measured values.')); draw();
}
