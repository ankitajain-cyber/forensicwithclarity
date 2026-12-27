/** Turns a note into a deck: one idea per card, moved by button, swipe, arrow key or the bar. Print and "Full page" keep the whole note. */
import { h } from './ui';
import { keep, load } from './bench';
type Card = { blocks: { el: HTMLElement; part?: HTMLElement[]; from?: number }[]; title: string; sec: string; k: number; height: number; fig: boolean };
const root = document.documentElement, KEY = 'fwc-view';
export const isDeck = () => root.dataset.view === 'cards';
export function mountDeck(body: HTMLElement, onChange: (p: number, now: string, title: string, sec: string) => void) {
  let cards: Card[] = [], at = 0, width = innerWidth, busy = false; const seen = new Set<number>(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const recall = document.querySelector<HTMLElement>('.fwc-cards'), refs = body.querySelector<HTMLElement>('#references')?.closest<HTMLElement>('.sl-heading-wrapper') ?? null;
  if (recall) body.insertBefore(recall, refs);
  const label = h('strong'), part = h('span'), live = h('p', { class: 'sr-only', role: 'status' });
  const keys = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => hide(!body.classList.contains('keys')) }, 'Hide key words');
  const all = h('button', { type: 'button', onclick: () => { fill(); box.showModal(); box.querySelector<HTMLElement>('[aria-current]')?.focus(); } }, 'All cards');
  const view = h('button', { type: 'button', class: 'view', onclick: () => { const c = isDeck(); const el = cards[at]?.blocks[0].el; root.dataset.view = c ? 'page' : 'cards'; keep(KEY, root.dataset.view); hide(false); if (c) { clear(); el?.scrollIntoView(); } else { build(); go(holding(nearest()), false); } paint(); } });
  const head = h('div', { class: 'deckhead not-content print:hidden' }, h('div', { class: 'name' }, label, part), h('div', { class: 'tools' }, keys, all, view), live);
  const list = h('ol'), box = h('dialog', { class: 'deckall', 'aria-label': 'All cards in this note', onclick: (e: Event) => { if (e.target === box) box.close(); } }, h('div', { class: 'top' }, h('strong', {}, 'All cards'), h('button', { type: 'button', onclick: () => box.close() }, 'Close')), list);
  body.before(head); head.after(box);
  const text = (e: Element) => (e.querySelector('h2, h3, h4') ?? e).textContent!.trim(), isH = (e: Element, n: number) => e.matches(`h${n}, .level-h${n}`);
  const blocksOf = () => [...body.children].filter((e): e is HTMLElement => e instanceof HTMLElement && !e.matches('script, style, link'));
  const clear = () => { body.querySelectorAll('.off').forEach((e) => e.classList.remove('off')); body.querySelectorAll<HTMLElement>('ol').forEach((o) => o.style.removeProperty('counter-reset')); };
  const build = () => {
    clear(); body.dataset.kind = ''; const els = blocksOf(), tops = els.map((e) => { const r = e.getBoundingClientRect(); return { h: e.offsetHeight ? r.height + 24 : 0 }; });
    const phone = innerWidth < 640, room = Math.max(phone ? 400 : 380, Math.min(phone ? 640 : 620, innerHeight - (phone ? 250 : 270)));
    cards = []; let cur: Card | null = null, sec = 'Introduction', shut = false;
    const open = () => { cur = { blocks: [], title: '', sec, k: 0, height: 0, fig: false }; cards.push(cur); shut = false; return cur; };
    // A heading, or a line that introduces a list, never stays behind on its own.
    const next = () => { const old = cur, tail: Card['blocks'] = []; let th = 0; while (old?.blocks.length) { const b = old.blocks.at(-1)!; if (b.part || !(b.el.matches('h2, h3, h4, .sl-heading-wrapper') || (b.el.matches('p') && b.el.textContent!.trim().endsWith(':')))) break; tail.unshift(old.blocks.pop()!); th += b.el.getBoundingClientRect().height + 24; } if (old && !old.blocks.length) cards.splice(cards.indexOf(old), 1); const c = open(); c.blocks.push(...tail); c.height = th; return c; };
    const add = (c: Card, el: HTMLElement, height: number, p?: HTMLElement[], from?: number) => { c.blocks.push({ el, part: p, from }); c.height += height; };
    els.forEach((el, i) => {
      const height = tops[i].h, own = el.matches('.fig, .fwc-cards');
      if (isH(el, 2)) { sec = text(el); add(open(), el, height); return; }
      if (own) { const c = open(); add(c, el, height); c.fig = el.matches('.fig'); shut = true; return; }
      if (!cur || (shut && height)) open();
      if (isH(el, 3) && cur!.height > room * 0.42) { next(); }
      if (!height || cur!.height + height <= room * 1.06) return add(cur!, el, height);
      const items = el.matches('.tbl') ? [...el.querySelectorAll<HTMLElement>('tbody tr')] : el.matches('ul, ol') ? [...el.children] as HTMLElement[] : [];
      if (items.length < 2 || (height <= room && items.length < 4)) { if (cur!.height) next(); return add(cur!, el, height); }
      const hs = items.map((x) => x.getBoundingClientRect().height + 6), over = height - hs.reduce((a, b) => a + b, 0);
      if (room - cur!.height < room * 0.45) next();
      let from = 0;
      while (from < items.length) { let to = from, used = cur!.height + over; while (to < items.length && (to === from || used + hs[to] <= room)) used += hs[to++]; if (items.length - to === 1 && used + hs[to] < room * 1.12) to++; add(cur!, el, used - cur!.height, items.slice(from, to), from); from = to; if (from < items.length) open(); }
    });
    cards = cards.filter((c) => c.blocks.some((b) => b.el.offsetHeight));
    const n: Record<string, number> = {}; cards.forEach((c) => { c.k = n[c.sec] = (n[c.sec] ?? 0) + 1; const e = c.blocks[0].el, hd = c.blocks.find((b) => b.el.matches('h2, h3, h4, .sl-heading-wrapper')); c.title = c.fig ? e.querySelector('figcaption strong')!.textContent! : e.matches('.fwc-cards') ? 'Recall' : hd ? text(hd.el) : c.sec; });
  };
  const holding = (el: Element | null) => { const i = el ? cards.findIndex((c) => c.blocks.some((b) => b.el === el || (b.el.contains(el) && (!b.part || b.part.some((p) => p.contains(el)) || !el.closest('tr, li'))))) : -1; return Math.max(0, i); };
  const nearest = () => blocksOf().filter((e) => e.offsetHeight && e.getBoundingClientRect().top < innerHeight * 0.4).at(-1) ?? null;
  const show = () => {
    const c = cards[at], els = new Set(c.blocks.map((b) => b.el)); clear();
    blocksOf().forEach((e) => e.classList.toggle('off', !els.has(e)));
    c.blocks.forEach((b) => { if (!b.part) return; const on = new Set(b.part); b.el.querySelectorAll<HTMLElement>(b.el.matches('.tbl') ? 'tbody tr' : ':scope > li').forEach((x) => x.classList.toggle('off', !on.has(x))); if (b.el.matches('ol')) b.el.style.counterReset = `n ${b.from}`; });
    body.dataset.kind = c.fig ? 'fig' : c.sec === 'Introduction' && at === 0 && c.height < 330 ? 'intro' : ''; seen.add(at); paint(); body.dispatchEvent(new Event('deal'));
  };
  const paint = () => {
    const d = isDeck(); view.textContent = d ? 'Full page' : 'Read as cards'; keys.hidden = all.hidden = !d; label.textContent = ''; part.textContent = ''; if (!d || !cards.length) return onChange(-1, '', '', '');
    const c = cards[at], starts = c.blocks[0].el.matches('h2, .level-h2');
    label.textContent = c.fig ? 'Try it' : c.title === 'Recall' ? 'Recall' : starts ? '' : c.sec; part.textContent = `Card ${at + 1} of ${cards.length}`;
    keys.hidden = !c.blocks.some((b) => !b.el.matches('.tbl, .fig, blockquote, .fwc-cards') && b.el.querySelector('strong'));
    onChange(cards.length < 2 ? 1 : at / (cards.length - 1), `${at + 1} / ${cards.length}`, c.title, c.sec);
  };
  const hide = (on: boolean) => { body.classList.toggle('keys', on); keys.setAttribute('aria-pressed', String(on)); keys.textContent = on ? 'Show key words' : 'Hide key words'; body.querySelectorAll<HTMLElement>('strong').forEach((s) => { if (s.closest('.tbl, .fig, blockquote, .fwc-cards, .not-content')) return; s.classList.remove('shown'); if (on) { s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-label', 'Hidden word. Select to reveal.'); } else ['tabindex', 'role', 'aria-label'].forEach((k) => s.removeAttribute(k)); }); };
  const reveal = (e: Event) => { const s = (e.target as HTMLElement).closest('strong'); if (!s || !body.classList.contains('keys') || s.getAttribute('role') !== 'button') return false; s.classList.add('shown'); ['role', 'aria-label'].forEach((k) => s.removeAttribute(k)); return true; };
  body.addEventListener('click', reveal); body.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && reveal(e)) e.preventDefault(); });
  const top = () => { const y = head.getBoundingClientRect().top + scrollY - 72; if (scrollY > y || head.getBoundingClientRect().top > innerHeight * 0.3) scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }); };
  const go = async (to: number, move = true, dx = 0) => {
    if (to < 0 || to >= cards.length || busy) { body.style.transform = ''; return; } const dir = to > at ? 1 : -1;
    if (move && !calm && to !== at) { busy = true; const w = Math.min(innerWidth, 700); await body.animate([{ transform: `translateX(${dx}px)`, opacity: 1 }, { transform: `translateX(${-dir * w * 0.7}px) rotate(${-dir * 5}deg)`, opacity: 0 }], { duration: 170, easing: 'ease-in' }).finished; busy = false; }
    body.style.transform = ''; const moved = to !== at; at = to; show(); if (move) top();
    if (moved) { live.textContent = `Card ${at + 1} of ${cards.length}. ${cards[at].title}`; if (move && !calm) body.animate([{ transform: 'translate(0.7rem, 0.7rem) scale(0.985)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'ease-out' }); }
  };
  const fill = () => list.replaceChildren(...cards.map((c, i) => h('li', {}, h('button', { type: 'button', class: [c.k === 1 && 'first', c.fig && 'try', seen.has(i) && 'seen'].filter(Boolean).join(' '), 'aria-current': i === at ? 'true' : undefined, onclick: () => { box.close(); go(i); } }, h('b', {}, String(i + 1)), h('span', {}, c.title === c.sec && c.k > 1 ? `${c.title}, part ${c.k}` : c.title), c.fig && h('small', {}, 'Try it')))));
  // Swipe. Figures, sliders and wide tables keep their own gestures.
  let x0 = 0, y0 = 0, drag = 0;
  body.addEventListener('touchstart', (e) => { drag = !isDeck() || e.touches.length > 1 || (e.target as HTMLElement).closest('.fig .stage, input, select, canvas') ? 0 : 1; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  body.addEventListener('touchmove', (e) => { if (!drag) return; const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0; if (drag === 1) { if (Math.hypot(dx, dy) < 10) return; if (Math.abs(dy) > Math.abs(dx)) { drag = 0; return; } drag = 2; } body.style.transform = `translateX(${dx}px) rotate(${dx / 60}deg)`; }, { passive: true });
  const end = (e: TouchEvent) => { if (drag !== 2) return; drag = 0; const dx = e.changedTouches[0].clientX - x0, to = at + (dx < 0 ? 1 : -1); if (e.type === 'touchend' && Math.abs(dx) > 60 && cards[to]) go(to, true, dx); else body.style.transform = ''; };
  body.addEventListener('touchend', end); body.addEventListener('touchcancel', end);
  addEventListener('keydown', (e) => { const t = e.target as HTMLElement; if (!isDeck() || box.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || t.closest?.('input, select, textarea, dialog, .stage, .scroll')) return; if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); });
  const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)), el = id && id !== '_top' ? document.getElementById(id) : null; if (el && body.contains(el) && isDeck()) { go(holding(el), false); top(); return true; } return false; };
  addEventListener('hashchange', fromHash);
  addEventListener('resize', () => { if (innerWidth === width || !isDeck()) return; width = innerWidth; const el = cards[at].blocks[0].part?.[0] ?? cards[at].blocks[0].el; build(); at = holding(el); show(); });
  addEventListener('beforeprint', () => { if (isDeck()) clear(); }); addEventListener('afterprint', () => { if (isDeck()) show(); });
  const start = () => { if (isDeck()) { build(); at = 0; show(); if (fromHash()) { const again = () => setTimeout(top, 60); if (document.readyState === 'complete') again(); else addEventListener('load', again); } } else paint(); body.dataset.built = ''; };
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(start);
  return { step: (d: number) => go(at + d), to: (p: number) => go(Math.round(p * (cards.length - 1))), last: () => at === cards.length - 1, first: () => at === 0, goTo: (id: string) => go(holding(document.getElementById(id))), pos: (id: string) => holding(document.getElementById(id)) / Math.max(1, cards.length - 1) };
}
