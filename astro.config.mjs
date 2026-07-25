// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// IMPORTANT: change `site` to your real production domain before deploying.
// It is used for canonical URLs, Open Graph URLs, JSON-LD and the XML sitemap.
export default defineConfig({
  site: 'https://www.hyderabadpropertyadvisors.in',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
