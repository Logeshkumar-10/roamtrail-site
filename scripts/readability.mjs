// Reading ease of the built pages (Flesch). Higher is easier; 60 and above is plain English.
// The syllable count is an estimate, so read the score as a guide, not a measurement.
import { readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const syllables = (w) => Math.max(1, (w.toLowerCase().replace(/e$/, '').match(/[aeiouy]+/g) ?? []).length);
const rows = walk('dist').filter((f) => f.endsWith('.html')).map((file) => {
  const main = readFileSync(file, 'utf8').match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  const blocks = [...main.replace(/<(script|style|nav|aside|table|pre|code|label)[\s\S]*?<\/\1>/g, '').matchAll(/<(p|li|dd)[\s>][\s\S]*?<\/\1>/g)]
    .map((m) => m[0].replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&\w+;/g, ' ').trim())
    .filter((t) => t.split(/\s+/).length > 3);
  const sentences = blocks.flatMap((b) => b.split(/(?<=[.!?:])\s+/)).filter(Boolean);
  const words = sentences.flatMap((s) => s.match(/[A-Za-z][A-Za-z'’-]*/g) ?? []);
  const syl = words.reduce((n, w) => n + syllables(w), 0);
  const perSentence = words.length / sentences.length;
  const long = sentences.filter((s) => s.split(/\s+/).length > 25).length;
  return {
    page: '/' + file.split(sep).slice(1).join('/').replace(/index\.html$/, ''),
    ease: Math.round(206.835 - 1.015 * perSentence - 84.6 * (syl / words.length)),
    grade: +(0.39 * perSentence + 11.8 * (syl / words.length) - 15.59).toFixed(1),
    long,
    sentences: process.argv.includes('--long') ? sentences.filter((s) => s.split(/\s+/).length > 25) : [],
  };
});
rows.sort((a, b) => a.ease - b.ease);
for (const r of rows) {
  console.log(`${String(r.ease).padStart(3)}  grade ${String(r.grade).padStart(4)}  long ${r.long}  ${r.page}`);
  for (const s of r.sentences) console.log(`       ${s}`);
}
