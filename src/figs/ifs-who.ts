import { pairs } from '../lib/games';
const A: [string, string][] = [['Mathieu Orfila', 'Toxicology'], ['Oscar Amoedo', 'Odontology'], ['Thomas Dwight', 'Anthropology'], ['Alphonse Bertillon', 'Anthropometry'], ['Calvin Goddard', 'Ballistics'], ['Albert Osborn', 'Questioned documents'], ['Rudolf Virchow', 'Pathology'], ['Alec Jeffreys', 'DNA']];
export default (el: HTMLElement) => pairs(el, A);
