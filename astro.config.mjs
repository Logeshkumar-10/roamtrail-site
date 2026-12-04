import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://roamtrail.in',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/beta/') })],
  devToolbar: { enabled: false },
});
