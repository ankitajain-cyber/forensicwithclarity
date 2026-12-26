import topics from '../data/topics.json';

// Short words must match whole ("gun", "guns"). Longer ones match the start of a word ("investigat" finds "investigation").
const esc = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const find = (words: string[]) => new RegExp(words.map((w) => `(?<![a-z0-9])${esc(w.trim())}${w.trim().length <= 4 ? 's?(?![a-z0-9])' : ''}`).join('|'), 'i');
export const TOPICS: [string, string, RegExp][] = topics.map((t) => [t.id, t.name, find(t.words)]);
export const topicsOf = (s: string) => TOPICS.filter(([, , re]) => re.test(s)).map(([id]) => id);
export const label = (id: string) => TOPICS.find(([t]) => t === id)?.[1] ?? id;
