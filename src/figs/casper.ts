import { h, range, say } from '../lib/ui';
const stage = (d: number) => (d < 0.5 ? ['No visible change', 0] : d < 0.75 ? ['Green patch over the right iliac fossa', 1] : d < 1 ? ['Abdomen distending with gas', 2] : d < 1.5 ? ['Swelling of the face and tissues', 3] : d < 2 ? ['Marbling of superficial veins', 4] : d < 3 ? ['Skin slippage, hair and nails loosening', 5] : d < 7 ? ['Tissues liquefying, abdomen may burst', 6] : ['Beyond the first week in air', 7]) as [string, number];
const TINT = ['#efd3bd', '#d9cda4', '#c3bd84', '#a8a565', '#8c8a52', '#74683f', '#5a4a30', '#40331f'];
const M: [string, number, string, string][] = [['Air', 1, '#bcdcea', '1'], ['Water', 2, '#4f86a8', '2'], ['Earth', 8, '#7a5236', '8']];
export default function (el: HTMLElement) {
  const cols = M.map(([n, k, bg]) => { const body = h('i'), eq = h('b'), st = h('span'); return { k, body, eq, st, el: h('div', { class: 'medium', style: `--m:${bg}` }, h('strong', {}, n), h('div', { class: 'tank' }, body), eq, st) }; }), s = say();
  const draw = () => { cols.forEach((c) => { const d = days.v / c.k, [t, i] = stage(d); c.body.style.background = TINT[i]; c.eq.textContent = `as ${d < 1 ? `${Math.round(d * 24)} hours` : `${d.toFixed(1)} days`} in air`; c.st.textContent = t; }); s.textContent = `After ${days.v} ${days.v === 1 ? 'day' : 'days'}, the body in water has progressed about half as far as the body in air, and the buried body about one eighth as far.`; };
  const days = range('Time since death', 1, 56, 1, 4, (v) => `${v} ${v === 1 ? 'day' : 'days'}`, () => draw()); el.append(days.el, h('div', { class: 'media' }, cols.map((c) => c.el)), s, h('p', { class: 'note' }, 'Stages are those of the summer table above. The dictum is a rough rule, so this comparison is one as well.')); draw();
}
