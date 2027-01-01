import { btn, h, pick, say } from '../lib/ui';
type G = 'A' | 'B' | 'AB' | 'O'; const T: Record<G, string[]> = { A: ['AA', 'AO'], B: ['BB', 'BO'], AB: ['AB'], O: ['OO'] }, N = ['A', 'B', 'AB', 'O'] as G[];
const ph = (a: string, b: string): G => { const s = a + b; return s.includes('A') && s.includes('B') ? 'AB' : s.includes('A') ? 'A' : s.includes('B') ? 'B' : 'O'; };
const kids = (x: G, y: G) => { const s = new Set<G>(); for (const p of T[x]) for (const q of T[y]) for (const a of p) for (const b of q) s.add(ph(a, b)); return s; };
export default (el: HTMLElement) => {
  const o = N.map((g) => [g, g] as [G, string]), s = say(), go = () => { const ok = kids(mo.v, fa.v).has(ch.v), all = N.filter((g) => kids(mo.v, fa.v).has(g)), mum = N.some((g) => kids(mo.v, g).has(ch.v)); el.dataset.a = ok ? 'in' : 'out'; box.dataset.k = ok ? 'in' : 'out';
    s.replaceChildren(h('strong', {}, !mum ? 'Check the record. ' : ok ? 'Not excluded. ' : 'Excluded. '), !mum ? `A mother of group ${mo.v} cannot have a child of group ${ch.v}, whoever the father is.` : ok ? `He could be the father, and so could any other man of a suitable group. This is not proof.` : `He cannot be the father of this child.`, ` Children of ${mo.v} and ${fa.v} may be ${all.length > 1 ? `${all.slice(0, -1).join(', ')} or ${all.at(-1)}` : all[0]}.`); };
  const mo = pick<G>('Mother', o, 'O', () => go()), ch = pick<G>('Child', o, 'B', () => go()), fa = pick<G>('Man named as the father', o, 'A', () => go()), box = h('div', { class: 'cross10' }, s);
  el.append(h('div', { class: 'stack10' }, h('div', { class: 'picks10' }, mo.el, ch.el, fa.el), box)); go();
};
