import { btn, h, pick, say, svg } from './ui';
import { fit, strokes, write } from './pen';
import { rosette, waves } from './rosette';
/** One receipt with five changes. Each change shows only under the lamp that reveals it. */
type Lamp = 'day' | 'side' | 'below' | 'uv' | 'ir';
const LAMPS: [Lamp, string][] = [['day', 'Daylight'], ['side', 'Oblique light'], ['below', 'Light from below'], ['uv', 'Ultraviolet'], ['ir', 'Infrared']];
const w = (t: string, x: number, y: number, o = {}) => write(t, x, y, { size: 2.3, vary: 0.35, seed: 5, ...o });
const DAY = fit('14 March 2019', 222, { size: 1.75, vary: 0.35 }), SUM = { size: 1.95, vary: 0.35, seed: 9 }, wide = (t: string, o = {}) => strokes(t, 0, 0, { ...SUM, ...o, vary: 0 }).width, X1 = 262 + wide('Six') - 2, X2 = X1 + wide('ty') + 16, F1 = 664, F2 = F1 + wide('6000', { seed: 4 }) - 2;
const AREAS: { id: string; name: string; box: [number, number, number, number]; lamp?: Lamp; found: string }[] = [
  { id: 'date', name: 'The date', box: [560, 84, 300, 66], lamp: 'below', found: 'The paper is thin here. The year was rubbed out and written again.' },
  { id: 'name', name: 'The name', box: [250, 168, 420, 72], lamp: 'uv', found: 'A stain surrounds the name, and another name glows faintly beneath it. The first entry was bleached.' },
  { id: 'sum', name: 'The amount', box: [250, 250, 610, 72], lamp: 'ir', found: '"ty" and the last zero disappear. They were added in a different ink. The sum was six thousand.' },
  { id: 'line', name: 'The blackened line', box: [250, 334, 420, 66], lamp: 'ir', found: 'The covering ink becomes transparent. The line reads "part payment".' },
  { id: 'gap', name: 'The empty space', box: [40, 416, 430, 84], lamp: 'side', found: 'Grooves without ink: "balance due in May". It was written on a sheet above this one.' },
  { id: 'sign', name: 'The signature', box: [540, 416, 320, 90], found: 'A free line with natural pressure under every lamp. Nothing has been changed here.' },
];
const L = (t: string, x: number, y: number) => `<text x="${x}" y="${y}">${t}</text>`;
const PAPER = `<defs><radialGradient id="thin8"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></radialGradient><radialGradient id="stain8"><stop offset="0" stop-color="#b8a4ff" stop-opacity=".75"/><stop offset=".7" stop-color="#8f78e6" stop-opacity=".45"/><stop offset="1" stop-color="#8f78e6" stop-opacity="0"/></radialGradient><linearGradient id="sheet8"><stop offset="0" stop-color="#d9f2e4"/><stop offset=".5" stop-color="#fff3df"/><stop offset="1" stop-color="#ffd9c7"/></linearGradient></defs>
<rect class="pa8" width="900" height="520"/><path class="wv8" d="${waves(900, 520, 10)}"/><g class="ro8" transform="translate(450 262) scale(1.7)">${rosette(4, 'rc')}</g><g class="wm8" transform="translate(150 250) scale(.9)"><circle r="78"/><path d="M-40 40V-20L0-56L40-20V40Z"/></g>
<ellipse class="thin8" cx="808" cy="116" rx="70" ry="32"/><ellipse class="stain8" cx="430" cy="204" rx="200" ry="44"/>
<g class="pr8">${L('RECEIPT', 40, 70)}<g class="sm8">${L('No. 214', 40, 104)}${L('Date', 560, 128)}${L('Received from', 40, 216)}${L('Rupees', 40, 298)}${L('For', 40, 376)}${L('Signature', 540, 496)}${L('SPECIMEN', 770, 50)}</g><path d="M625 136H860M250 224H860M250 306H860M250 384H860M540 470H860"/></g>
<path class="bl8" d="${w('Meera Das', 268, 216, { size: 2, seed: 3 })}"/><path class="in8" d="${w('part payment', 270, 376, { size: 2, seed: 8 })}"/><path class="cv8" d="M256 340h380v46h-380z"/>
<g class="in8"><path d="${w('14 March 2019', 630, 128, DAY)}"/><path d="${w('Asha Rao', 280, 216, { size: 2.1 })}"/><path d="${w('Six', 262, 298, SUM)}"/><path d="${w('thousand', X2, 298, SUM)}"/><path d="${w('6000', F1, 298, { ...SUM, seed: 4 })}"/><path d="${w('R Verma', 575, 462, fit('R Verma', 270, { size: 2.9, seed: 12, slant: 26 }))}"/></g><path class="ad8" d="${w('ty', X1, 298, { ...SUM, seed: 2 })}${w('0', F2, 298, { ...SUM, seed: 6 })}"/>
<g class="gr8"><path d="${w('balance due in May', 60, 470, { size: 1.9 })}" transform="translate(-1.2 -1.2)"/><path d="${w('balance due in May', 60, 470, { size: 1.9 })}" transform="translate(1.2 1.2)"/></g>`;
export function mountCounter(root: HTMLElement) {
  const found = new Set<string>(); let lamp: Lamp = 'day';
  const d = svg('0 0 900 520', 'A handwritten receipt. Choose a lamp, then select a part of the receipt.', PAPER, 'desk8'), g = d.querySelector('svg')!; g.setAttribute('role', 'group');
  const s = say(), count = h('p', { class: 'left' }), list = h('ul', {});
  const lamps = pick<Lamp>('Lamp', LAMPS, 'day', (v) => { lamp = v; paint(); s.textContent = 'Now select a part of the receipt.'; });
  const look = (id: string) => { const a = AREAS.find((x) => x.id === id)!, hit = a.lamp ? a.lamp === lamp : lamp !== 'day'; if (hit && a.lamp) found.add(id); const name = LAMPS.find((x) => x[0] === lamp)![1]; s.replaceChildren(h('strong', {}, `${a.name}. `), hit ? a.found : found.has(id) ? a.found : `Nothing unusual in ${name === 'Light from below' ? 'light from below' : name.toLowerCase()}.`); paint(); };
  const NS = 'http://www.w3.org/2000/svg'; AREAS.forEach((a) => { const r = document.createElementNS(NS, 'rect'), [x, y, ww, hh] = a.box; for (const [k, v] of Object.entries({ x, y, width: ww, height: hh, class: 'hot8', tabindex: 0, role: 'button', 'aria-label': a.name, 'data-id': a.id })) r.setAttribute(k, String(v)); r.addEventListener('click', () => look(a.id)); r.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); look(a.id); } }); g.append(r); });
  const again = btn('Start again', () => { found.clear(); lamp = lamps.v = 'day'; start(); });
  const paint = () => { d.dataset.lamp = lamp; g.querySelectorAll<SVGElement>('.hot8').forEach((r) => r.classList.toggle('ok', found.has(r.dataset.id!))); const n = found.size; root.dataset.n = String(n); count.textContent = n === 5 ? 'All five changes found.' : `${n} of 5 changes found`; list.replaceChildren(...AREAS.filter((a) => found.has(a.id)).map((a) => h('li', {}, a.name))); again.hidden = n < 5; };
  const start = () => { s.replaceChildren(h('strong', {}, 'This receipt was changed five times. '), 'Choose a lamp, then select a part of the page.'); paint(); };
  root.append(d, h('div', { class: 'side' }, lamps.el, s, h('div', { class: 'tally8' }, count, list), again)); start();
}
