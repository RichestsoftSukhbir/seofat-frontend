import { useRef } from 'react';
import { useHeroCanvas, type HeroMotion } from './shared';

/** A city of towers: left edge, width, height (all in parts of the drawing) and the kind of roof. */
const towers = [[0, 0.07, 0.24, 0], [0.08, 0.06, 0.4, 1], [0.15, 0.08, 0.3, 0], [0.24, 0.06, 0.52, 2], [0.31, 0.07, 0.36, 0], [0.52, 0.07, 0.34, 0], [0.6, 0.05, 0.58, 1], [0.66, 0.08, 0.42, 2], [0.75, 0.06, 0.3, 0], [0.82, 0.07, 0.48, 1], [0.9, 0.09, 0.26, 0]] as const;

function city(width: number, height: number) {
  const view = document.createElement('canvas');
  view.width = width;
  view.height = height;
  const pen = view.getContext('2d', { willReadFrequently: true })!;
  const box = (x: number, wide: number, tall: number) => pen.fillRect(x * width, height * (1 - tall), wide * width, tall * height);
  for (const [x, wide, tall, roof] of towers) {
    box(x, wide, tall);
    if (roof === 1) box(x + wide * 0.42, wide * 0.16, tall + 0.1);
    if (roof === 2) {
      pen.beginPath();
      pen.moveTo(x * width, height * (1 - tall));
      pen.lineTo((x + wide) * width, height * (1 - tall));
      pen.lineTo((x + wide) * width, height * (1 - tall - 0.1));
      pen.fill();
    }
  }
  // The tall one in the middle gets thinner step by step.
  [[0.085, 0.4], [0.066, 0.56], [0.048, 0.7], [0.03, 0.82], [0.015, 0.92], [0.006, 1]].forEach(([wide, tall]) => box(0.45 - wide / 2, wide, tall));
  return pen.getImageData(0, 0, width, height).data;
}

/** Wind blows sand over the floor; it rises and becomes the skyline of the city. */
export function Sand({}: HeroMotion) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useHeroCanvas(canvas, (context, width, height) => {
    const wide = width > 1023;
    const area = wide ? { x: width * 0.03, y: height * 0.17, w: width * 0.5, h: height * 0.66 } : { x: width * 0.05, y: height * 0.13, w: width * 0.9, h: height * 0.36 };
    const [w, h] = [Math.round(area.w / 3), Math.round(area.h / 3)];
    const picture = city(w, h);
    const grains: { x: number; y: number; fromX: number; fromY: number; late: number; size: number; color: string; turn: number }[] = [];
    const count = wide ? 5200 : 2400;
    for (let tries = 0; grains.length < count && tries < count * 30; tries++) {
      const [x, y] = [Math.floor(Math.random() * w), Math.floor(Math.random() * h)];
      if (!picture[(y * w + x) * 4 + 3]) continue;
      const pale = Math.random();
      grains.push({ x: area.x + x * 3, y: area.y + y * 3, fromX: Math.random() * width * 1.3 - width * 0.3, fromY: height * (0.9 + Math.random() * 0.12), late: 0.75 * (1 - y / h) * 0.5 + Math.random() * 0.25, size: 1 + Math.random() * 1.5, color: pale > 0.75 ? '#ffe9b8' : pale > 0.35 ? '#e9b45c' : '#b87a2c', turn: Math.random() * 6.3 });
    }
    return (scroll, time) => {
      context.clearRect(0, 0, width, height);
      const all = Math.min(1, Math.max(0, (scroll - 0.12) / 0.8));
      for (const grain of grains) {
        const at = Math.min(1, Math.max(0, (all - grain.late * 0.7) / 0.45));
        const way = at * at * (3 - 2 * at);
        const loose = 1 - way;
        const wind = ((grain.fromX + time * (30 + grain.size * 30)) % (width * 1.2)) - width * 0.1;
        const storm = Math.sin(way * Math.PI);
        context.fillStyle = grain.color;
        context.globalAlpha = 0.35 + way * 0.6;
        context.fillRect(wind * loose + grain.x * way + Math.cos(grain.turn + way * 5) * storm * width * 0.09, grain.fromY * loose + grain.y * way + Math.sin(grain.turn + way * 4 + time) * storm * height * 0.1 + Math.sin(time * 2 + grain.turn) * (loose * 6 + 0.4), grain.size * (1 + loose), grain.size);
      }
      context.globalAlpha = 1;
    };
  });
  return <canvas ref={canvas} className="absolute inset-0 size-full motion-reduce:hidden lg:[mask-image:linear-gradient(90deg,#000_52%,transparent_68%)]" />;
}
