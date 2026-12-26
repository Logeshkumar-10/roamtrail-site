import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://roamtrail.in',
  trailingSlash: 'always',
  // Links to the old Download page are out in posts, videos and search results.
  redirects: { '/download/': '/docs/install-and-update/' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/beta/') })],
  devToolbar: { enabled: false },
});
