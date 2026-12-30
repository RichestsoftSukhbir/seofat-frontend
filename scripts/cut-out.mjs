// Cuts a figure out of a plain dark background: node scripts/cut-out.mjs picture.png public/assets/images/scenes/name.avif [height]
// Everything dark that is connected to the edge of the picture becomes clear, with a soft border.
import sharp from 'sharp';
const [from, to, height = 1400] = process.argv.slice(2);
const { data, info } = await sharp(from).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const clear = new Uint8Array(w * h);
const todo = [];
const visit = (i) => {
  if (clear[i] || Math.max(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) > 26) return;
  clear[i] = 1;
  todo.push(i);
};
for (let x = 0; x < w; x++) visit(x), visit((h - 1) * w + x);
for (let y = 0; y < h; y++) visit(y * w), visit(y * w + w - 1);
while (todo.length) {
  const i = todo.pop();
  const x = i % w;
  if (x) visit(i - 1);
  if (x < w - 1) visit(i + 1);
  if (i >= w) visit(i - w);
  if (i < w * (h - 1)) visit(i + w);
}
const mask = await sharp(Buffer.from(clear.map((v) => (v ? 0 : 255))), { raw: { width: w, height: h, channels: 1 } }).blur(1.1).linear(1.5, -90).toColourspace('b-w').raw().toBuffer();
for (let i = 0; i < w * h; i++) data[i * 4 + 3] = mask[i];
const { size } = await sharp(await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()).trim().resize({ height: +height, withoutEnlargement: true }).avif({ quality: 55 }).toFile(to);
console.log(to, Math.round(size / 1024), 'KB');
