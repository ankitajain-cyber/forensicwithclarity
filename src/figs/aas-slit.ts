import { h, range, say, svg } from '../lib/ui';
const L: [number, number][] = [[231.6, 62], [232, 100], [232.14, 46]], X = (n: number) => 360 + (n - 232) * 520;
export default function (el: HTMLElement) {
  const art = svg('0 0 720 270', 'Lines of a nickel lamp near 232 nm, with the slit laid over them', '<g data-g></g>', 'dark slit'), g = art.querySelector('[data-g]')!, tb = h('div', { class: 'tbl3' }), s = say();
  const draw = () => {
    const w = r.v, a = X(232 - w / 2), b = X(232 + w / 2), inn = L.filter(([n]) => Math.abs(n - 232) <= w / 2 + 0.001), Itot = inn.reduce((q, l) => q + l[1], 0), A = Math.log10(Itot / (Itot - 100 + 40)), light = Math.min(100, Math.round((w / 0.2) * 40)); // 60% of the 232.0 line is absorbed
    g.innerHTML = `<rect class="open" x="${a}" y="16" width="${b - a}" height="204"/>${L.map(([n, v]) => `<path class="${inn.some((i) => i[0] === n) ? (n === 232 ? 'own' : 'bad') : ''}" d="M${X(n)} 220V${220 - v * 1.9}"/>`).join('')}<path class="ax" d="M20 220H700"/><text x="${X(231.6)}" y="250" text-anchor="middle">231.6</text><text x="${X(232)}" y="250" text-anchor="middle">232.0</text><text x="${X(232.14) + 30}" y="250" text-anchor="middle">232.1</text>`;
    tb.replaceChildren(...[['Lines admitted', String(inn.length)], ['Absorbance', A.toFixed(2)], ['Light', light < 25 ? 'too little' : light < 70 ? 'enough' : 'plenty']].map(([x, y]) => h('div', {}, h('span', {}, x), h('strong', {}, y))));
    s.textContent = inn.length === 1 ? (light < 25 ? 'Only the right line enters, but the slit is so narrow that the reading would be noisy.' : 'Only the right line enters, and there is enough light. This is the setting to use.') : `${inn.length === 2 ? 'One neighbour is' : 'Both neighbours are'} admitted. Nickel in the flame hardly absorbs ${inn.length === 2 ? 'it' : 'them'}, so the absorbance falls below its true value of 0.40.`;
  };
  const r = range('Band width of the slit', 0.05, 1, 0.05, 0.9, (v) => `${v.toFixed(2)} nm`, draw); el.append(art, tb, h('div', { class: 'ctl wide' }, r.el), s, h('p', { class: 'note' }, 'Simplified. Line heights are approximate.')); draw();
}
