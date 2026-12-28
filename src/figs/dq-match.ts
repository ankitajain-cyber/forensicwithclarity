import { btn, h, range, say } from '../lib/ui';
import { int, one } from '../lib/bench';
import { write } from '../lib/pen';
/** Four general characteristics are set until the reader's line agrees with the questioned one. */
export default (el: HTMLElement) => {
  const TXT = ['meet me at nine', 'send the money', 'keep this quiet', 'burn this letter']; let t = TXT[0], a = { slant: 10, space: 1, tall: 1, slope: 0 };
  const s = say(), pic = h('div', { class: 'draw match8' }), next = btn('New writing', () => start()), test = btn('Compare', () => check());
  const say1 = (v: number) => (v < -2 ? 'backward' : v < 4 ? 'upright' : 'forward');
  const S = range('Slant', -20, 40, 2, 10, (v) => `${Math.abs(v)}° ${say1(v)}`, () => draw()), W = range('Spacing', -2, 6, 1, 1, (v) => (v < 0 ? 'narrow' : v < 3 ? 'medium' : 'wide'), () => draw()), P = range('Tall letters', 70, 150, 10, 100, (v) => `${v}%`, () => draw()), B = range('Alignment', -4, 4, 1, 0, (v) => (v ? `${Math.abs(v)}° ${v > 0 ? 'rising' : 'falling'}` : 'level'), () => draw());
  const draw = () => { const o = { size: 2.35, vary: 0.45 }; pic.innerHTML = `<svg viewBox="0 0 640 250" role="img" aria-label="The questioned writing above, and your writing below"><path class="rl8" d="M10 92H630M10 212H630"/><text x="10" y="24">Questioned</text><text x="10" y="146">Yours</text><path class="q8" d="${write(t, 24, 92, { ...o,  ...a, seed: 4 })}"/><path class="m8" d="${write(t, 24, 212, { ...o, slant: S.v, space: W.v, tall: P.v / 100, slope: B.v, seed: 9 })}"/></svg>`; };
  const check = () => {
    const bad = [[Math.abs(S.v - a.slant) > 4, 'slant'], [Math.abs(W.v - a.space) > 1, 'spacing'], [Math.abs(P.v / 100 - a.tall) > 0.11, 'proportion of the tall letters'], [Math.abs(B.v - a.slope) > 1, 'alignment']].filter((x) => x[0]).map((x) => x[1] as string);
    s.replaceChildren(h('strong', {}, bad.length ? 'Not yet. ' : 'General agreement. '), bad.length ? `Look again at the ${bad.join(', ')}.` : 'Four general characteristics agree. The writer is not identified until the individual ones agree as well.'); next.hidden = !!bad.length; el.dataset.ok = String(!bad.length);
  };
  const start = () => { t = one(TXT.filter((x) => x !== t)); a = { slant: one([-14, -6, 2, 28, 36]), space: one([-1, 3, 5]), tall: one([0.8, 1.2, 1.4]), slope: one([-3, -2, 2, 3]) }; S.v = 10; W.v = 1; P.v = 100; B.v = 0; next.hidden = true; el.dataset.a = [a.slant, a.space, Math.round(a.tall * 100), a.slope].join(); s.textContent = 'Set the four characteristics until the lower line agrees with the upper one.'; draw(); };
  el.append(h('div', { class: 'vary8' }, pic, h('div', { class: 'side' }, S.el, W.el, P.el, B.el)), h('div', { class: 'go8' }, test, next), s); start(); void int;
};
