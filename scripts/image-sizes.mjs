// After the build: gives every local picture its width and height, so text does not jump while pictures load.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

let done = 0;
for (const file of readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const path = join('dist', file);
  const html = readFileSync(path, 'utf8');
  let out = html;
  for (const [tag, src] of html.matchAll(/<img\s[^>]*?src="(\/[^"]+)"[^>]*>/g)) {
    if (/\sheight=/.test(tag) || !existsSync(join('dist', src))) continue;
    const { width, height } = await sharp(join('dist', src)).metadata();
    const lazy = /\sloading=/.test(tag) ? '' : ' loading="lazy"';
    out = out.replace(tag, tag.replace(/\swidth="[^"]*"/, '').replace('<img', `<img width="${width}" height="${height}"${lazy}`));
    done++;
  }
  if (out !== html) writeFileSync(path, out);
}
console.log(`Sized ${done} pictures.`);
