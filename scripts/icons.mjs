// Downloads the icons listed in src/site/ui/icon-names.ts and writes them into one file: public/assets/icons/hugeicons.svg
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const names = [...readFileSync(new URL('src/site/ui/icon-names.ts', root), 'utf8').matchAll(/^ {2}'([a-z0-9-]+)',$/gm)].map((m) => m[1]);
const icons = {};
for (let i = 0; i < names.length; i += 25) {
  const response = await fetch(`https://api.iconify.design/hugeicons.json?icons=${names.slice(i, i + 25).join(',')}`);
  if (!response.ok) throw new Error(`Icon download failed: ${response.status}`);
  Object.assign(icons, (await response.json()).icons);
}
const missing = names.filter((name) => !icons[name]);
if (missing.length) throw new Error(`Not in Hugeicons: ${missing.join(', ')}`);

const symbols = names.map((name) => `<symbol id="${name}" viewBox="0 0 24 24">${icons[name].body}</symbol>`);
mkdirSync(new URL('public/assets/icons/', root), { recursive: true });
writeFileSync(
  new URL('public/assets/icons/hugeicons.svg', root),
  `<svg xmlns="http://www.w3.org/2000/svg"><!-- Hugeicons, MIT license. Made by scripts/icons.mjs -->\n${symbols.join('\n')}\n</svg>\n`,
);
console.log(`${names.length} icons written`);
