/** The guided screen: one bar that names the next thing to do, evidence pins over the room, and the steps for the item in view. */
import * as T from 'three';
import { plan } from './world';
import { EV, type Scene } from './game';
import { Guide, ITEMS, PACK_TIP, SHORT, type StepId } from './guide';

const I = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON: Record<StepId, string> = {
  marker: I('<path d="M4 19 8.5 5h7L20 19zM11 10l1.6-1v6.5"/>'), photo: I('<path d="M3 7.5h4L8.5 5h7L17 7.5h4V19H3z"/><circle cx="12" cy="13" r="3.6"/>'), scale: I('<path d="M5 4v15h15v-4H9V4zM5 8h2M5 12h2M12 19v-2M16 19v-2"/>'), light: I('<path d="M3 9h9l4-3v12l-4-3H3zM19 9l2-1M19.500 12H22M19 15l2 1"/>'), measure: I('<path d="M3 5v14M21 5v14M5.500 12h13M8 9l-3 3 3 3M16 9l3 3-3 3"/>'),
  dust: I('<path d="M20 3 11 12M12.500 10.500l1.500 1.500c-1 5-4 8-10 9 0-5 3-9 7-11z"/>'), mark: I('<path d="M7 18c-2-8 0-13 5-13s7 5 5 13M10 19c-1-6-1-10 2-10s3 4 2 10"/>'), lift: I('<circle cx="10" cy="10" r="6"/><circle cx="10" cy="10" r="2"/><path d="M10 16h11v3"/>'), take: I('<path d="M5 8h14l-1 13H6zM9 8V4h6v4M9.500 13h5"/>'),
};
const el = (tag: string, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const button = (cls: string, text: string, f: () => void) => { const b = el('button', cls, text) as HTMLButtonElement; b.type = 'button'; b.addEventListener('click', (e) => { e.stopPropagation(); f(); }); return b; };

export class Dock {
  bar = el('div', 'sg-bar'); pins = el('div', 'sg-pins'); tags = el('ol', 'sg-tags'); map = new Map<string, HTMLButtonElement>(); sig = ''; n = 0; hid = new Map<string, boolean>(); drag?: { x: number; y: number; m: number; hold: boolean; id: number }; last = performance.now();
  constructor(public ui: HTMLElement, public cv: HTMLCanvasElement, public g: Scene, public d: Guide, public touch: boolean) { this.bar.setAttribute('role', 'region'); this.bar.setAttribute('aria-label', 'What to do now'); this.tags.setAttribute('aria-label', 'Exhibits packed'); ui.querySelector('.sc-over')!.before(this.pins, this.tags, this.bar); ui.classList.add('guided'); const loop = () => { if (g.dead) return; this.frame(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

  /** The main button, also on Enter and Space. */
  primary() {
    const { g, d } = this; if (g.mode !== 'walk' || d.path.length || d.beam) return; if (g.view) { d.snap(); return; } if (d.focus) { if (d.step === 'marker' || d.step === 'scale') { d.use(); return; } if (d.step) return; const s = d.steps().find((x) => !x.done); if (s) { d.start(s.id); return; } } d.go(d.next().id);
  }
  back() { const { g, d } = this; if (g.view && d.focus) { d.photo = false; g.view = false; d.step = undefined; g.pick('hand'); d.settle(); } else if (d.step && !d.beam) { d.step = undefined; g.pick('hand'); d.settle(); } else d.leave(); }

  // ---- pointer: press on a thing to go to it, drag to look
  at(e: PointerEvent) { const r = this.cv.getBoundingClientRect(); this.d.cur.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); }
  down(e: PointerEvent) { const { g, d } = this; if (this.drag) return; this.at(e); g.look(); const hold = !!d.focus && !g.view && (d.step === 'dust' || d.step === 'lift' || (d.step === 'take' && ['swab', 'lift'].includes(g.tool))); this.cv.setPointerCapture(e.pointerId); this.drag = { x: e.clientX, y: e.clientY, m: 0, hold, id: e.pointerId }; if (hold) g.press(); }
  move(e: PointerEvent) { const { g } = this, q = this.drag; if (!q || q.hold) this.at(e); if (!q || q.id !== e.pointerId || q.hold) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; q.m += Math.abs(dx) + Math.abs(dy); q.x = e.clientX; q.y = e.clientY; if (q.m > 6) g.turn(dx * -0.8, dy * -0.8); }
  up(e: PointerEvent, cancelled = false) { const { g, d } = this, q = this.drag; if (!q || q.id !== e.pointerId) return; this.drag = undefined; if (q.hold) { g.release(); if (d.step === 'dust' && d.steps().find((s) => s.id === 'dust')?.done) { d.step = undefined; g.pick('hand'); } return; } if (q.m > 6 || cancelled || g.mode !== 'walk') return; this.at(e); g.look(); if (d.focus || g.view) d.use(); else d.click(); }

  // ---- drawn again for each frame
  frame() {
    const { g, d } = this, now = performance.now(), dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.n++; const t = (g.keys.has('turnr') ? 1 : 0) - (g.keys.has('turnl') ? 1 : 0); if (t && g.mode === 'walk') g.turn(t * dt * 780, 0);
    if (this.n % 6 === 0) this.draw(); const list = d.path.length ? [] : d.spots(), W = this.cv.clientWidth, H = this.cv.clientHeight, seen = new Set<string>(), v = new T.Vector3();
    for (const s of list) {
      seen.add(s.id); let b = this.map.get(s.id); if (!b) { b = button('sg-pin', '', () => { if (g.mode === 'walk') d.go(s.id); }); b.append(el('span', '', s.label)); this.map.set(s.id, b); this.pins.append(b); } b.classList.toggle('next', s.next); const name = s.next ? d.next().button : s.label; if (b.firstChild!.textContent !== name) b.firstChild!.textContent = name;
      if (this.n % 12 === 0 || !this.hid.has(s.id)) this.hid.set(s.id, !s.next && !d.sees(g.cam.position, s.v, 0.14)); v.copy(s.v).applyMatrix4(g.cam.matrixWorldInverse); const front = v.z < -0.05; v.applyMatrix4(g.cam.projectionMatrix); let x = (v.x * 0.5 + 0.5) * W, y = (0.5 - v.y * 0.5) * H; if (!front) { x = W - x; y = H * 0.55; } const off = !front || x < 46 || x > W - 46 || y < 70 || y > H - 170;
      if (off && !s.next) { b.hidden = true; continue; } b.hidden = !!this.hid.get(s.id); if (off) { x = !front ? (x > W / 2 ? W - 64 : 64) : Math.max(64, Math.min(W - 64, x)); y = Math.max(96, Math.min(H - 190, y)); } b.classList.toggle('edge', off && (x <= 64 || x >= W - 64)); b.classList.toggle('right', x > W / 2); b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
    for (const [k, b] of this.map) if (!seen.has(k)) b.hidden = true;
    const a = g.aim, q = a.p && plan(a.p), free = g.mode === 'walk' && !d.focus && !g.view && !d.path.length && !this.touch, ground = free && !a.id && !!q && q.z < 0.05 && a.d < 6; d.floor.visible = ground; if (ground) d.floor.position.set(a.p!.x, 0.008, a.p!.z); this.cv.style.cursor = g.mode === 'pack' ? 'pointer' : g.view ? 'grab' : d.step ? 'crosshair' : free && (a.id || a.place || ground) ? 'pointer' : 'grab';
  }
  draw() {
    const { g, d } = this, steps = d.focus ? d.steps() : [], nx = d.next(), moving = d.path.length > 0 || d.wait > 0, sig = JSON.stringify([d.focus, d.step, d.photo, d.beam?.i, d.order, g.view, moving, nx.id, nx.title, g.mode, steps.map((s) => s.done), g.rec.ex.length, g.packing?.stage]); if (sig === this.sig) return; this.sig = sig;
    const R = g.rec, all = [ITEMS[0], 'mark', ...ITEMS.slice(1)]; this.tags.hidden = !g.kit; this.tags.replaceChildren(...all.map((id, i) => { const e = R.ex.find((x) => x.id === id), li = el('li', e ? 'in' : '', String(i + 1)); li.title = e ? e.name : 'Not packed yet'; return li; }), el('li', 'sum', `${R.ex.length} of ${all.length} packed`));
    this.bar.hidden = g.mode !== 'walk' || moving; if (this.bar.hidden) return; const kids: Node[] = [], head = el('div', 'sg-head'), go = (t: string) => button('sg-go', t, () => this.primary());
    if (g.view) { const s = button('sg-shut', '', () => d.snap()); s.setAttribute('aria-label', 'Take the photograph'); const p = el('p', '', d.order ? 'Fit as much of the room as you can. Drag to aim.' : d.words()); this.bar.className = 'sg-bar view'; this.bar.replaceChildren(p, s, button('sg-back', 'Lower camera', () => this.back())); return; }
    this.bar.className = `sg-bar${d.focus ? ' item' : ''}`;
    if (d.focus) {
      const w = el('div'); w.append(el('h2', '', this.name(d.focus)), el('p', '', d.words())); head.append(w); const n = steps.find((s) => !s.done), end = !n && !d.step; head.append(button('sg-back', d.step && !d.beam ? 'Cancel' : 'Step back', () => this.back())); kids.push(head);
      if (steps.length) { const r = el('div', 'sg-steps'); steps.forEach((s, i) => { const b = button(`${s.done ? 'done' : ''}${s.id === d.step ? ' on' : ''}${!d.step && s === n ? ' next' : ''}`, '', () => d.start(s.id)); b.innerHTML = ICON[s.id]; b.append(el('span', '', s.name)); if (s.done) b.setAttribute('aria-label', `${s.name}, done`); b.title = `${i + 1}`; r.append(b); }); kids.push(r); } else if (end) { const r = el('div', 'sg-then'); r.append(el('p', '', nx.title), go(nx.button)); kids.push(r); }
    } else { const w = el('div'); w.append(el('h2', '', nx.title)); head.append(w, go(nx.button)); kids.push(head); }
    this.bar.replaceChildren(...kids);
  }
  name(id: string) { return id === 'sole' && !this.known() ? 'Floor by the window' : SHORT[id] ?? id; }
  known() { return this.g.shown() > 0.3 || this.g.rec.ex.some((e) => e.id === 'sole'); }
  tip() { const h = this.g.held; return h ? `${EV[h.id].name}. ${PACK_TIP[h.id] ?? ''} Which packing?` : ''; }
}
