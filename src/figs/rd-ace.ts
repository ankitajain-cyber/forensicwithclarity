import { btn, h, say, svg } from '../lib/ui';
import { int, mix } from '../lib/bench';
import { ridges, type Kind, type Min } from '../lib/ridge';
/** A partial latent print and a clear known print. Same source, a different source, or too little to say. */
const W = 420, H = 330;
const make = (): Min[] => { const rows = mix([5, 7, 9, 11, 13, 15, 17, 19]).slice(0, 7); return rows.map((r, i) => ({ r, x: 70 + ((i * 53 + int(0, 30)) % 290), k: (['end', 'fork', 'end', 'fork', 'lake', 'dot', 'short'] as Kind[])[i] })); };
export default (el: HTMLElement) => {
  let q: string[] = [], a = ''; const L = svg(`0 0 ${W} ${H}`, 'Latent print from the scene, partly visible', '', 'skin9'), K = svg(`0 0 ${W} ${H}`, 'Known print', '', 'skin9'), s = say(), row = h('div', { class: 'bins' }), next = btn('Next pair', () => ask()); let show = () => {};
  const ask = () => {
    if (!q.length) q = mix(['same', 'other', 'same', 'other', 'poor']); a = q.shift()!; const m = make(), sd = int(1, 900), kn = a === 'other' ? make().map((x, i) => (i < 2 ? m[i] : x)) : m;
    const inX = (x: Min) => x.x > 100 && x.x < 330, fL = ridges(m, W, H, { seed: sd, bend: 58 }), fK = ridges(kn, W, H, { seed: a === 'other' ? sd + 1 : sd, bend: 50 }), rx = a === 'poor' ? 66 : 150, ry = a === 'poor' ? 50 : 122, cx = a === 'poor' ? 300 : 214, cy = a === 'poor' ? 96 : 166;
    const specks = Array.from({ length: a === 'poor' ? 150 : 46 }, () => `M${int(cx - rx, cx + rx)} ${int(cy - ry, cy + ry)}h.1`).join('');
    const put = (mark: boolean) => { const pts = m.filter((x) => { const [X, Y] = fL.at(x); return inX(x) && ((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2 < 0.86; }), ring = (f: typeof fL, l: Min[]) => (mark && a !== 'poor' ? l.map((x, i) => { const [X, Y] = f.at(x); return `<circle class="ri9o ${a === 'other' && !kn.includes(x) ? 'x' : ''}" cx="${X}" cy="${Y}" r="19"/><text x="${X + 23}" y="${Y - 12}">${i + 1}</text>`; }).join('') : '');
      L.querySelector('svg')!.innerHTML = `<defs><clipPath id="ac9"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(-12 ${cx} ${cy})"/></clipPath></defs><g clip-path="url(#ac9)"><path class="ri9 ${a === 'poor' ? 'faint' : 'lat'}" d="${fL.d}"/><path class="sp9" d="${specks}"/></g>${ring(fL, pts)}`; K.querySelector('svg')!.innerHTML = `<path class="ri9" d="${fK.d}"/>${ring(fK, a === 'other' ? pts : pts)}`; };
    show = () => put(true); put(false); el.dataset.a = a; s.textContent = 'Study the latent print first. Choose a clear group of details, then look for it in the known print.'; next.hidden = true;
    row.replaceChildren(...([['same', 'Identification'], ['other', 'Exclusion'], ['poor', 'Inconclusive']] as const).map(([k, t]) => h('button', { type: 'button', 'data-k': k, onclick: (e: Event) => { const ok = k === a; row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.k === a) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); show(); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'Incorrect. '), a === 'same' ? 'The numbered details agree in type, position and relation.' : a === 'other' ? 'The marked places in the known print do not hold the same details. The finger is excluded.' : 'The latent print is too small and faint to support either conclusion.'); next.hidden = false; next.focus({ preventScroll: true }); } }, t)));
  };
  el.append(h('div', { class: 'pair ace9' }, h('div', {}, L, h('p', { class: 'cap' }, 'Latent print')), h('div', {}, K, h('p', { class: 'cap' }, 'Known print'))), h('div', { class: 'sorter' }, row, s, next)); ask();
};
