// Legal pages use the exact text of the public releases repository, so the two cannot drift.
import { readFileSync } from 'node:fs';
import { marked } from 'marked';

const base = 'https://raw.githubusercontent.com/Logeshkumar-10/roamtrail-releases/main/';

export async function legal(file: 'PRIVACY' | 'TERMS' | 'DELETE-DATA'): Promise<string> {
  const res = await fetch(`${base}${file}.md`);
  let text: string;
  if (res.ok) {
    text = await res.text();
  } else {
    // Local copy until the file is published. A deploy must never use it.
    if (process.env.CI) throw new Error(`${file}.md is not on the releases repository yet.`);
    console.warn(`LOCAL COPY used for ${file}.md (not published yet)`);
    text = readFileSync(`content/legal/${file}.md`, 'utf8');
  }
  const body = text
    .replace(/\r\n/g, '\n')
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace(/^# .*\n/, '') // the page supplies the one H1
    // Link targets only: the words stay as published.
    .replace(/\]\(README\.md#contact\)/g, '](/contact/)')
    .replace(/\]\(PRIVACY\.md\)/g, '](/privacy/)')
    .replace(/\]\(TERMS\.md\)/g, '](/terms/)')
    .replace(/\]\(DELETE-DATA\.md\)/g, '](/delete-data/)');
  return marked
    .parse(body, { async: false })
    .replace(/<table>/g, '<div class="tablewrap" role="region" aria-label="Table" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');
}
