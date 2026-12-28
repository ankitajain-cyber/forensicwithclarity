import { btn, h, say, svg } from './ui';
/** Ten fingers and the Henry primary. Fingers are numbered from the right thumb to the left little finger. */
export const NAMES = ['Thumb', 'Index', 'Middle', 'Ring', 'Little'];
export const finger = (i: number) => `${i < 5 ? 'Right' : 'Left'} ${NAMES[i % 5].toLowerCase()}`;
export const VALUE = (i: number) => 16 >> Math.floor(i / 2);
export const src = (id: string) => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}prints/${id}.webp`;
export type Pat = 'arch' | 'loop' | 'whorl';
/** Even fingers (index 1, 3, 5 …) make the numerator. */
export const primary = (p: Pat[]) => p.reduce(([a, b], x, i) => (x !== 'whorl' ? [a, b] : i % 2 ? [a + VALUE(i), b] : [a, b + VALUE(i)]), [1, 1]);
export const print = (p: Pat, i: number) => h('i', { class: `pr7${p === 'loop' && i > 4 ? ' flip' : ''}`, style: `--p:url(${src(`s-${p}`)})`, 'aria-hidden': 'true' });
/** The ten-print slip: one box for each finger. */
export function slip(pats: Pat[], tap?: (i: number) => void) {
  const box = (i: number) => { const kids = [h('b', {}, String(i + 1)), print(pats[i], i), h('span', {}, NAMES[i % 5])]; return tap ? h('button', { type: 'button', 'data-f': i, 'aria-label': `${finger(i)}: ${pats[i]}. Change the pattern`, onclick: () => tap(i) }, ...kids) : h('div', { 'data-f': i }, ...kids); };
  return h('div', { class: 'slip7' }, h('p', {}, 'Right hand'), h('div', {}, [0, 1, 2, 3, 4].map(box)), h('p', {}, 'Left hand'), h('div', {}, [5, 6, 7, 8, 9].map(box)));
}
const C = 20, X0 = 44, Y0 = 44, NEXT: Record<Pat, Pat> = { loop: 'whorl', whorl: 'arch', arch: 'loop' };
const bits = (n: number) => n.toString(2).split('1').length - 1;
/** The cabinet. Fewer whorls are more common, so those compartments hold more cards. */
const cards = () => { let d = ''; for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const k = bits(x) + bits(y), t = Math.max(1.4, 14 - k * 2.1); d += `M${X0 + x * C + 3} ${Y0 + y * C + C - 2.5}v${-t.toFixed(1)}h14v${t.toFixed(1)}z`; } return d; };
export function mountCabinet(el: HTMLElement) {
  let p: Pat[] = ['loop', 'loop', 'whorl', 'whorl', 'loop', 'loop', 'whorl', 'loop', 'loop', 'loop'];
  const nums = [1, 8, 16, 24, 32].map((n) => `<text x="${X0 + (n - 0.5) * C}" y="34" text-anchor="middle">${n}</text><text x="37" y="${Y0 + (n - 0.5) * C + 7}" text-anchor="end">${n}</text>`).join('');
  const d = svg('0 0 690 690', 'A cabinet with 32 columns and 32 rows of pigeonholes', `<rect class="bd7" x="${X0}" y="${Y0}" width="640" height="640"/><path class="cd7" d="${cards()}"/><path class="sh7" d="${Array.from({ length: 33 }, (_, i) => `M${X0 + i * C} ${Y0}v640M${X0} ${Y0 + i * C}h640`).join('')}"/>${nums}<g class="me7"><path/><rect width="${C + 10}" height="${C + 10}"/></g>`, 'cab7');
  const top = h('b'), low = h('b'), s = say(), side = h('div', { class: 'side' }), root = d.querySelector('svg')!;
  const draw = (at?: number) => {
    const [n, m] = primary(p), w = p.filter((x) => x === 'whorl').length; top.textContent = String(n); low.textContent = String(m); el.dataset.p = `${n}/${m}`;
    const x = X0 + (n - 1) * C, y = Y0 + (m - 1) * C; d.querySelector('.me7 rect')!.setAttribute('transform', `translate(${x - 5} ${y - 5})`); d.querySelector('.me7 path')!.setAttribute('d', `M${x + C / 2} ${Y0}V${y - 5}M${X0} ${y + C / 2}H${x - 5}`);
    s.textContent = w === 0 ? 'No whorls. Most cards crowd into this one pigeonhole.' : w === 10 ? 'Ten whorls. This is the last pigeonhole of the 1,024.' : at !== undefined && at >= 0 && p[at] === 'whorl' ? `${finger(at)}, a whorl: add ${VALUE(at)} to the ${at % 2 ? 'numerator' : 'denominator'}.` : at !== undefined && at >= 0 ? `${finger(at)}, ${p[at] === 'arch' ? 'an arch' : 'a loop'}: no value.` : at === -1 ? `Only this arrangement of ${w === 1 ? 'one whorl' : `${w} whorls`} leads here.` : 'Tap a finger to change its pattern, or tap a pigeonhole.';
    side.replaceChildren(slip(p, (i) => { p = p.map((v, k) => (k === i ? NEXT[v] : v)); draw(i); side.querySelector<HTMLElement>(`[data-f="${i}"]`)!.focus({ preventScroll: true }); }), h('div', { class: 'ans7' }, h('p', { class: 'frac7', 'aria-label': `Primary ${n} over ${m}` }, top, low), s), btn('All loops', () => { p = p.map(() => 'loop' as Pat); draw(); }));
  };
  root.addEventListener('click', (e) => { const r = root.getBoundingClientRect(), k = 690 / r.width, n = Math.floor(((e.clientX - r.left) * k - X0) / C), m = Math.floor(((e.clientY - r.top) * k - Y0) / C); if (n < 0 || m < 0 || n > 31 || m > 31) return; p = p.map((v, i) => ((i % 2 ? n : m) & VALUE(i) ? 'whorl' : v === 'whorl' ? 'loop' : v)); draw(-1); });
  el.append(d, side); draw();
}
