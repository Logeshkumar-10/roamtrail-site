// The "Last updated" date of a page: the day its file was last committed, so nobody types it.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' }).trim();

const dayOf = (file: string): string => {
  if (!existsSync(file)) throw new Error(`No file to date: ${file}`);
  // A shallow clone would date every page to the newest commit.
  if (git('rev-parse', '--is-shallow-repository') === 'true') throw new Error('Page dates need the full git history.');
  const day = git('log', '-1', '--format=%cs', '--', file);
  return day || new Date().toISOString().slice(0, 10); // not committed yet: today
};

export const lastChanged = (file: string): string =>
  new Date(`${dayOf(file)}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// The day an address last changed, for the sitemap. Legal pages take their text from another repository, so they get none.
export function changedDay(path: string): string | undefined {
  if (/^\/(privacy|terms|delete-data)\/$/.test(path)) return undefined;
  const [area, id] = path.split('/').filter(Boolean);
  if (['docs', 'blog', 'videos'].includes(area)) {
    if (!id) return dayOf(`content/${area}`);
    // Posts and guides carry the date their text last changed.
    const text = readFileSync(`content/${area}/${id}.md`, 'utf8');
    const day = (text.match(/^updated: '(.+)'/m) ?? text.match(/^date: '(.+)'/m))![1];
    return new Date(`${day} UTC`).toISOString().slice(0, 10);
  }
  return dayOf(`src/pages/${area ?? 'index'}.astro`);
}
