import { btn, h, say } from '../lib/ui';
import { int, mix } from '../lib/bench';
/** Three machines of one make. Each has its own defects. */
type Flaw = { c: string; dx?: number; dy?: number; rot?: number; cut?: boolean; fill?: boolean };
const line = (t: string, m: Flaw[], y: number, id: string) => [...t].map((c, i) => { const f = m.find((x) => x.c === c), x = 24 + i * 25 + (f?.dx ?? 0), yy = y + (f?.dy ?? 0); return c === ' ' ? '' : `<text x="${x}" y="${yy}"${f?.rot ? ` transform="rotate(${f.rot} ${x + 9} ${yy - 9})"` : ''}>${c}</text>${f?.cut ? `<rect class="ct8 ${id}" x="${x - 2}" y="${yy - 6}" width="9" height="10"/>` : ''}${f?.fill ? `<ellipse class="fl8" cx="${x + 10.5}" cy="${yy - (c === 'e' ? 14 : 9.5)}" rx="5" ry="${c === 'e' ? 3.4 : 6}"/>` : ''}`; }).join('') + `<!--${id}-->`;
export default (el: HTMLElement) => {
  let ans = 0, ms: Flaw[][] = []; const pic = h('div', { class: 'draw type8' }), s = say(), row = h('div', { class: 'opts6 three8' }), next = btn('New document', () => start()); const TXT = ['rent is at stake', 'he wrote a test', 'the star rates'];
  const make = () => { const l = mix(['e', 't', 'r', 's', 'a']).slice(0, 2), k = mix([0, 1, 2, 3]), one = (c: string, n: number): Flaw => (n === 0 ? { c, dy: Math.random() < 0.5 ? -5 : 5 } : n === 1 ? { c, dx: Math.random() < 0.5 ? -5 : 5 } : n === 2 ? { c, rot: Math.random() < 0.5 ? -14 : 14 } : { c, cut: true }); return [one(l[0], k[0]), one(l[1], k[1])]; };
  const key = (m: Flaw[]) => JSON.stringify([...m].sort((a, b) => a.c.localeCompare(b.c)));
  const why = (f: Flaw) => `${f.c} ${f.dy ? (f.dy < 0 ? 'stands high' : 'stands low') : f.dx ? `lies to the ${f.dx < 0 ? 'left' : 'right'}` : f.rot ? 'leans' : 'has a broken foot'}`;
  const start = () => {
    do ms = [make(), make(), make()]; while (new Set(ms.map(key)).size < 3 || new Set(ms.map((m) => m.map((f) => f.c).sort().join())).size < 2); ans = int(0, 2); const t = TXT[int(0, 2)], t2 = 'the rates are set'; el.dataset.a = String(ans); next.hidden = true; s.textContent = 'All three machines have the same type. Which one has the defects of the questioned line?';
    pic.innerHTML = `<svg viewBox="0 0 470 330" role="img" aria-label="A questioned typed line above specimen lines from three machines"><rect class="sl8" width="470" height="92"/>${line(t, ms[ans], 64, 'q')}<text class="lb8" x="24" y="24">Questioned</text>${ms.map((m, i) => `<text class="lb8" x="24" y="${118 + i * 74}">Machine ${i + 1}</text>${line(t2, m, 152 + i * 74, String(i))}`).join('')}</svg>`;
    row.replaceChildren(...[0, 1, 2].map((i) => h('button', { type: 'button', onclick: (e: Event) => { const ok = i === ans; row.querySelectorAll('button').forEach((b, j) => { b.disabled = true; if (j === ans) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `Machine ${ans + 1}. `), `In both, the letter ${ms[ans].map(why).join(', and the letter ')}.`); next.hidden = false; next.focus({ preventScroll: true }); } }, `Machine ${i + 1}`)));
  };
  el.append(pic, s, row, next); start();
};
