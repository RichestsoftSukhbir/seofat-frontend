// Pictures made with Google Flow or ChatGPT -> AVIF for the site. Every name with its shape and prompt is in scripts/made-photos.txt.
// node scripts/made-photo.mjs <folder with pictures> [flow]      `flow`: cuts off the edge where Google Flow puts its sign
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

/** Shape in the list -> width on the site. */
const widths = { '16:9': 1536, '4:3': 1200, '3:4': 860, '9:16': 640, 'white 4:3': 1200 };
const lines = readFileSync(join(import.meta.dirname, 'made-photos.txt'), 'utf8').split('\n').filter((line) => line.split('|').length === 5);
const list = Object.fromEntries(lines.map((line) => line.split('|')).map(([folder, name, shape, opening]) => [name, { folder, shape, opening }]));

const [folder, flow] = process.argv.slice(2);
if (!folder) throw new Error('Use: node scripts/made-photo.mjs folder');
for (const file of readdirSync(folder).filter((name) => /\.(png|jpe?g)$/.test(name))) {
  const { name } = parse(file);
  const photo = list[name];
  if (!photo) continue;
  const out = join(import.meta.dirname, '../public/assets/images', photo.folder, name);
  // Already done.
  if (existsSync(`${out}.avif`) && statSync(`${out}.avif`).mtimeMs > statSync(join(folder, file)).mtimeMs) continue;
  const { width, height } = await sharp(join(folder, file)).metadata();
  const area = !flow ? { width, height } : width > height ? { width: Math.round(width * 0.875), height } : { width, height: Math.round(height * 0.83) };
  const cut = await sharp(join(folder, file)).extract({ left: 0, top: 0, ...area }).toBuffer();
  let image = sharp(cut).resize({ width: widths[photo.shape], withoutEnlargement: true });
  // Objects for the banner `thing` stand on pure white.
  if (photo.shape.startsWith('white')) image = image.linear(1.08, -4);
  const { size } = await image.avif({ quality: 52 }).toFile(`${out}.avif`);
  // Openings also need a small file for phones.
  if (photo.opening) await sharp(cut).resize({ height: 820 }).avif({ quality: 42 }).toFile(`${out}-small.avif`);
  console.log(name, Math.round(size / 1024), 'KB');
}
