// Cuts the black figure out of public/assets/images/cases/pearl-shadow.avif, so it can stand on any color: node scripts/adult-shadow.mjs
import { join } from 'node:path';
import sharp from 'sharp';

const images = join(import.meta.dirname, '../public/assets/images');
const { data, info } = await sharp(join(images, 'cases/pearl-shadow.avif')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 4);
for (let p = 0; p < info.width * info.height; p++) {
  const light = Math.max(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]);
  out.set([18, 8, 18, Math.round(255 * Math.min(1, Math.max(0, (88 - light) / 50)))], p * 4);
}
const file = join(images, 'adult/pearl-lady.avif');
await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } }).avif({ quality: 60 }).toFile(file);
console.log(file, await sharp(file).metadata().then(({ width, height }) => `${width}x${height}`));
