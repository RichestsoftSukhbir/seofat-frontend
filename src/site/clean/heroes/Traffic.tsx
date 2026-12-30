import { useRef } from 'react';
import { OnPhoto, useHeroCanvas, useHeroMotion, type HeroMotion } from './shared';

const colors = ['255,214,140', '255,90,70', '255,244,224', '255,60,60'];

/** Long exposure of a street at night: light trails rush along the wall, and the headlight of the taxi goes on. */
export function Traffic({ middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.fromTo(find('lamp'), { opacity: 0 }, { opacity: 1, duration: 0.05, repeat: 3, yoyo: true }, 0.12).set(find('lamp'), { opacity: 1 }, 0.33);
    motion.fromTo(find('beam'), { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.2, ease: 'power2.out' }, 0.32);
  });
  const canvas = useRef<HTMLCanvasElement>(null);
  useHeroCanvas(canvas, (context, width, height) => {
    const wide = width > 1023;
    const count = wide ? 46 : 26;
    const trails = Array.from({ length: count }, (_, index) => {
      const random = (salt: number) => Math.abs(Math.sin(index * 91.7 + salt * 37.3) * 4375.5) % 1;
      const near = random(1);
      return { y: (wide ? 0.3 : 0.12) + 0.62 * near * (wide ? 1 : 0.5) + 0.05 * random(2), long: 0.2 + 0.6 * random(3), speed: (0.05 + 0.2 * near) * (index % 2 ? 1 : -1), start: random(4), thick: 1.4 + near * 7, color: colors[index % 4], light: 0.4 + 0.6 * random(5) };
    });
    return (scroll, time) => {
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';
      const strength = 0.12 + Math.min(1, Math.max(0, (scroll - 0.05) / 0.35)) * 0.88;
      for (const { y, long, speed, start, thick, color, light } of trails) {
        const size = long * width * (0.4 + strength);
        const way = width + size * 2;
        const x = ((((start + time * speed + scroll * speed * 14) % 1) + 1) % 1) * way - size;
        const [tail, head] = speed > 0 ? [x - size, x] : [x + size, x];
        const top = y * height;
        // The street bends a little.
        const bend = (at: number) => top - Math.pow(at / width - 0.5, 2) * height * 0.16;
        const paint = context.createLinearGradient(tail, 0, head, 0);
        paint.addColorStop(0, `rgba(${color},0)`);
        paint.addColorStop(1, `rgba(${color},${light * strength})`);
        context.strokeStyle = paint;
        context.lineWidth = thick;
        context.lineCap = 'round';
        context.beginPath();
        context.moveTo(tail, bend(tail));
        context.quadraticCurveTo((tail + head) / 2, bend((tail + head) / 2) - 4, head, bend(head));
        context.stroke();
      }
    };
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <canvas ref={canvas} className="absolute inset-0 size-full mix-blend-screen [mask-image:linear-gradient(90deg,#000_42%,transparent_64%)] max-lg:[mask-image:linear-gradient(#000_36%,transparent_58%)]" />
      <OnPhoto middle={middle} light>
        <span data-beam className="absolute top-[47.5%] left-[4%] h-[54%] w-[85%] origin-right -translate-y-1/2 bg-[linear-gradient(270deg,rgb(255_236_190/0.5),rgb(255_236_190/0.08)_55%,transparent)] opacity-0 [clip-path:polygon(100%_46%,100%_54%,0_100%,0_0)]" />
        <span data-lamp className="absolute top-[47.5%] left-[89.4%] aspect-square w-[26%] -translate-1/2 rounded-full bg-[radial-gradient(#fffbe9,rgb(255_232_170/0.75)_12%,rgb(255_210_120/0.22)_34%,transparent_68%)] opacity-0" />
      </OnPhoto>
    </div>
  );
}
