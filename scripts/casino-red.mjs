// Gives photos the red light of the casino pages, so photos from different places look like one set:
// node scripts/casino-red.mjs <file> <new-name> [<file> <new-name> ...]
// In use, all from burst.shopify.com (free for business use): social-hands (man-hand-holding-iphone), ad-keyboard (laptop-keyboard-illuminated-in-red),
// night-stadium (soccer-stadium-at-night), app-phone (businessman-on-smartphone), writing-desk (wrtiting-tools), film-camera (shooting-high-8-camera),
// old-binoculars (antique-binoculars-and-map), market-flags (provincial-flags-in-wind), night-traffic (freeway-aerial-view), desk-handshake (cross-table-hand-shake), tall-towers (skyscrapers-looking-up), red-mountains (misty-mountain-ranges-at-sunrise)
import { join } from 'node:path';
import sharp from 'sharp';

/** Brightness of the photo -> color: night, card red, light red, warm white. */
const stops = [[0, [12, 10, 16]], [0.45, [150, 14, 36]], [0.75, [236, 66, 72]], [1, [255, 233, 214]]];
const colors = Array.from({ length: 256 }, (_, value) => {
  const at = value / 255;
  const next = Math.max(1, stops.findIndex(([stop]) => stop >= at));
  const [[from, a], [to, b]] = [stops[next - 1], stops[next]];
  return a.map((channel, i) => Math.round(channel + ((b[i] - channel) * (at - from)) / (to - from)));
});

const list = process.argv.slice(2);
if (!list.length || list.length % 2) throw new Error('Use: node scripts/casino-red.mjs photo.jpg new-name');
for (let i = 0; i < list.length; i += 2) {
  const { data, info } = await sharp(list[i]).resize(1000, 700, { fit: 'cover', position: 'attention' }).greyscale().normalise().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let p = 0; p < info.width * info.height; p++) out.set(colors[data[p * info.channels]], p * 3);
  const file = join(import.meta.dirname, '../public/assets/images/casino', `${list[i + 1]}.avif`);
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).avif({ quality: 55 }).toFile(file);
  console.log(file);
}
