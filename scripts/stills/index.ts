import { chips } from './chips';
import { plates } from './plates';

/** Pictures the banners use. Add one per category scene. */
const stills: Record<string, (canvas: HTMLCanvasElement) => void> = {
  'chips/stack': (c) => chips(c, [4, 8, 13], 1, 0),
  'chips/spill': (c) => chips(c, [7, 11, 14], 0.6, 2),
  plates,
};

const canvas = document.querySelector('canvas')!;
stills[document.body.dataset.still!](canvas);
document.querySelector('output')!.textContent = canvas.toDataURL('image/png');
