import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The deploy workflow sets SITE_URL, BASE_PATH and GITHUB_REPOSITORY, so the
// site works at both name.github.io and user.github.io/repository.
const repo = process.env.GITHUB_REPOSITORY || 'ankitajain-cyber/forensicwithclarity';
const repoUrl = `https://github.com/${repo}`;

export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  vite: { define: { 'import.meta.env.PUBLIC_REPO_URL': JSON.stringify(repoUrl) } },
  integrations: [
    starlight({
      title: 'Forensic with Clarity',
      description: 'Free, open-source forensic science notes, exam information, news and practice.',
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/playfair-display', './src/styles/custom.css'],
      social: [
        { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/forensicwithclarity/' },
        { icon: 'github', label: 'GitHub', href: repoUrl },
      ],
      editLink: { baseUrl: `${repoUrl}/edit/main/` },
      lastUpdated: true,
      sidebar: [
        // New notes and subject folders appear here by themselves.
        { label: 'Notes', items: [{ autogenerate: { directory: 'notes' } }] },
        { label: 'News', slug: 'news' },
        { label: 'Exams', slug: 'exams' },
        { label: 'Practice', slug: 'practice' },
        { label: 'Careers', slug: 'careers' },
        { label: 'Contribute', slug: 'contribute' },
        { label: 'About', slug: 'about' },
      ],
    }),
  ],
});
