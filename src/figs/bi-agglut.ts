import { btn, h, say, svg } from '../lib/ui'; import { mix } from '../lib/bench'; import { seed } from '../lib/marks';
const G = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'];
const well = (x: number, on: boolean, n: number, t: string) => { const R = seed(n * 53 + 11); return `<circle class="wl" cx="${x}" cy="150" r="82"/>${on ? Array.from({ length: 15 }, () => { const a = R() * 6.28, q = Math.sqrt(R()) * 62, X = x + Math.cos(a) * q, Y = 150 + Math.sin(a) * q; return Array.from({ length: 9 }, () => `<circle class="rc" cx="${(X + (R() - 0.5) * 20).toFixed(1)}" cy="${(Y + (R() - 0.5) * 20).toFixed(1)}" r="${(3 + R() * 4).toFixed(1)}"/>`).join(''); }).join('') : `<circle class="rc sm" cx="${x}" cy="150" r="72"/>`}<text x="${x}" y="266" text-anchor="middle">${t}</text>`; };
export default (el: HTMLElement) => {
  let list = mix(G), i = 0, good = 0; const d = svg('0 0 600 290', 'Three wells, each with blood and one antiserum', '', 'wells10'), s = say(), n = h('span', { class: 'left' }), row = h('div', { class: 'opts10' }), next = btn('Next sample', () => { i++; if (i === list.length) { i = good = 0; list = mix(G); } ask(); });
  const ask = () => {
    const g = list[i], A = g.includes('A'), B = g.includes('B'), D = g.endsWith('+'); el.dataset.a = g; n.textContent = `Sample ${i + 1} of ${list.length}`; next.hidden = true; s.textContent = 'Clumps show that the antigen is present. Which group is it?';
    d.querySelector('svg')!.innerHTML = well(105, A, i + 1, 'Anti-A') + well(300, B, i + 21, 'Anti-B') + well(495, D, i + 41, 'Anti-D');
    row.replaceChildren(...G.map((o) => h('button', { type: 'button', onclick: (e: Event) => { const ok = o === g; if (ok) good++; row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === g) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); const end = i === list.length - 1; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `Group ${g}. `), `${A && B ? 'A and B are both present' : A ? 'Only A is present' : B ? 'Only B is present' : 'Neither A nor B is present'}, and D is ${D ? 'present' : 'absent'}.`, end ? ` ${good} of ${list.length} correct.` : ''); next.textContent = end ? 'Start again' : 'Next sample'; next.hidden = false; next.focus({ preventScroll: true }); } }, o)));
  };
  el.append(h('div', { class: 'stack10' }, d, n, s, row, next)); ask();
};
