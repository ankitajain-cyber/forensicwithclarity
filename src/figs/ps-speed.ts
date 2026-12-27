import { h, pick, say, svg } from '../lib/ui';
/** Loftus and Palmer, 1974: one film, five verbs, five average estimates of speed. */
const V: [string, number][] = [['smashed into', 40.8], ['collided with', 39.3], ['bumped', 38.1], ['hit', 34], ['contacted', 31.8]];
const pt = (v: number, r: number) => { const a = Math.PI * (1 - v / 60); return `${(200 + r * Math.cos(a)).toFixed(1)} ${(200 - r * Math.sin(a)).toFixed(1)}`; };
export default (el: HTMLElement) => {
  const ticks = Array.from({ length: 13 }, (_, i) => `<path class="tk" d="M${pt(i * 5, 170)}L${pt(i * 5, i % 2 ? 158 : 148)}"/>${i % 2 ? '' : `<text x="${pt(i * 5, 126).split(' ')[0]}" y="${+pt(i * 5, 126).split(' ')[1] + 6}" text-anchor="middle">${i * 5}</text>`}`).join('');
  const d = svg('0 0 400 225', 'A dial of estimated speed in miles per hour', `<path class="arc" d="M${pt(0, 178)}A178 178 0 0 1 ${pt(60, 178)}"/>${ticks}<path class="ndl" d="M200 200L${pt(0, 104)}"/><circle class="hub" cx="200" cy="200" r="11"/>`, 'dial4'), ndl = d.querySelector<SVGElement>('.ndl')!, q = h('p', { class: 'big' }), s = say();
  const draw = (k: string) => { const x = V.find((v) => v[0] === k)!; ndl.style.transform = `rotate(${x[1] * 3}deg)`; q.textContent = `About how fast were the cars going when they ${k} each other?`; s.replaceChildren(h('strong', {}, `${x[1]} miles per hour. `), k === 'smashed into' ? 'The strongest word gave the highest estimate.' : k === 'contacted' ? 'The mildest word gave the lowest estimate, 9 miles per hour below the highest.' : 'The films were the same. Only the word changed.'); };
  const p = pick('Word used in the question', V.map(([k]) => [k, k.split(' ')[0]] as [string, string]), 'hit', draw);
  el.append(h('div', { class: 'speeds' }, d, h('div', { class: 'side' }, q, p.el, s))); draw('hit');
};
