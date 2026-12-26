import news from '../data/news.json';
import rawPicks from '../data/picks.json';
import { today } from './dates';
import { topicsOf } from './topics';

type Pick = { title: string; url: string; source: string; date: string; text?: string; topics?: string[]; pinned?: boolean };
export type News = Pick & { topics: string[] };

/** Hand-picked news from the admin panel plus the automatic headlines, newest first. Picks with a later date wait until that day. */
export function getNews(): News[] {
  const now = today(), picks = (rawPicks as Pick[]).filter((p) => p.date.slice(0, 10) <= now), mine = new Set(picks.map((p) => p.url));
  return [...picks, ...(news.items as Pick[]).filter((n) => !mine.has(n.url))]
    .map((n) => ({ ...n, topics: n.topics?.length ? n.topics : topicsOf(n.title) }))
    .sort((a, b) => b.date.slice(0, 10).localeCompare(a.date.slice(0, 10)));
}
