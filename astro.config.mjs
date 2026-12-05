// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://adrian-portfolio-2026.netlify.app',
  integrations: [sitemap()],
});
