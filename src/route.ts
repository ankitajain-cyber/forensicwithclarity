import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import site from './data/site.json';

/** Every page uses the site's own index and reading bar in place of the sidebar and contents column. */
export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute, { head, entry } = route, id = entry.id.split('/');
  route.hasSidebar = false;
  route.toc = undefined;
  // A note is named with its subject in search results, so that no two pages share a title.
  if (id[0] === 'notes' && id.length === 3) {
    const subject = entry.filePath.split('/').at(-2);
    const title = head.find((h) => h.tag === 'title');
    if (title && subject) title.content = `${entry.data.title} | ${subject}`;
  }
  const meta = (attrs: Record<string, string>) => head.push({ tag: 'meta', attrs }), base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const picture = new URL(`${base}${id[0] === 'cuet-pg' ? 'share-cuet' : 'share'}.png`, context.site).href;
  meta({ property: 'og:image', content: picture }); meta({ property: 'og:image:width', content: '1200' }); meta({ property: 'og:image:height', content: '630' });
  meta({ property: 'og:image:alt', content: id[0] === 'cuet-pg' ? 'CUET PG Forensic Science: course, past papers and timed tests' : 'Forensic with Clarity: notes, cases and a virtual lab' });
  meta({ name: 'twitter:image', content: picture });
  if (site.googleVerification) meta({ name: 'google-site-verification', content: site.googleVerification });
  if (site.bingVerification) meta({ name: 'msvalidate.01', content: site.bingVerification });
});
