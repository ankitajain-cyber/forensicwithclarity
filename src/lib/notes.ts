import { getCollection } from 'astro:content';
import subjects from '../data/subjects.json';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const minutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 180));

type Info = { text: string; art: string };

/** Every folder inside docs/notes is a subject. New folders appear by themselves. */
export async function getSubjects() {
  const all = await getCollection('docs', (e) => !e.data.draft && e.id.split('/').length === 3 && e.id.startsWith('notes/'));
  const map = new Map<string, { slug: string; name: string; info: Info; notes: { id: string; title: string; text?: string; min: number; order: number; pinned: boolean; topics: string[] }[] }>();
  for (const e of all) {
    const slug = e.id.split('/')[1];
    const name = e.filePath!.split('/').at(-2)!;
    const info = subjects.find((s) => s.name === name) ?? { text: `Notes on ${name}.`, art: 'print' };
    if (!map.has(slug)) map.set(slug, { slug, name, info, notes: [] });
    map.get(slug)!.notes.push({ id: e.id, title: e.data.title, text: e.data.description, min: minutes(e.body), order: Number(e.data.sidebar?.order ?? 999), pinned: !!e.data.pinned, topics: e.data.topics ?? [] });
  }
  const list = [...map.values()].sort((a, b) => b.notes.length - a.notes.length || a.name.localeCompare(b.name));
  list.forEach((s) => s.notes.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title)));
  return list;
}
