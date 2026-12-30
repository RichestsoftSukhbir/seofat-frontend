// Turns a photo into a dark picture for a call to action (section `scene`): one color, the subject on the right, the left side empty and dark.
// node scripts/night-cta.mjs photo.jpg new-name "#7b0f2b" [strength 0-1] [left 0-1: where the photo begins] [flip]
// In use, all from burst.shopify.com (free for business use) unless noted. The list is in scripts/adult-photos.md.
import { join } from 'node:path';
import sharp from 'sharp';

const [source, name, hex, strength = 0.75, left = 0.3, flip] = process.argv.slice(2);
const [W, H] = [1536, 1024];
const color = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const empty = color.map((value) => value * 0.24);
const start = Math.round(W * left);
let photo = sharp(source).resize(W - start, H, { fit: 'cover', position: 'attention' }).removeAlpha().toColourspace('srgb');
if (flip) photo = photo.flop();
const { data } = await photo.raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(W * H * 3);
const smooth = (value) => { const at = Math.min(1, Math.max(0, value)); return at * at * (3 - 2 * at); };
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const to = (y * W + x) * 3;
    const from = (y * (W - start) + x - start) * 3;
    const shown = x < start ? 0 : smooth((x - start) / (W * 0.34)) * (1 - 0.45 * smooth((y / H - 0.7) / 0.3));
    const light = x < start ? 0 : (0.3 * data[from] + 0.59 * data[from + 1] + 0.11 * data[from + 2]) / 255;
    for (let c = 0; c < 3; c++) {
      // Dark parts take the color, bright parts stay bright.
      const tint = light < 0.55 ? empty[c] * 0.5 + (color[c] * light) / 0.55 : color[c] + (255 - color[c]) * ((light - 0.55) / 0.45) * 0.8;
      const lit = x < start ? 0 : tint * strength + data[from + c] * 0.85 * (1 - strength);
      out[to + c] = empty[c] * (1 - shown) + lit * shown;
    }
  }
}
const file = join(import.meta.dirname, '../public/assets/images/scenes', `${name}.avif`);
console.log(name, Math.round((await sharp(out, { raw: { width: W, height: H, channels: 3 } }).avif({ quality: 52 }).toFile(file)).size / 1024), 'KB');
