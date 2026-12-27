import { btn, h, pick, say, svg } from './ui';
import { aim, rnd } from './bench';
/** A room of 8 by 5 metres, drawn at 100 units to the metre. Any point in it can be fixed by four methods. */
export type How = 'rect' | 'tri' | 'base' | 'polar';
export const HOW: [How, string][] = [['rect', 'Rectangular'], ['tri', 'Triangulation'], ['base', 'Baseline'], ['polar', 'Polar']];
const X0 = 60, Y0 = 60, W = 800, H = 500, X1 = X0 + W, Y1 = Y0 + H, MID = Y0 + 250;
export const ROOM = `<path class="wl" d="M${X0} ${Y0}H300M480 ${Y0}H${X1}V${Y1}H760M620 ${Y1}H${X0}Z"/><path class="wn" d="M300 ${Y0 - 6}H480M300 ${Y0 + 6}H480"/><path class="wn" d="M620 ${Y1}V${Y1 - 140}A140 140 0 0 1 760 ${Y1}"/>
<g class="fu"><path d="M80 80H270V200H80ZM80 80H130V200"/><path d="M640 80H840V170H640Z"/><circle cx="560" cy="250" r="62"/><path d="M80 430H150V540H80Z"/></g><g class="no"><path d="M916 118V52M902 74L916 50L930 74"/><text x="916" y="150" text-anchor="middle">N</text></g>`;
const m = (v: number) => (v / 100).toFixed(2), len = (a: number, b: number, c: number, d: number) => Math.hypot(a - c, b - d);
const tag = (x: number, y: number, t: string) => `<g class="tg"><rect x="${x - 58}" y="${y - 25}" width="116" height="46"/><text x="${x}" y="${y + 9}" text-anchor="middle">${t}</text></g>`;
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const angle = (x: number, y: number) => (Math.atan2(x - X0, Y1 - y) * 180) / Math.PI;
export function lines(k: How, x: number, y: number) {
  const ty = cl(y, 90, 530), tx = cl(x, 120, 800);
  if (k === 'rect') return `<path class="dm" d="M${X0} ${y}H${x}V${Y1}"/>${tag(cl((X0 + x) / 2, 120, 800), ty, m(x - X0))}${tag(tx, cl((y + Y1) / 2, 90, 530), m(Y1 - y))}`;
  if (k === 'tri') return `<path class="dm" d="M${X0} ${Y1}L${x} ${y}L${X1} ${Y1}"/><circle class="fx" cx="${X0}" cy="${Y1}" r="11"/><circle class="fx" cx="${X1}" cy="${Y1}" r="11"/>${tag(cl((X0 + x) / 2, 120, 800), cl((y + Y1) / 2, 90, 530), m(len(X0, Y1, x, y)))}${tag(cl((X1 + x) / 2, 120, 800), cl((y + Y1) / 2, 90, 530), m(len(X1, Y1, x, y)))}`;
  if (k === 'base') return `<path class="bl" d="M${X0} ${MID}H${X1}"/><path class="dm" d="M${X0} ${MID}H${x}V${y}"/><circle class="fx" cx="${X0}" cy="${MID}" r="11"/>${tag(cl((X0 + x) / 2, 120, 800), MID, m(x - X0))}${Math.abs(y - MID) > 5 ? tag(tx, cl((y + MID) / 2, 90, 530), m(Math.abs(y - MID))) : ''}`;
  const a = (angle(x, y) * Math.PI) / 180; return `<path class="bl" d="M${X0} ${Y1}V${Y1 - 190}"/><path class="dm" d="M${X0} ${Y1}L${x} ${y}M${X0} ${Y1 - 120}A120 120 0 0 1 ${X0 + 120 * Math.sin(a)} ${Y1 - 120 * Math.cos(a)}"/><circle class="fx" cx="${X0}" cy="${Y1}" r="11"/>${tag(cl((X0 + x) / 2, 120, 800), cl((y + Y1) / 2, 90, 530), m(len(X0, Y1, x, y)))}${tag(118, Y1 - 150, `${Math.round(angle(x, y))}°`)}`;
}
export function words(k: How, x: number, y: number) {
  if (k === 'rect') return `${m(x - X0)} m from the west wall and ${m(Y1 - y)} m from the south wall.`;
  if (k === 'tri') return `${m(len(X0, Y1, x, y))} m from the south-west corner and ${m(len(X1, Y1, x, y))} m from the south-east corner.`;
  if (k === 'base') return `${m(x - X0)} m along the line from the west wall, and ${m(Math.abs(y - MID))} m to the ${y < MID ? 'north' : 'south'} of it.`;
  return `${m(len(X0, Y1, x, y))} m from the south-west corner, at ${Math.round(angle(x, y))} degrees from north.`;
}
const NS = 'http://www.w3.org/2000/svg';
function board(label: string, tap: (x: number, y: number) => void) {
  const d = svg('0 0 960 610', label, `${ROOM}<g class="ms"></g><g class="it"><circle r="15"/><path d="M0 -26V26M-26 0H26"/></g>`, 'plan5'), s = d.querySelector('svg')!, ms = d.querySelector<SVGGElement>('.ms')!, it = d.querySelector<SVGGElement>('.it')!, cur = document.createElementNS(NS, 'g'); cur.setAttribute('class', 'cur'); cur.innerHTML = '<circle r="24"/>'; s.append(cur);
  s.setAttribute('tabindex', '0'); s.setAttribute('role', 'application'); aim(s as SVGSVGElement, cur, (x, y) => tap(cl(x, X0 + 5, X1 - 5), cl(y, Y0 + 5, Y1 - 5)));
  return { el: d, ms, it, put: (x: number, y: number) => it.setAttribute('transform', `translate(${x} ${y})`) };
}
export function mountPlan(el: HTMLElement) {
  let x = 430, y = 400, k: How = 'rect'; const s = say(), b = board('Plan of a room. Tap to place the object, or use the arrow keys and Enter.', (a, c) => { x = a; y = c; draw(); });
  const draw = () => { b.put(x, y); b.ms.innerHTML = lines(k, x, y); s.replaceChildren(h('strong', {}, 'The object is '), words(k, x, y)); };
  const p = pick('Method', HOW, k, (v) => { k = v; draw(); });
  el.append(b.el, h('div', { class: 'side' }, h('p', { class: 'big' }, 'Tap the plan to place an object.'), p.el, s)); draw();
}
/** The measurements are given, and the reader finds the place. */
export function mountFix(el: HTMLElement) {
  let at = 0, x = 0, y = 0, open = true, good = 0; const n = h('span', { class: 'left' }), q = h('p', { class: 'big' }), s = say(), next = btn('Next object', () => { at = at === HOW.length - 1 ? 0 : at + 1; if (!at) good = 0; ask(); });
  const b = board('Plan of a room. Tap where the object lay, or use the arrow keys and Enter.', (a, c) => {
    if (!open) return; open = false; const off = Math.round(len(a, c, x, y)), ok = off <= 45; if (ok) good++; b.it.style.display = ''; b.put(x, y);
    b.ms.innerHTML = `${lines(HOW[at][0], x, y)}<g class="gs" transform="translate(${a} ${c})"><circle r="15"/></g>`; const last = at === HOW.length - 1;
    s.replaceChildren(h('strong', {}, `${off} cm away. `), ok ? 'Close enough on a plan without a grid.' : 'The red lines show the correct place.', last ? ` ${good} of ${HOW.length} found.` : ''); next.textContent = last ? 'Start again' : 'Next object'; next.hidden = false;
  });
  const ask = () => { open = true; x = Math.round(rnd(200, 800)); y = Math.round(rnd(130, 500)); b.it.style.display = 'none'; b.ms.innerHTML = ''; next.hidden = true; n.textContent = `${HOW[at][1]}, ${at + 1} of ${HOW.length}`; q.textContent = words(HOW[at][0], x, y).replace(/^./, (c) => c.toUpperCase()); s.textContent = 'The room is 8 m by 5 m. Tap the place.'; el.dataset.x = String(x); el.dataset.y = String(y); };
  el.append(h('div', { class: 'fixer' }, b.el, h('div', { class: 'side' }, n, q, s, next))); ask();
}
