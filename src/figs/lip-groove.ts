import { btn, h, onTheme, say } from '../lib/ui';
import { TYPES, at, groove, region, rng, type Lip, type Type } from '../lib/lips';
export const WHY: Record<Type, string> = { I: 'A single clear-cut groove runs the full width of the lip.', "I'": 'It is a single vertical groove, but it stops short of the full width.', II: 'One groove divides into branches.', III: 'Two grooves cross one another.', IV: 'Many grooves cross to form a network.', V: 'The marks are irregular and fit none of Types I to IV.' };
export default function (el: HTMLElement) {
  const cv = h('canvas', { width: 1000, height: 560, role: 'img', 'aria-label': 'A lip print with one groove marked', class: 'lipcv' }), c = cv.getContext('2d')!, s = say(), left = h('span', { class: 'left' }), row = h('div', { class: 'bins types' }), next = btn('Next groove', () => ask()); let n = 0, right = 0, bag: Type[] = [], cur: { type: Type; lip: Lip; t: number; seed: number };
  const paint = () => {
    const r = rng(cur.seed), [x, y] = at(cur.lip, cur.t, 0.5), z = 2.3; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1000, 560); c.setTransform(z, 0, 0, z, 500 - x * z, 280 - y * z); c.fillStyle = document.documentElement.dataset.theme === 'dark' ? '#c22a62' : '#d93a70'; for (const l of ['u', 'l'] as Lip[]) c.fill(new Path2D(region(l)));
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#ffffff70'; for (let t = -0.9; t < 0.9; t += 0.055) if (Math.abs(t - cur.t) > 0.09) { c.lineWidth = 1.5 + r(); c.stroke(new Path2D(groove(r() > 0.5 ? 'I' : "I'", cur.lip, t, r))); }
    const d = new Path2D(groove(cur.type, cur.lip, cur.t, rng(cur.seed + 1), 1.15)); c.strokeStyle = '#fff'; c.lineWidth = 8.5; c.stroke(d); c.strokeStyle = '#1c0410'; c.lineWidth = 4.2; c.stroke(d);
  };
  const ask = () => { if (!bag.length) bag = [...TYPES].sort(() => Math.random() - 0.5); cur = { type: bag.pop()!, lip: Math.random() > 0.45 ? 'l' : 'u', t: (Math.random() - 0.5) * 0.9, seed: Math.floor(Math.random() * 1e6) }; paint(); s.textContent = ''; left.textContent = n ? `${right} of ${n} correct` : 'Six types, in random order'; next.hidden = true;
    row.replaceChildren(...TYPES.map((k) => h('button', { type: 'button', 'data-k': k, onclick: (e: Event) => { const ok = k === cur.type; n++; if (ok) right++; row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.k === cur.type) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `Type ${cur.type.replace("'", '′')}. `), WHY[cur.type]); left.textContent = `${right} of ${n} correct`; next.hidden = false; next.focus({ preventScroll: true }); } }, k.replace("'", '′')))); };
  el.append(cv, left, row, s, next); ask(); onTheme(paint);
}
