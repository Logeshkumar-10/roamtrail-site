// Checks the built site. A problem fails the build. With --records it also writes
// docs/SITE_MAP.md and ASSETS.md from what was built.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const files = walk('dist').map((f) => f.replaceAll('\\', '/').slice(5));
const routeOf = (f) => '/' + f.replace(/index\.html$/, '');
const pages = new Map(files.filter((f) => f.endsWith('.html')).map((f) => [routeOf(f), readFileSync(join('dist', f), 'utf8')]).filter(([, html]) => !html.includes('http-equiv="refresh"'))); // a redirect is not a page
const problems = [];
const fail = (route, text) => problems.push(`${route}: ${text}`);

const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const one = (html, re) => decode(html.match(re)?.[1]?.replace(/<[^>]+>/g, '').trim() ?? '');
const hrefs = (html) => [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => decode(m[1]));
const internal = (route, href) => {
  const url = new URL(href, `https://roamtrail.in${route}`);
  return url.hostname === 'roamtrail.in' && url.protocol === 'https:' ? url : null;
};

const BLOG_FIRST = ['/', '/features/', '/overview/', '/how-it-works/', '/use-cases/'];
const info = new Map();
for (const [route, html] of pages) {
  const links = new Set();
  for (const href of hrefs(html)) {
    const url = internal(route, href);
    if (!url) continue;
    const target = url.pathname;
    if (pages.has(target)) {
      links.add(target);
      if (url.hash && !pages.get(target).includes(`id="${url.hash.slice(1)}"`)) fail(route, `no anchor ${href}`);
    } else if (!files.includes(target.slice(1))) fail(route, `broken link ${href}`);
  }
  for (const m of html.matchAll(/(?:src|srcset)="(\/[^"\s]+)"/g)) if (!existsSync(join('dist', m[1]))) fail(route, `missing file ${m[1]}`);

  for (const m of html.matchAll(/\s(?:src|srcset|poster)="([^"]*)"/g)) if (!/^(\/|https:\/\/)/.test(m[1])) fail(route, `file address does not start with / ${m[1]}`);

  const title = one(html, /<title>([\s\S]*?)<\/title>/);
  const description = one(html, /<meta name="description" content="([^"]*)"/);
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (!title) fail(route, 'no title');
  if (!description) fail(route, 'no description');
  // Search results cut longer text; very short text says too little.
  if (!html.includes('content="noindex"') && (title.length < 20 || title.length > 65)) fail(route, `title is ${title.length} characters: ${title}`);
  if (!html.includes('content="noindex"') && (description.length < 100 || description.length > 160)) fail(route, `description is ${description.length} characters`);
  if (h1 !== 1) fail(route, `${h1} H1 headings`);
  if (!html.includes('rel="canonical"')) fail(route, 'no canonical');
  for (const img of html.match(/<img\s[^>]*>/g) ?? []) if (!/\salt(=|\s|>)/.test(img)) fail(route, `image without alt ${img.slice(0, 80)}`);
  if (/[–—]/.test(text(html))) fail(route, 'em or en dash in text');
  const special = route === '/' || route === '/404.html';
  if (!special && !html.includes('aria-label="Breadcrumb"')) fail(route, 'no breadcrumb');
  const related = html.match(/<(aside|section)[^>]*data-related[\s\S]*?<\/\1>/)?.[0];
  if (!related || !hrefs(related).length) fail(route, 'no related links');
  // The main pages explain through the blog; the blog leads on to the guides. The top menu and footer sit outside <main>.
  if (BLOG_FIRST.includes(route) && hrefs(html.match(/<main[\s\S]*<\/main>/)[0]).some((h) => h.startsWith('/docs/'))) fail(route, 'links to Documentation: link to a blog post instead');
  info.set(route, { title, description, h1: one(html, /<h1[^>]*>([\s\S]*?)<\/h1>/), links, faq: [...html.matchAll(/<h[23][^>]*>([^<]*\?)<\/h[23]>/g)].map((m) => decode(m[1])) });
}

for (const key of ['title', 'description']) {
  const seen = new Map();
  for (const [route, i] of info) {
    if (seen.has(i[key])) fail(route, `same ${key} as ${seen.get(i[key])}`);
    seen.set(i[key], route);
  }
}

// Shared by link only: nothing links to these and they stay out of the sitemap.
const HIDDEN = ['/beta/'];

// Orphans and click depth from Home.
const depth = new Map([['/', 0]]);
for (const queue = ['/']; queue.length; ) {
  const at = queue.shift();
  for (const to of info.get(at).links) if (!depth.has(to)) (depth.set(to, depth.get(at) + 1), queue.push(to));
}
for (const route of pages.keys()) {
  if (route === '/404.html' || HIDDEN.includes(route)) continue;
  if (![...info].some(([from, i]) => from !== route && i.links.has(route))) fail(route, 'no page links here');
  if (!(depth.get(route) <= 3)) fail(route, `more than 3 clicks from Home (${depth.get(route)})`);
}

