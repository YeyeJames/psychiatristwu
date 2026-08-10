import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.drwu-mindcare.com',
  integrations: [sitemap()],
  compressHTML: true,
});
