// True once a content folder holds something, without loading an empty collection.
import { existsSync, readdirSync } from 'node:fs';

export const has = (name: 'blog' | 'videos') =>
  existsSync(`content/${name}`) && readdirSync(`content/${name}`).some((f) => f.endsWith('.md'));
