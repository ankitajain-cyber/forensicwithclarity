/** The room around an instrument: the full screen, the task line, the worksheet, and the paper at the end. */
import '../styles/instruments.css';
import { tried } from '../lib/bench';
export type Kid = Node | string | false | undefined | null;
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: Kid[]): HTMLElementTagNameMap[K] { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener); else if (v === true) e.setAttribute(k, k.startsWith('aria') ? 'true' : ''); else if (v !== false && v != null) e.setAttribute(k, String(v)); } e.append(...kids.filter((x): x is Node | string => x != null && x !== false)); return e; }
export const btn = (t: string, f: () => void, cls = '') => h('button', { type: 'button', class: cls || null, onclick: f }, t);

/** A knurled wheel. The metal moves under the finger. `turn` is given the travel in pixels. */
export function wheel(label: string, turn: (px: number) => void, o: { read?: () => string; upright?: boolean } = {}) {
  const drum = h('i'), out = h('output'), w = h('div', { class: `ix-wheel${o.upright ? ' upright' : ''}`, tabindex: 0, role: 'slider', 'aria-label': label, 'aria-valuenow': 0 }, drum); let at = 0, n = 0;
  const show = () => { drum.style.backgroundPosition = o.upright ? `0 ${at}px` : `${at}px 0`; const t = o.read?.() ?? ''; out.textContent = t; w.setAttribute('aria-valuenow', String(Math.round(n))); w.setAttribute('aria-valuetext', t || String(Math.round(n))); };
  const go = (px: number) => { at += px; n += px; turn(px); show(); }; let last: number | null = null;
  w.addEventListener('pointerdown', (e) => { w.setPointerCapture(e.pointerId); last = o.upright ? e.clientY : e.clientX; w.classList.add('held'); });
  w.addEventListener('pointermove', (e) => { if (last === null) return; const p = o.upright ? e.clientY : e.clientX; go(p - last); last = p; }); for (const k of ['pointerup', 'pointercancel']) w.addEventListener(k, () => { last = null; w.classList.remove('held'); });
  w.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); go(-Math.sign(e.deltaY) * 6); }, { passive: false });
  w.addEventListener('keydown', (e) => { const s = e.shiftKey ? 1 : 8, d = ({ ArrowLeft: -s, ArrowDown: -s, ArrowRight: s, ArrowUp: s } as Record<string, number>)[e.key]; if (d) { go(d); e.preventDefault(); e.stopPropagation(); } });
  show(); return { el: h('div', { class: 'ix-ctl' }, h('span', { class: 'ix-l' }, label, out), w), show };
}
/** Buttons of which one is down. */
export function keys(label: string, list: [string, string][], pick: (id: string) => void, first: string) {
  const bs = list.map(([id, t]) => h('button', { type: 'button', 'data-k': id, 'aria-pressed': id === first, onclick: () => { set(id); pick(id); } }, t)), set = (id: string) => bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === id)));
  return { el: h('div', { class: 'ix-keys', role: 'group', 'aria-label': label }, ...bs), set };
}
/** Pointer work on the picture: drag, pinch, wheel and tap, in pixels. */
export function hold(el: HTMLElement, o: { drag?: (dx: number, dy: number, x: number, y: number) => void; zoom?: (k: number, x: number, y: number) => void; tap?: (x: number, y: number) => void }) {
  const p = new Map<number, [number, number]>(); let far = 0, gap = 0; const xy = (e: { clientX: number; clientY: number }): [number, number] => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); p.set(e.pointerId, xy(e)); if (p.size === 1) far = 0; gap = 0; });
  el.addEventListener('pointermove', (e) => { const a = p.get(e.pointerId); if (!a) return; const b = xy(e); p.set(e.pointerId, b); if (p.size === 1) { far += Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); if (far > 5) o.drag?.(b[0] - a[0], b[1] - a[1], b[0], b[1]); } else { far = 99; const [m, n] = [...p.values()], d = Math.hypot(m[0] - n[0], m[1] - n[1]); if (gap) o.zoom?.(d / gap, (m[0] + n[0]) / 2, (m[1] + n[1]) / 2); gap = d; } });
  const up = (e: PointerEvent) => { if (p.has(e.pointerId) && p.size === 1 && far <= 5 && e.type === 'pointerup') o.tap?.(...xy(e)); p.delete(e.pointerId); gap = 0; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', (e) => { e.preventDefault(); o.zoom?.(Math.exp(-e.deltaY * 0.0012), ...xy(e)); }, { passive: false });
}
export type Link = [string, string];
export type Ask = { q: string; a: string; link?: Link };
/** An instrument used inside a case: what is on it, and who receives the readings. */
export type Job<T> = { intro: Kid[]; done: (result: T) => void };
export type Shell = ReturnType<typeof shell>;
export function shell(id: string, name: string, base: string, label: string) {
  const back = document.activeElement as HTMLElement | null, off: (() => void)[] = [];
  const canvas = h('canvas', { tabindex: 0, 'aria-label': label, role: 'img' }), task = h('p', { class: 'ix-task', role: 'status' }), act = h('div', { class: 'ix-act' }), panel = h('div', { class: 'ix-panel' }), over = h('div', { class: 'ix-over', hidden: true }), side = h('div', { class: 'ix-side' }), flash = h('i', { class: 'ix-flash' });
  const tools = h('div', { class: 'ix-tools' }), top = h('header', { class: 'ix-top' }, h('p', {}, name), tools), root = h('div', { class: `ix ix-${id}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': name }, h('div', { class: 'ix-view' }, canvas, side, flash), top, h('div', { class: 'ix-foot' }, h('div', { class: 'ix-now' }, task, act), panel), over);
  let shutPaper: (() => void) | null = null;
  const hide = () => { over.hidden = true; over.replaceChildren(); shutPaper = null; canvas.focus({ preventScroll: true }); };
  const key = (e: KeyboardEvent) => { if ([...document.querySelectorAll('.ix')].at(-1) !== root) return; if (e.key === 'Escape') { e.preventDefault(); if (!over.hidden) shutPaper?.(); else leave(); } if (e.key === 'Tab') { const f = [...(over.hidden ? root : over).querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"], input')].filter((x) => x.getClientRects().length), i = f.indexOf(document.activeElement as HTMLElement); if (!f.length) return; if (e.shiftKey && i <= 0) { f.at(-1)!.focus(); e.preventDefault(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { f[0].focus(); e.preventDefault(); } } };
  const s = {
    root, canvas, panel, side, tools, off, hide,
    /** One line that says what to do next, and the button that does it. */
    now(t: string, ...b: Kid[]) { if (task.textContent !== t) task.textContent = t; act.replaceChildren(...b.filter((x): x is Node => x instanceof Node)); },
    blink() { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); },
    paper(kids: Kid[], close: (() => void) | null = hide) { shutPaper = close; over.hidden = false; over.replaceChildren(h('div', { class: 'ix-paper' }, ...kids)); over.scrollTop = 0; (over.querySelector('button, a') as HTMLElement | null)?.focus({ preventScroll: true }); },
    link: ([t, p]: Link) => h('a', { href: `${base}notes/${p}/`, target: '_blank', rel: 'noopener' }, t),
    leave,
    /** Counsel puts the questions one at a time. The answers come from what was recorded. */
    court(intro: Kid[], asks: Ask[], end: Kid[], again: () => void) {
      tried(id); let i = 0; const done = () => s.paper([h('h2', {}, 'After the hearing'), ...intro, asks.length ? h('section', {}, h('h3', {}, 'What counsel asked'), ...asks.map((a) => h('div', { class: 'ix-qa' }, h('p', { class: 'q' }, a.q), h('p', {}, a.a, ' ', a.link && s.link(a.link))))) : h('p', { class: 'big' }, 'Counsel had no questions. The worksheet answered them.'), ...end, h('div', { class: 'ix-row' }, btn('Examine a new case', () => { hide(); again(); }, 'main'), btn('Leave the bench', leave))], null);
      const ask = () => { if (i >= asks.length) { done(); return; } const a = asks[i++]; s.paper([h('p', { class: 'ix-who' }, 'Defence counsel'), h('p', { class: 'ix-ask' }, a.q), h('div', { class: 'ix-row' }, btn('Answer from the worksheet', () => s.paper([h('p', { class: 'ix-who' }, 'The worksheet shows'), h('p', { class: 'ix-ask' }, a.a), h('div', { class: 'ix-row' }, btn(i < asks.length ? 'Next question' : 'Leave the witness box', ask, 'main'))], null), 'main'))], null); };
      if (asks.length) ask(); else done();
    },
  };
  function leave() { removeEventListener('keydown', key); off.forEach((f) => f()); root.remove(); const more = document.querySelector('.ix'); if (!more) document.documentElement.classList.remove('ix-on'); if (!more && document.fullscreenElement) document.exitFullscreen().catch(() => {}); back?.focus?.(); }
  document.body.append(root); document.documentElement.classList.add('ix-on'); addEventListener('keydown', key); if (matchMedia('(pointer: coarse)').matches) root.requestFullscreen?.().catch(() => {});
  return s;
}
