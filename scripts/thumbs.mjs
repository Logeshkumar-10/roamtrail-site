// Makes the small pictures shown on the Blog and Videos lists. Run after adding or changing a cover or a video thumbnail.
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import sharp from 'sharp';

mkdirSync('public/assets/images/thumbs', { recursive: true });
for (const [kind, key] of [['blog', 'cover'], ['videos', 'thumbnail']])
  for (const file of readdirSync(`content/${kind}`)) {
    const text = readFileSync(`content/${kind}/${file}`, 'utf8');
    const source = text.match(new RegExp(`^${key}: (\\S+)`, 'm'))[1];
    // Shorts are upright and shown in narrow columns.
    await sharp(`public${source}`).resize({ width: /^short: true/m.test(text) ? 400 : 720 }).webp({ quality: 78 }).toFile(`public/assets/images/thumbs/${kind}-${basename(file, '.md')}.webp`);
  }
