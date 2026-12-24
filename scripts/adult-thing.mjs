// Photos of one object for the call to action `thing`: the background gets white, so it disappears on the color of the card (mix-blend-multiply).
// node scripts/adult-thing.mjs <file> <new-name> <width> <height> [...]
// In use, all from burst.shopify.com (free for business use): see scripts/adult-photos.md
import { join } from 'node:path';
import sharp from 'sharp';

const list = process.argv.slice(2);
if (!list.length || list.length % 4) throw new Error('Use: node scripts/adult-thing.mjs photo.jpg new-name 1200 900');
for (let i = 0; i < list.length; i += 4) {
  const [source, name, width, height] = list.slice(i, i + 4);
  const { data, info } = await sharp(source).resize(+width, +height, { fit: 'cover' }).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  // The background is the usual color around the edge.
  const edge = [[], [], []];
  for (let y = 0; y < info.height; y += 4)
    for (let x = 0; x < info.width; x += 4)
      if (x < 40 || y < 40 || x > info.width - 40 || y > info.height - 40) for (let c = 0; c < 3; c++) edge[c].push(data[(y * info.width + x) * info.channels + c]);
  const white = edge.map((values) => values.sort((a, b) => a - b)[Math.floor(values.length * 0.4)]);
  for (let p = 0; p < data.length; p++) data[p] = Math.min(255, (data[p] / white[p % 3]) * 262);
  const { size } = await sharp(data, { raw: info }).avif({ quality: 55 }).toFile(join(import.meta.dirname, '../public/assets/images/adult', `${name}.avif`));
  console.log(name, Math.round(size / 1024), 'KB');
}
