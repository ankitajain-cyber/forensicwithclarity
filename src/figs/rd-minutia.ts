import { name } from '../lib/marks';
import { ridges, type Kind } from '../lib/ridge';
const art = (k: Kind, s: number) => { const m = { r: 13, x: 300, k }, f = ridges([m], 600, 380, { seed: s, bend: 44 }), [x, y] = f.at(m); return `<g transform="translate(${300 - x * 1.8} ${190 - y * 1.8}) scale(1.8)"><path class="ri9" d="${f.d}"/><circle class="ri9o" cx="${x + (k === 'spur' ? 22 : 0)}" cy="${y}" r="${k === 'lake' || k === 'short' ? 62 : 46}"/></g>`; };
export default (el: HTMLElement) => name(el, 'A patch of ridges with one detail ringed', 'skin9', [
  { name: 'Ridge ending', art: art('end', 1), why: 'One ridge stops, and its neighbours close the space.' },
  { name: 'Bifurcation', art: art('fork', 2), why: 'One ridge divides into two.' },
  { name: 'Enclosure', art: art('lake', 3), why: 'The ridge divides and joins again. It is also called a lake.' },
  { name: 'Dot', art: art('dot', 4), why: 'It is about as long as it is wide.' },
  { name: 'Short ridge', art: art('short', 5), why: 'The ridge begins and ends within a short distance.' },
  { name: 'Spur', art: art('spur', 6), why: 'A short branch leaves a longer ridge. It is also called a hook.' },
  { name: 'Crossover', art: art('bridge', 7), why: 'A short ridge joins two others. It is also called a bridge.' },
], 'What is the ringed detail called?');