const sitemap = files.filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(join('dist', f), 'utf8')).join('');
for (const route of pages.keys()) if (route !== '/404.html' && !HIDDEN.includes(route) && !sitemap.includes(`<loc>https://roamtrail.in${route}</loc>`)) fail(route, 'not in the sitemap');
for (const route of ['/', '/privacy/', '/terms/', '/delete-data/', '/contact/']) if (!pages.has(route)) fail(route, 'fixed public address not built');

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`${problems.length} problems`);
  process.exit(1);
}
console.log(`Checked ${pages.size} pages: no problems.`);

if (process.argv.includes('--records')) {
  const routes = [...info.keys()].sort();
  const cell = (s) => String(s).replaceAll('|', '\\|');
  const parent = (r) => (r === '/' || r === '/404.html' ? '' : r.replace(/[^/]+\/$/, ''));
  const inbound = (r) => routes.filter((f) => f !== r && info.get(f).links.has(r));
  const some = (list) => (list.length > 6 ? `${list.slice(0, 6).join(', ')} and ${list.length - 6} more` : list.join(', '));
  const top = ['/overview/', '/resources/', '/support/', '/privacy/', '/about/', '/contact/', '/credits/'];
  writeFileSync('docs/SITE_MAP.md', `# Site map

Written by \`scripts/check-site.mjs --records\`. Do not edit by hand.

\`\`\`mermaid
graph TD
${top.map((r) => `  home["/"] --> ${r.replaceAll(/\W/g, '') || 'x'}["${r}"]`).join('\n')}
  resources --> docs["/docs/ and the guides"]
\`\`\`

| Page | Parent | Clicks from Home | Linked from | Links to |
| --- | --- | --- | --- | --- |
${routes.map((r) => `| ${r} | ${parent(r)} | ${depth.get(r) ?? ''} | ${some(inbound(r))} | ${some([...info.get(r).links])} |`).join('\n')}
`);

  const sources = [
    [/screens\//, 'App screenshot with sample data'],
    [/images\/thumbs\//, 'Smaller copy of a blog cover or video thumbnail'],
    [/images\/docs\//, 'Guide picture with sample data'],
    [/logeshkumar/, "Owner's photograph, backdrop removed, used with permission"],
    [/social\//, 'Link preview made from a sample data screenshot'],
    [/images\/blog\//, 'Blog cover made from a sample data screenshot'],
    [/assets\/video\//, 'RoamTrail animation with sample data, music-free web version'],
    [/icons\//, 'RoamTrail logo'],
    [/google-play-badge/, 'Official Google Play badge by Google, cropped to its edge'],
  ];
  const html = [...pages.values()].join('\n');
  const assets = walk('public/assets').map((f) => f.replaceAll('\\', '/').slice(6)).map((path) => {
    const used = routes.filter((r) => pages.get(r).includes(path));
    const alt = html.match(new RegExp(`<img[^>]*src="${path.replace(/-dark\./, '-light.')}"[^>]*alt="([^"]*)"`))?.[1] ?? '';
    return { path, used, alt, source: sources.find(([re]) => re.test(path))?.[1] ?? 'TODO' };
  });
  writeFileSync('ASSETS.md', `# Assets and page search record

Written by \`scripts/check-site.mjs --records\`. Do not edit by hand.
All files are RoamTrail's own, all rights reserved, except the Google Play badge. Fonts: Inter and Plus Jakarta Sans, SIL OFL 1.1, from the Fontsource packages. Map data in screenshots © OpenStreetMap contributors, tiles © OpenMapTiles.

## Files

| File | Used on | Alt text | Source | Size (KB) |
| --- | --- | --- | --- | --- |
${assets.map((a) => `| ${a.path} | ${some(a.used) || 'not used'} | ${cell(a.alt)} | ${a.source} | ${Math.ceil(statSync('public' + a.path).size / 1024)} |`).join('\n')}

## Pages

The primary keyword and target question of each page are in docs/KEYWORDS.md.

| Page | Title | Description | H1 | Question headings |
| --- | --- | --- | --- | --- |
${routes.map((r) => { const i = info.get(r); return `| ${r} | ${cell(i.title)} | ${cell(i.description)} | ${cell(i.h1)} | ${cell(i.faq.join(' / '))} |`; }).join('\n')}
`);
  const unused = assets.filter((a) => !a.used.length).map((a) => a.path);
  console.log(`Records written. Unused files: ${unused.length ? unused.join(', ') : 'none'}`);
}
