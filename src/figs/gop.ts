import { btn, h, pick, range, say } from '../lib/ui';
const NAME = { I: 'complete picture', P: 'predicted from earlier frames', B: 'predicted from both sides' }, COST = { I: 100, P: 34, B: 14 };
export default function (el: HTMLElement) {
  const out = h('p', { class: 'big', role: 'status' }), s = say(), strip = h('div', { class: 'gop', role: 'group', 'aria-label': 'Twenty-four frames in order' }), N = 24; let bad = -1;
  const draw = () => {
    const n = len.v, type = Array.from({ length: N }, (_, i) => (i % n === 0 ? 'I' : both.v === 'yes' && (i % n) % 3 !== 0 && i % n < n - 1 && i < N - 1 ? 'B' : 'P') as 'I' | 'P' | 'B'), hit = new Set<number>(bad < 0 ? [] : [bad]);
    const prev = (i: number) => { let k = i - 1; while (k >= 0 && type[k] === 'B') k--; return k; }, next = (i: number) => { let k = i + 1; while (k < N && type[k] === 'B') k++; return k; };
    if (bad >= 0) { for (let i = bad + 1; i < N; i++) if (type[i] === 'P' && hit.has(prev(i))) hit.add(i); type.forEach((t, i) => { if (t === 'B' && (hit.has(prev(i)) || hit.has(next(i)))) hit.add(i); }); }
    strip.replaceChildren(...type.map((t, i) => h('button', { type: 'button', class: `${t} ${hit.has(i) ? 'hit' : ''} ${i === bad ? 'src' : ''}`, style: `--c:${COST[t]}`, 'aria-label': `Frame ${i + 1}, ${t}-frame, ${NAME[t]}${hit.has(i) ? ', damaged' : ''}`, onclick: () => { bad = i; draw(); strip.querySelectorAll('button')[i].focus({ preventScroll: true }); } }, h('i'), h('b', {}, t))));
    const size = type.reduce((a, t) => a + COST[t], 0) / N; out.textContent = bad < 0 ? 'Select a frame to damage it' : hit.size === 1 ? 'Only this frame is damaged' : `${hit.size} frames are damaged`;
    s.textContent = `${bad < 0 ? '' : `Frame ${bad + 1} is ${t2(type[bad])}. ${type[bad] === 'B' ? 'No other frame here depends on it.' : `The error spreads until the next I-frame restores the picture.${hit.size > 1 && [...hit].some((i) => i < bad) ? ' It also reaches back to B-frames that were built from it.' : ''}`} `}This arrangement uses about ${Math.round(size)} per cent of the space that complete pictures would need.`;
  };
  const t2 = (t: 'I' | 'P' | 'B') => `${t === 'I' ? 'an I-frame, a' : `a ${t}-frame,`} ${NAME[t]}`, len = range('Frames in each group', 3, 24, 1, 12, (v) => `${v}`, () => draw()), both = pick('B-frames', [['yes', 'Used'], ['no', 'Not used']], 'yes', () => draw());
  el.append(out, strip, s, h('div', { class: 'ctl' }, len.el, both.el, btn('Repair', () => { bad = -1; draw(); })), h('p', { class: 'note' }, 'Height shows the relative size of each frame. The sizes are typical figures chosen for illustration. Here B-frames are not used as references, although some encoders allow it.')); draw();
}
