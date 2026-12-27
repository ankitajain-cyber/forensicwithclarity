import { h, pick, range, say, svg } from '../lib/ui';
const Y = (v: number) => 210 - v * 1.75;
export default function (el: HTMLElement) {
  let on = 'off'; const art = svg('0 0 720 260', 'Signal at the detector over time, for the blank and the sample', '<g data-g></g>', 'dark pulse'), g = art.querySelector('[data-g]')!, out = h('p', { class: 'big', role: 'status' }), s = say();
  const part = (x: number, lamp: number, em: number) => { let d = `M${x} ${Y(on === 'on' ? em : lamp + em)}`; if (on === 'on') for (let i = 0; i < 5; i++) { const a = x + i * 60; d += `H${a}V${Y(lamp + em)}H${a + 30}V${Y(em)}H${a + 60}`; } else d += `H${x + 300}`; return `<rect class="em" x="${x}" y="${Y(em)}" width="300" height="${210 - Y(em)}"/><path class="sg" d="${d}"/>`; };
  const draw = () => {
    const e = r.v, A = on === 'on' ? Math.log10(80 / 40) : Math.log10(80 / (40 + e)); g.innerHTML = `<path class="ax" d="M30 210H690"/>${part(40, 80, 0)}${part(380, 40, e)}<text x="40" y="244">blank</text><text x="380" y="244">sample</text>`;
    out.textContent = `Absorbance read: ${A.toFixed(2)}. True value: 0.30`; s.textContent = on === 'on' ? 'Only the height of the pulses is measured. The steady light of the flame below them is ignored, whatever its strength.' : e ? 'Light emitted by the hot sample reaches the detector as well and hides part of the absorption. The metal is underestimated.' : 'With no emission from the flame the reading would be correct, but a real flame always emits some light.';
  };
  const p = pick('Chopper', [['off', 'Off'], ['on', 'On']], 'off', (v) => { on = v; draw(); }), r = range('Light emitted by the flame', 0, 30, 1, 18, (v) => String(v), draw); el.append(out, art, h('div', { class: 'ctl' }, p.el, r.el), s); draw();
}
