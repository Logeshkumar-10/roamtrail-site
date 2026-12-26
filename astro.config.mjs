import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { changedDay } from './src/data/updated.ts';

export default defineConfig({
  site: 'https://roamtrail.in',
  trailingSlash: 'always',
  // Links to the old Download page are out in posts, videos and search results.
  redirects: { '/download/': '/docs/install-and-update/' },
  integrations: [sitemap({
    filter: (page) => !page.endsWith('/beta/'),
    serialize: (item) => ({ ...item, lastmod: changedDay(new URL(item.url).pathname) }),
  })],
  devToolbar: { enabled: false },
});
