import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nloureiro.com',
  trailingSlash: 'never',
  // Astro 7 defaults to 'jsx', which drops spaces between inline elements
  compressHTML: true,
  build: {
    format: 'file',
  },
  integrations: [sitemap()],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
        },
      },
    },
  },
});
