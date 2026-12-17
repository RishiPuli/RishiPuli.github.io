import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://rishipuli.github.io',
  base: '/',
  output: 'static',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/resume-print'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
