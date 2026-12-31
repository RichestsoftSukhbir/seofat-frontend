// Pictures made with ChatGPT -> AVIF for the site. Every name with its shape and prompt is in scripts/made-photos.txt.
// node scripts/made-photo.mjs <folder with pictures>
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

/** Shape in the list -> width on the site. */
const widths = { '16:9': 1536, wide: 1900, '4:3': 1200, '3:4': 860, '9:16': 640, 'white 4:3': 1200 };
const lines = readFileSync(join(import.meta.dirname, 'made-photos.txt'), 'utf8').split('\n').filter((line) => line.split('|').length === 5);
const list = Object.fromEntries(lines.map((line) => line.split('|')).map(([folder, name, shape, opening]) => [name, { folder, shape, opening }]));

const [folder] = process.argv.slice(2);
if (!folder) throw new Error('Use: node scripts/made-photo.mjs folder');
for (const file of readdirSync(folder).filter((name) => /\.(png|jpe?g)$/.test(name))) {
  const { name } = parse(file);
  const photo = list[name];
  if (!photo) continue;
  const out = join(import.meta.dirname, '../public/assets/images', photo.folder, name);
  // Already done.
  if (existsSync(`${out}.avif`) && statSync(`${out}.avif`).mtimeMs > statSync(join(folder, file)).mtimeMs) continue;
  const cut = join(folder, file);
  let image = sharp(cut).resize({ width: photo.folder === 'footer' ? 720 : widths[photo.shape], withoutEnlargement: true });
  // Wide openings: the empty wall on the left grows, so that big screens show the whole picture.
  if (photo.shape === 'wide') {
    const { width, height } = await sharp(cut).metadata();
    image = sharp(await sharp(cut).extend({ left: Math.round(height * 1.92 - width), extendWith: 'mirror' }).toBuffer()).resize({ width: widths.wide });
  }
  // Objects for the banner `thing` stand on pure white.
  if (photo.shape.startsWith('white')) image = image.linear(1.08, -4);
  const { size } = await image.avif({ quality: 52 }).toFile(`${out}.avif`);
  // Openings also need a small file for phones.
  if (photo.opening) await sharp(cut).resize({ height: 820 }).avif({ quality: 42 }).toFile(`${out}-small.avif`);
  console.log(name, Math.round(size / 1024), 'KB');
}
