import { name } from '../lib/marks'; import { strand, type Strand } from '../lib/strands';
const art = (k: Strand, r: number) => `<rect width="600" height="380" fill="#efe9da"/><g transform="translate(-20 250) rotate(-12)">${strand(k, 680, r, 10, 5)}</g><g transform="translate(-20 60) rotate(14)" opacity=".55">${strand(k, 680, r * 0.72, 8, 9)}</g>`;
export default (el: HTMLElement) => name(el, 'A fibre under the microscope', 'micro10 fibre10', [
  { name: 'Cotton', art: art('cotton', 34), why: 'A flat ribbon with twists, like a collapsed hose.' }, { name: 'Wool', art: art('wool', 36), why: 'Overlapping scales show that it is a hair.' }, { name: 'Silk', art: art('silk', 34), why: 'Smooth, without scales, and in pairs.' }, { name: 'Flax', art: art('flax', 30), why: 'A straight tube with cross marks called nodes, like bamboo.' }, { name: 'Nylon', art: art('nylon', 32), why: 'Even in width and without structure. The specks are titanium dioxide.' },
], 'Which fibre is this?');
