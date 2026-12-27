import { sorter } from '../lib/ui';
export default (el: HTMLElement) => sorter(el, [["o", "Oblique light"], ["u", "Ultraviolet"], ["i", "Infrared"], ["e", "Electrostatic lifter"], ["m", "Metal detector"]], [
  ["Writing pressed into the next page of a pad", "o", "Light held low casts a shadow in each groove."],
  ["A dried stain on bedding that may fluoresce", "u", "The glow shows where to sample. It does not identify the stain."],
  ["Gunshot residue on a black coat", "i", "Many dark dyes reflect infrared, while the residue stays dark."],
  ["A dry dust footprint on a tiled floor", "e", "The charged film attracts the dust and keeps the pattern."],
  ["A cartridge case in tall grass", "m", "Brass is detected although it cannot be seen."],
]);
