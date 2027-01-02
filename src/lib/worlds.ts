import subjects from '../data/subjects.json';
import { base, getSubjects } from './notes';

/** Each subject has its own look. "room" is the look of every page outside a subject. */
export type World = 'room' | 'medicine' | 'biology' | 'cctv' | 'lips' | 'glass' | 'scope' | 'mass' | 'flame' | 'field' | 'force' | 'diary' | 'plan' | 'road' | 'prints' | 'deed' | 'earth' | 'film' | 'jars' | 'gazette' | 'strand' | 'leaf' | 'gel' | 'ink' | 'prism' | 'tank' | 'parade' | 'chart' | 'breath' | 'levels' | 'chain' | 'elements' | 'cradle' | 'fringes' | 'eyepiece' | 'course';
export const worldOf = (name: string): World => {
  const art = subjects.find((s) => s.name === name)?.art;
  return art === 'medicine' || art === 'biology' || art === 'cctv' || art === 'lips' || art === 'glass' || art === 'scope' || art === 'mass' || art === 'flame' || art === 'field' || art === 'force' || art === 'diary' || art === 'plan' || art === 'road' || art === 'prints' || art === 'deed' || art === 'earth' || art === 'film' || art === 'jars' || art === 'gazette' || art === 'strand' || art === 'leaf' || art === 'gel' || art === 'ink' || art === 'prism' || art === 'tank' || art === 'parade' || art === 'chart' || art === 'breath' || art === 'levels' || art === 'chain' || art === 'elements' || art === 'cradle' || art === 'fringes' || art === 'eyepiece' ? art : 'room';
};
export async function worldAt(pathname: string): Promise<World> {
  const [a, slug] = pathname.slice(base.length).split('/');
  if (a === 'cuet-pg') return 'course';
  if (a !== 'notes' || !slug) return 'room';
  const s = (await getSubjects()).find((x) => x.slug === slug);
  return s ? worldOf(s.name) : 'room';
}
