import { h, range, say } from '../lib/ui';
/** A room whose walls fall outwards, until the floor and the four walls lie on one sheet. */
export default (el: HTMLElement) => {
  const s = say(), wall = (k: string, ...m: HTMLElement[]) => h('div', { class: `wa ${k}` }, ...m), mark = (c: string, t = '') => h('i', { class: c }, t);
  const box = h('div', { class: 'bx' }, h('div', { class: 'fl' }, mark('bd2'), mark('tb'), h('b', {}, 'Floor')), wall('n', mark('win'), h('b', {}, 'North')), wall('s', mark('dor'), h('b', {}, 'South')), wall('w', mark('stn'), h('b', {}, 'West')), wall('e', mark('hol'), h('b', {}, 'East'))), stage = h('div', { class: 'fold5', role: 'img', 'aria-label': 'A room with a window, a door, a stained west wall and a bullet hole in the east wall' }, box);
  const r = range('Lay the walls flat', 0, 90, 1, 25, (v) => `${v}°`, () => draw());
  const draw = () => { const v = r.v, f = v / 90; box.style.setProperty('--w', `${90 - v}deg`); box.style.setProperty('--rx', `${52 * (1 - f)}deg`); box.style.setProperty('--rz', `${-28 * (1 - f)}deg`); s.replaceChildren(h('strong', {}, v < 15 ? 'Perspective. ' : v > 84 ? 'Cross projection. ' : 'The walls are falling. '), v < 15 ? 'Easy to imagine, but the walls hide one another and distances cannot be measured.' : v > 84 ? 'The stain on the west wall and the hole in the east wall can now be measured on the same sheet as the floor.' : 'Each wall turns on its lower edge, so it stays beside the part of the floor that it touches.'); };
  el.append(h('div', { class: 'folder' }, stage, h('div', { class: 'side' }, r.el, s))); draw();
};
