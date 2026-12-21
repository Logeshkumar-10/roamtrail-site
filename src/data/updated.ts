// The "Last updated" date of a page: the day its file was last committed, so nobody types it.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' }).trim();

export function lastChanged(file: string): string {
  if (!existsSync(file)) throw new Error(`No file to date: ${file}`);
  // A shallow clone would date every page to the newest commit.
  if (git('rev-parse', '--is-shallow-repository') === 'true') throw new Error('Page dates need the full git history.');
  const day = git('log', '-1', '--format=%cs', '--', file);
  const date = day ? new Date(`${day}T00:00:00Z`) : new Date(); // not committed yet: today
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
