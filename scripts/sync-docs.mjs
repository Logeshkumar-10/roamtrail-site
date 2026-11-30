// Copies the user guides into content/docs, with only the images they use.
// Usage: node scripts/sync-docs.mjs <folder with the guide .md files and images/>
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const from = process.argv[2];
if (!from) throw new Error('Give the folder that holds the guides.');
const skip = new Set(['CONTENT.md']);
const images = new Set();
for (const dir of ['content/docs', 'public/assets/images/docs']) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}
for (const file of readdirSync(from).filter((f) => f.endsWith('.md') && !skip.has(f))) {
  const text = readFileSync(join(from, file), 'utf8')
    .replace(/\r\n/g, '\n')
    .replace(/<!--[\s\S]*?-->\n?/g, '') // internal notes never go public
    .replace(/\n---\n\n(?=[^\n]*(All guides|Next:))[\s\S]*$/, '\n') // the site draws its own previous and next
    .replace(/(["(])images\/([a-z0-9-]+\.webp)/g, (_, q, name) => {
      images.add(name);
      return `${q}/assets/images/docs/${name}`;
    })
    // On the site the contact is the Contact page, not the releases page.
    .replace(/the contact on the \[releases page\]\([^)]*#contact\)/g, 'the email on the [Contact page](/contact/)')
    .replace(/https:\/\/github\.com\/Logeshkumar-10\/roamtrail-releases#contact/g, '/contact/')
    .replace(/https:\/\/roamtrail\.in\//g, '/')
    // Dark pictures show only when the visitor picks dark on the site.
    .replaceAll('<source media="(prefers-color-scheme: dark)"', '<source media="not all" data-dark')
    // A scrolling wrapper keeps wide tables usable without changing their meaning.
    .replace(/(^\|.*\|\n)+/gm, (table) => `<div class="tablewrap" role="region" aria-label="Table" tabindex="0">\n\n${table}\n</div>\n`)
    .replace(/\]\(README\.md\)/g, '](/docs/)')
    .replace(/\]\(([a-z-]+)\.md(#[a-z0-9-]+)?\)/g, (_, name, hash = '') => `](/docs/${name}/${hash})`);
  writeFileSync(join('content/docs', file === 'README.md' ? 'index.md' : file), text);
}
for (const name of images) cpSync(join(from, 'images', name), join('public/assets/images/docs', name));
console.log(`${readdirSync('content/docs').length} guides, ${images.size} images`);
