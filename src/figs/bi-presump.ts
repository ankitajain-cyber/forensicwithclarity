import { btn, h, say, svg } from '../lib/ui'; import { mix } from '../lib/bench';
type K = 'Blood' | 'Horseradish' | 'Bleach' | 'Tomato sauce'; const ALL: K[] = ['Blood', 'Horseradish', 'Bleach', 'Tomato sauce'];
const WHY: Record<K, string> = { Blood: 'Pink only after peroxide, and also after boiling. Haem survives the heat.', Horseradish: 'Pink after peroxide, but not once it has been boiled. The plant enzyme is destroyed at 100 °C.', Bleach: 'Pink before any peroxide was added. An oxidising substance is present.', 'Tomato sauce': 'No colour at any stage. It contains nothing that acts like peroxidase.' };
export default (el: HTMLElement) => {
  let list = mix(ALL), i = 0, good = 0, boiled = false, step = 0, pink = false;
  const d = svg('0 0 600 300', 'A swab with the sample', '<path class="st" d="M330 138H600V158H330Z"/><path class="sw" d="M90 148Q90 96 160 92T330 128V168Q230 208 160 204T90 148Z"/><path class="sn" d="M104 146Q108 108 168 108T270 138Q250 186 168 188T104 146Z"/><path class="pk" d="M92 148Q92 98 160 94T328 130V166Q230 206 160 202T92 148Z"/><path class="ab" d="M132 62q10-18 0-34M172 58q10-18 0-34M212 64q10-18 0-34"/>', 'swab10');
  const s = say(), n = h('span', { class: 'left' }), seen = h('ul', { class: 'log10' }), act = h('div', { class: 'opts10' }), ans = h('div', { class: 'opts10 four' }), next = btn('Next stain', () => { i++; if (i === ALL.length) { i = good = 0; list = mix(ALL); } open(); });
  const note = (t: string) => { s.textContent = t; seen.prepend(h('li', {}, `${boiled ? 'Boiled' : 'Fresh'} sample: ${t}`)); while (seen.children.length > 4) seen.lastChild!.remove(); };
  const show = () => { d.classList.toggle('pink', pink); d.classList.toggle('hot', boiled); };
  const fresh = (b: boolean) => { boiled = b; step = 0; pink = false; show(); s.textContent = b ? 'A new swab is taken, and the sample is boiled for a few minutes.' : 'A new swab is taken.'; };
  const open = () => { el.dataset.a = list[i]; n.textContent = `Stain ${i + 1} of ${ALL.length}`; fresh(false); s.textContent = 'Test the stain. Use as many swabs as you need, then name it.'; seen.replaceChildren(); next.hidden = true; ans.querySelectorAll('button').forEach((b) => { b.disabled = false; b.className = ''; }); };
  const add = (k: number) => () => { const x = list[i];
    if (pink) { s.textContent = 'This swab has already changed colour. Take a new one.'; return; }
    if (k === 0) { step = Math.max(step, 1); s.textContent = 'Ethanol added. The sample is cleaned, and the haem is exposed.'; return; }
    if (k === 1) { step = 2; if (x === 'Bleach') { pink = true; show(); note('pink with the reagent alone.'); } else note('no colour with the reagent alone.'); return; }
    if (step < 2) { s.textContent = 'Add the reagent before the peroxide. Otherwise an oxidant cannot be recognised.'; return; }
    pink = x === 'Blood' || (x === 'Horseradish' && !boiled); show(); note(pink ? 'pink within seconds of adding peroxide.' : 'no colour after peroxide.'); step = 3; };
  act.append(...[['Ethanol', add(0)], ['Reagent', add(1)], ['Peroxide', add(2)], ['New swab', () => fresh(false)], ['New swab, boiled', () => fresh(true)]].map(([t, f]) => h('button', { type: 'button', onclick: f as () => void }, t as string)));
  ans.append(...ALL.map((o) => h('button', { type: 'button', onclick: (e: Event) => { const a = list[i], ok = o === a; if (ok) good++; ans.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === a) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); const end = i === ALL.length - 1; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${a}. `), WHY[a], end ? ` ${good} of ${ALL.length} correct.` : ''); next.textContent = end ? 'Start again' : 'Next stain'; next.hidden = false; } }, o)));
  el.append(h('div', { class: 'two fig-body' }, h('div', { class: 'side' }, d, seen), h('div', { class: 'side' }, n, s, h('p', { class: 'cap10' }, 'Bench'), act, h('p', { class: 'cap10' }, 'The stain is'), ans, next))); open();
};
