import { BENCHES, CASE, INSTRUMENTS } from './benches';
import { getNews } from './news';
import { exams } from './exams';
import jobs from '../data/jobs.json';
import facts from '../data/facts.json';
import cases from '../data/cases.json';
import files from '../data/evidence-files.json';
import glossary from '../data/glossary.json';
import { base, getSubjects } from './notes';
import { topicsOf } from './topics';

export type Item = { type: string; title: string; text: string; url: string; date?: string; topics: string[] };
export const TYPES: Record<string, string> = { note: 'Notes', lab: 'Lab', case: 'Cases', news: 'News', exam: 'Exams', job: 'Jobs', fact: 'Facts', term: 'Glossary' };
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function getItems(): Promise<Item[]> {
  const notes = (await getSubjects()).flatMap((s) => s.notes.map((n) => ({ type: 'note', title: n.title, text: n.text ?? '', url: `${base}${n.id}/`, topics: n.topics.length ? n.topics : [...new Set([...(s.slug === 'forensic-medicine' ? ['medicine'] : s.slug === 'forensic-biology' ? ['dna'] : []), ...topicsOf(`${n.title} ${n.text}`)])] })));
  return [
    ...notes,
    ...[CASE, ...INSTRUMENTS, ...BENCHES].map((b) => ({ type: 'lab', title: b.name, text: b.text, url: `${base}lab/${b.id}/`, topics: b.topics })),
    ...cases.map((c) => ({ type: 'case', title: c.title, text: c.hook, url: `${base}cases/${c.slug}/`, topics: topicsOf(`${c.title} ${c.hook} ${c.steps.map((s) => s.clue + s.why).join(' ')}`) })),
    ...files.map((c) => ({ type: 'case', title: c.title, text: `${c.skills}. ${c.level}. ${c.hook}`, url: `${base}cases/${c.slug}/`, topics: c.topics?.length ? c.topics : topicsOf(`${c.title} ${c.skills} ${c.scenario}`) })),
    ...exams.map((e) => ({ type: 'exam', title: e.name, text: e.status, url: `${base}exams/#${e.id}`, topics: [] })),
    ...jobs.map((j) => ({ type: 'job', title: j.title, text: `${j.org}, ${j.posts}`, url: `${base}careers/#recent`, date: j.closes, topics: ['labs'] })),
    ...getNews().map((n) => ({ type: 'news', title: n.title, text: n.text ? `${n.source}. ${n.text}` : n.source, url: n.url, date: n.date.slice(0, 10), topics: n.topics })),
    ...facts.map((f, i) => ({ type: 'fact', title: f.t, text: '', url: `${base}facts/#fact-${i + 1}`, topics: topicsOf(f.t) })),
    ...glossary.map((g) => ({ type: 'term', title: g.term, text: g.text, url: `${base}glossary/#${slug(g.term)}`, topics: topicsOf(`${g.term} ${g.text}`) })),
  ];
}
