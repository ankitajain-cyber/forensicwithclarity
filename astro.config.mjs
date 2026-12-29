import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The deploy workflow sets SITE_URL, BASE_PATH and GITHUB_REPOSITORY, so the
// site works at both name.github.io and user.github.io/repository.
const repo = process.env.GITHUB_REPOSITORY || 'ankitajain-cyber/forensicwithclarity';
const repoUrl = `https://github.com/${repo}`;

// The posting panel is for the owner. It opens only on their own computer, with `npm run dev`, and is never part of the published site.
const ownerPanel = { name: 'owner-panel', hooks: { 'astro:config:setup': ({ command, injectRoute }) => { if (command === 'dev') injectRoute({ pattern: '/admin', entrypoint: './src/admin/admin.astro' }); } } };

export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  vite: { define: { 'import.meta.env.PUBLIC_REPO_URL': JSON.stringify(repoUrl) } },
  integrations: [
    ownerPanel,
    starlight({
      title: 'Forensic with Clarity',
      description: 'Free, open-source forensic science notes, exam information, news and practice.',
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/anek-latin/standard.css', './src/styles/base.css', './src/styles/note.css', './src/styles/parts.css', './src/styles/figs.css', './src/styles/print.css'],
      logo: { src: './src/assets/mark.svg', alt: '' },
      components: { Header: './src/components/Header.astro', PageTitle: './src/components/PageTitle.astro', Footer: './src/components/Footer.astro', MarkdownContent: './src/components/MarkdownContent.astro' },
      routeMiddleware: './src/route.ts',
      social: [
        { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/forensicwithclarity/' },
      ],
      lastUpdated: true,
      sidebar: [
        // New notes and subject folders appear here by themselves.
        { label: 'Notes', items: [{ autogenerate: { directory: 'notes' } }] },
        { label: 'CUET PG course', slug: 'cuet-pg', attrs: { class: 'fwc-page' } },
        { label: 'CUET PG test', slug: 'cuet-pg/test', attrs: { class: 'fwc-page' } },
        { label: 'CUET PG past papers', slug: 'cuet-pg/past-papers', attrs: { class: 'fwc-page' } },
        { label: 'Case files', slug: 'cases', attrs: { class: 'fwc-page' } },
        { label: 'Lab', slug: 'lab', attrs: { class: 'fwc-page' } },
        { label: 'News', slug: 'news', attrs: { class: 'fwc-page' } },
        { label: 'Exams', slug: 'exams', attrs: { class: 'fwc-page' } },
        { label: 'Question of the day', slug: 'daily', attrs: { class: 'fwc-page' } },
        { label: 'Revision cards', slug: 'revise', attrs: { class: 'fwc-page' } },
        { label: 'Quiz', slug: 'practice', attrs: { class: 'fwc-page' } },
        { label: 'Careers', slug: 'careers', attrs: { class: 'fwc-page' } },
        { label: 'Contribute', slug: 'contribute', attrs: { class: 'fwc-page' } },
        { label: 'Explore', slug: 'explore', attrs: { class: 'fwc-page' } },
        { label: 'My desk', slug: 'desk', attrs: { class: 'fwc-page' } },
        { label: 'Facts', slug: 'facts', attrs: { class: 'fwc-page' } },
        { label: 'Glossary', slug: 'glossary', attrs: { class: 'fwc-page' } },
        { label: 'Contact', slug: 'contact', attrs: { class: 'fwc-page' } },
        { label: 'Policies', slug: 'policies', attrs: { class: 'fwc-page' } },
        { label: 'About', slug: 'about', attrs: { class: 'fwc-page' } },
      ],
    }),
  ],
});
