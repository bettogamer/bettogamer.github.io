import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { withSamplePosts } from './src/data/sample-posts.ts';

export default defineConfig({
  site: 'https://bettogamer.github.io',
  outDir: withSamplePosts ? './dist-sample' : './dist',
  // The posts go through this folder. By default it is in `node_modules/`, which a copy of the site may share:
  // two builds at once would read the posts of each other.
  cacheDir: withSamplePosts ? './.astro/sample-cache' : './.astro/cache',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  server: { port: Number(process.env.SITE_PORT || 43210) },
  vite: { plugins: [tailwindcss()] },
});
