import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { today } from './lib/dates';

const docs = docsLoader();
// A note with a later publish date is left out of the build. The daily build adds it on that day.
const loader = { ...docs, load: async (ctx: any) => {
  await docs.load(ctx);
  for (const [id, e] of ctx.store.entries()) if (e.data.publishDate && new Date(e.data.publishDate).toISOString().slice(0, 10) > today()) ctx.store.delete(id);
} };

export const collections = {
  docs: defineCollection({ loader, schema: docsSchema({ extend: z.object({ publishDate: z.coerce.date().optional(), pinned: z.boolean().optional(), topics: z.array(z.string()).optional() }) }) }),
};
