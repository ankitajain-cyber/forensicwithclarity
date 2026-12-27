import { line } from '../lib/games';
const A: [number, string][] = [[1247, 'Song Ci writes The Washing Away of Wrongs'], [1686, 'Malpighi describes fingerprint ridges'], [1814, 'Orfila publishes his book on poisons'], [1836, 'Marsh publishes his test for arsenic'], [1879, 'Bertillon develops anthropometry'], [1892, 'Galton publishes Finger Prints'], [1910, 'Locard opens a laboratory in Lyon'], [1984, 'Jeffreys develops DNA fingerprinting']];
export default (el: HTMLElement) => line(el, A);
