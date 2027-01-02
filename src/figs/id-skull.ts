import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [['m', 'Suggests male'], ['f', 'Suggests female'], ['n', 'No opinion']], [
  ['A sloping forehead with heavy ridges above the eyes', 'm', 'In the female the forehead is steep and the ridges are slight.'],
  ['A square chin, with the angle of the jaw turned outwards', 'm', 'The female chin is rounded, and the angle turns inwards.'],
  ['A large mastoid process', 'm', 'It gives origin to strong muscles of the neck.'],
  ['Rounded orbits with sharp upper margins', 'f', 'Male orbits are squarer, with blunt margins.'],
  ['The skull of a child of seven', 'n', 'The differences appear at puberty. DNA is needed.'],
  ['A femur with a head of 45 mm', 'n', 'It lies between the usual male and female values.'],
  ['A broad groove in front of the sacroiliac joint', 'f', 'This is the preauricular sulcus.'],
  ['A sternum whose body is more than twice as long as the manubrium', 'm', 'This is Hyrtl’s law.'],
]);
