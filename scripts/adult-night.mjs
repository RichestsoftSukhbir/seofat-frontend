// Gives photos the evening light of the adult pages, so photos from different places look like one set:
// node scripts/adult-night.mjs <file> <new-name> <width> <height> [<file> <new-name> <width> <height> ...]
// In use. StockSnap (CC0): shop-doll EWLKIGUYVR, heart-lights HGRDXGMZ8C, candy-hearts CQUTR6LJ8H, red-typewriter 9VJVUAGUHA, red-stairs TSV86QNBHV, old-keys D5D3B74933, gold-chains MYIW7G9AXA, old-padlock 4YOS7QUWRV.
// rawpixel (public domain): bow-tie, film-roll. Burst (free for business use): red-lace (red-lace-undergarment), lab-flasks (beakers-for-science-with-water), chip-board (close-up-of-motherboard), chart-desk (woman-reads-through-meeting-info).
// night-earth: NASA Earth Observatory, public domain. The *-logo files are the logos of the projects, from the old seofat.com page.
import { join } from 'node:path';
import sharp from 'sharp';

/** Brightness of the photo -> color: night, plum, satin pink, powder. */
const stops = [[0, [14, 7, 17]], [0.4, [104, 18, 66]], [0.75, [255, 92, 150]], [1, [255, 236, 240]]];
/** 0: the photo's own colors, 1: only the colors above. */
const strength = 0.5;
const colors = Array.from({ length: 256 }, (_, value) => {
  const at = value / 255;
  const next = Math.max(1, stops.findIndex(([stop]) => stop >= at));
  const [[from, a], [to, b]] = [stops[next - 1], stops[next]];
  return a.map((channel, i) => channel + ((b[i] - channel) * (at - from)) / (to - from));
});

const list = process.argv.slice(2);
if (!list.length || list.length % 4) throw new Error('Use: node scripts/adult-night.mjs photo.jpg new-name 1200 900');
for (let i = 0; i < list.length; i += 4) {
  const [source, name, width, height] = list.slice(i, i + 4);
  const { data, info } = await sharp(source).resize(+width, +height, { fit: 'cover', position: 'attention' }).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  for (let p = 0; p < data.length; p += info.channels) {
    // A little darker than the photo, so white words can stand below it.
    const light = Math.round((0.3 * data[p] + 0.55 * data[p + 1] + 0.15 * data[p + 2]) * 0.86);
    for (let c = 0; c < 3; c++) data[p + c] = data[p + c] * 0.86 * (1 - strength) + colors[light][c] * strength;
  }
  const file = join(import.meta.dirname, '../public/assets/images/adult', `${name}.avif`);
  const { size } = await sharp(data, { raw: info }).avif({ quality: 52 }).toFile(file);
  console.log(name, Math.round(size / 1024), 'KB');
}
