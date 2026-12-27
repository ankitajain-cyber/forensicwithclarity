import { SPECTRA } from '../lib/spectra';
import { clamp, h, range, say, svg } from '../lib/ui';
const X = (m: number) => 40 + (m - 30) * 10.2;
// Energy at which each ion begins to appear in this sketch, and how quickly it grows.
const ON: Record<number, number> = { 92: 8.8, 91: 11.5, 65: 17, 39: 20, 51: 22, 63: 22 };
export default function (el: HTMLElement) {
  const S = SPECTRA.toluene, art = svg('0 0 760 340', 'Simplified spectrum of toluene at the chosen energy', `<g class="grid"><path d="M30 290H740"/>${[40, 50, 60, 70, 80, 90].map((m) => `<text x="${X(m)}" y="320" text-anchor="middle">${m}</text>`).join('')}<text x="740" y="320" text-anchor="end">m/z</text></g><g data-p></g>`, 'chart sticks'), out = h('p', { class: 'big', role: 'status' }), s = say();
  const draw = () => {
    const e = r.v, y = clamp((e - 8.8) / 45) ** 0.6; // total yield of ions
    const at = (m: number, v: number) => m === 92 ? clamp((e - ON[92]) / 6) * (100 - 28 * clamp((e - 14) / 30)) * (0.25 + 0.75 * y) : v * clamp((e - ON[m]) / 26) ** 0.7 * (0.25 + 0.75 * y);
    art.querySelector('[data-p]')!.innerHTML = S.peaks.map(([m, v]) => { const a = at(m, v); return a < 0.6 ? '' : `<path class="st${m === 92 ? ' mol' : ''}" d="M${X(m)} 290V${290 - a * 2.35}"/>${a > 4 ? `<text x="${X(m) + (m === 92 ? 9 : -9)}" y="${290 - a * 2.35 + 12}" text-anchor="${m === 92 ? 'start' : 'end'}">${m}</text>` : ''}`; }).join('');
    out.textContent = e < 9 ? 'No ions are formed' : e < 12 ? 'Only the molecular ion' : e < 24 ? 'Fragments begin to appear' : e < 60 ? 'More ions, more fragments' : 'The standard spectrum';
    s.textContent = e < 9 ? 'The electrons carry less energy than toluene needs to lose one of its own, about 8.8 eV.' : e < 12 ? 'There is just enough energy to remove an electron, and little is left to break a bond.' : e < 24 ? 'The excess energy breaks bonds. The ion at m/z 91 forms by the loss of a hydrogen atom.' : e < 60 ? 'The heights still change noticeably with the energy, so two laboratories would not agree.' : 'Near 70 eV the pattern hardly changes with small shifts in energy. This is why libraries use it.';
  };
  const r = range('Energy of the electrons', 5, 80, 1, 10, (v) => `${v} eV`, draw); el.append(out, art, h('div', { class: 'ctl wide' }, r.el), s, h('p', { class: 'note' }, 'Simplified. The heights show the trend and are not measured values.')); draw();
}
