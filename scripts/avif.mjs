// Turns pictures into AVIF: node scripts/avif.mjs <quality> <folder in public/assets/images> <file> [file ...]
import { mkdir, stat } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import sharp from 'sharp';

const [quality, folder, ...files] = process.argv.slice(2);
if (!files.length) throw new Error('Use: node scripts/avif.mjs 60 services local.png');
const target = join(import.meta.dirname, '../public/assets/images', folder);
await mkdir(target, { recursive: true });
await Promise.all(
  files.map(async (file) => {
    const out = join(target, `${basename(file, extname(file))}.avif`);
    await sharp(file).resize({ width: 2688, withoutEnlargement: true }).avif({ quality: Number(quality), effort: 5 }).toFile(out);
    console.log(out.split('/public')[1], Math.round((await stat(file)).size / 1024), '->', Math.round((await stat(out)).size / 1024), 'KB');
  }),
);
