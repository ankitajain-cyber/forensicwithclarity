import { btn, h, say } from '../lib/ui';
import { mix } from '../lib/bench';
const C: [string, string[], string][] = [
  ['A dry letter', ['Light source', 'DFO', 'Ninhydrin', 'Physical developer'], 'Physical developer is last, because it washes the amino acids away.'],
  ['A plastic bag', ['Light source', 'Superglue', 'Fluorescent dye'], 'The dye needs the polymer. It would wash away a print that had not been fixed by superglue.'],
  ['A stained floor tile with a print in blood', ['Photograph', 'Sample for DNA', 'Fix the blood', 'Amido black'], 'The stain comes after fixing. Without it the ridges would run.'],
  ['A threatening letter with indented writing', ['Photograph', 'ESDA', 'DFO', 'Ninhydrin'], 'Liquids remove the indentations, so the document examiner works first.'],
];
export default (el: HTMLElement) => {
  let n = 0, got = 0, miss = 0; const head = h('p', { class: 'big' }), s = say(), row = h('div', { class: 'bins' }), path = h('ol', { class: 'path9' }), next = btn('Next exhibit', () => { n = (n + 1) % C.length; ask(); });
  const ask = () => { got = miss = 0; const [t, steps, why] = C[n]; el.dataset.a = steps.join('|'); head.textContent = `${t}.`; s.textContent = 'Select the steps in the order that you would use them.'; path.replaceChildren(...steps.map(() => h('li'))); next.hidden = true;
    row.replaceChildren(...mix(steps).map((x) => h('button', { type: 'button', onclick: (e: Event) => { if (x !== steps[got]) { miss++; s.replaceChildren(h('strong', {}, 'Not yet. '), `Something else comes before ${x === 'DFO' || x === 'ESDA' ? x : x.toLowerCase()}.`); return; } (e.currentTarget as HTMLButtonElement).disabled = true; path.children[got].textContent = x; got++; s.textContent = 'Correct. What comes next?'; if (got === steps.length) { s.replaceChildren(h('strong', {}, miss ? `Complete, with ${miss} ${miss === 1 ? 'error' : 'errors'}. ` : 'Complete, without error. '), why); next.hidden = false; next.focus({ preventScroll: true }); } } }, x))); };
  el.append(h('div', { class: 'sorter' }, head, path, row, s, next)); ask();
};
