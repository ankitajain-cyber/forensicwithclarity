import { h, pick, range, say, svg } from '../lib/ui';
const Y = (e: number) => 300 - e * 20.5;
export default function (el: HTMLElement) {
  const art = svg('0 0 720 340', 'Energy of the light compared with the energy needed', `<g class="grid">${[0, 4, 8, 12].map((e) => `<path d="M60 ${Y(e)}H700"/><text x="50" y="${Y(e) + 6}" text-anchor="end">${e}</text>`).join('')}<text x="4" y="24">eV</text></g><g data-g></g>`, 'chart bars'), out = h('p', { class: 'big', role: 'status' }), s = say(); let dop = 'no';
  const bar = (x: number, e: number, t: string, c: string) => `<rect class="${c}" x="${x}" y="${Y(e)}" width="110" height="${300 - Y(e)}"/><text x="${x + 55}" y="330" text-anchor="middle">${t}</text>`;
  const draw = () => {
    const e = r.v, L = 10, yes = e < L; art.querySelector('[data-g]')!.innerHTML = bar(90, e, 'analyte', yes ? 'ok' : 'bad') + (dop === 'yes' ? bar(270, 8.8, 'toluene', 'ok') : '') + bar(450, 12.6, 'water', 'bad') + `<path class="ray" d="M60 ${Y(L)}H700"/><text x="700" y="${Y(L) - 10}" text-anchor="end">light</text>`;
    if (dop === 'yes') { const ct = e < 8.8; out.textContent = ct ? 'Ionised through the dopant' : yes ? 'Proton transfer or direct light' : 'Possible by proton transfer'; s.textContent = ct ? 'Toluene is present in excess and absorbs most of the light. Its ion then takes an electron from the analyte, which is charge transfer.' : 'The analyte holds its electron more firmly than toluene, so charge transfer is not favoured. It may still be ionised if it accepts a proton.' + (yes ? ' Direct ionisation by the light also remains possible.' : ''); }
    else { out.textContent = yes ? 'The analyte is ionised directly' : 'No direct ionisation'; s.textContent = yes ? 'The photon carries more energy than the analyte needs, so an electron is ejected and M⁺• is formed.' : 'The photon carries too little energy. The solvent is not ionised either, which keeps the background low.'; }
  };
  const r = range('Ionisation energy of the analyte', 7, 12, 0.1, 9.2, (v) => `${v.toFixed(1)} eV`, draw), p = pick('Dopant', [['no', 'None'], ['yes', 'Toluene']], 'no', (v) => { dop = v; draw(); });
  el.append(out, art, h('div', { class: 'ctl' }, r.el, p.el), s, h('p', { class: 'note' }, 'The light is the 10.0 eV line of a krypton lamp.')); draw();
}
