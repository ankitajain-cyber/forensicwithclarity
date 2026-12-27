import { h, range, say, svg } from '../lib/ui';
export default function (el: HTMLElement) {
  const art = svg('0 0 760 330', 'Electrons multiplying from dynode to dynode', '<g data-g></g>', 'dyn'), out = h('p', { class: 'big', role: 'status' }), s = say();
  const draw = () => {
    const k = n.v, g = gain.v, W = 680 / 16, p = (i: number): [number, number] => [40 + (i + 0.5) * W, i % 2 ? 60 : 262]; let o = `<path class="ionp" d="M8 ${120}L${p(0)[0]} ${p(0)[1] - 8}"/><circle class="ionp" cx="12" cy="118" r="11"/>`;
    for (let i = 0; i < k; i++) { const [x, y] = p(i); o += `<path class="dy" d="M${x - 19} ${y + (i % 2 ? -7 : 7)}h38"/>`; const c = Math.min(26, g ** (i + 1)), [x2, y2] = i < k - 1 ? p(i + 1) : [Math.min(735, x + W), i % 2 ? 262 : 60]; for (let j = 0; j < c; j++) { const f = c === 1 ? 0 : j / (c - 1) - 0.5; o += `<path class="e" d="M${x + f * 20} ${y}L${(x2 + f * 34).toFixed(1)} ${y2}"/>`; } }
    art.querySelector('[data-g]')!.innerHTML = o; const N = g ** k; out.textContent = `1 ion gives ${N.toLocaleString('en-IN')} electrons`; s.textContent = `${g} multiplied by itself ${k} times. ${N < 1e4 ? 'The pulse is still small.' : N < 1e6 ? 'The pulse is large enough to be measured with care.' : 'A single ion now gives a clear pulse. A Faraday cup, with no gain, would register one charge.'}`;
  };
  const n = range('Dynodes', 1, 16, 1, 4, (v) => String(v), () => draw()), gain = range('Electrons released for each one received', 2, 5, 1, 3, (v) => String(v), () => draw()); el.append(out, art, h('div', { class: 'ctl' }, n.el, gain.el), s); draw();
}
