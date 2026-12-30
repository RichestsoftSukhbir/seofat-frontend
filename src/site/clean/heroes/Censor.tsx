import { useRef } from 'react';
import { useHeroCanvas, type HeroMotion } from './shared';

/** Censored: a mosaic spreads over the picture from the black glasses outwards and gets coarser. */
export function Censor({ image, color, middle }: HeroMotion) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useHeroCanvas(canvas, (context, width, height) => {
    const photo = new Image();
    photo.src = image;
    const box = width > 1023 ? { y: 0, h: height } : { y: height - Math.min(height * 0.62, height - 368), h: Math.min(height * 0.62, height - 368) };
    const photoWidth = Math.max(width, box.h * 1.5);
    const left = (width - photoWidth) * middle;
    const small = document.createElement('canvas');
    const pen = small.getContext('2d', { willReadFrequently: true })!;
    const center = { x: left + photoWidth * 0.745, y: box.y + (photoWidth / 1.5) * 0.21 };
    const far = Math.hypot(Math.max(center.x, width - center.x), Math.max(center.y, height - center.y));
    let shown = 0;
    let colors: Uint8ClampedArray = new Uint8ClampedArray();
    return (scroll) => {
      context.clearRect(0, 0, width, height);
      if (scroll < 0.02 || !photo.complete || !photo.naturalWidth) return;
      // The squares grow in four steps.
      const cell = Math.round((width > 1023 ? width / 1366 : 0.55) * [26, 44, 72, 108][Math.min(3, Math.floor(Math.max(0, scroll - 0.1) * 8))]);
      const [columns, rows] = [Math.ceil(width / cell), Math.ceil(height / cell)];
      if (cell !== shown) {
        shown = cell;
        small.width = columns;
        small.height = rows;
        pen.fillStyle = color;
        pen.fillRect(0, 0, columns, rows);
        pen.imageSmoothingQuality = 'high';
        pen.drawImage(photo, left / cell, box.y / cell, photoWidth / cell, photoWidth / 1.5 / cell);
        colors = pen.getImageData(0, 0, columns, rows).data;
      }
      const radius = Math.min(1, (scroll - 0.02) / 0.4) * far * 1.1;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const random = Math.abs(Math.sin(x * 12.99 + y * 78.23) * 43758.5) % 1;
          if (Math.hypot((x + 0.5) * cell - center.x, (y + 0.5) * cell - center.y) > radius - random * cell * 3) continue;
          const at = (y * columns + x) * 4;
          context.fillStyle = `rgb(${colors[at]},${colors[at + 1]},${colors[at + 2]})`;
          context.fillRect(x * cell, y * cell, cell + 1, cell + 1);
        }
      }
    };
  });
  return <canvas ref={canvas} className="absolute inset-0 size-full motion-reduce:hidden" />;
}
