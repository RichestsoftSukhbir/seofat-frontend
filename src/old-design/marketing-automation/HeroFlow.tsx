'use client';

import { useEffect, useRef } from 'react';

type Mark = { x: number; lane: number; speed: number; drift: number; phase: number; size: number };

const LANES = 6;
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Scattered leads on the left fall into orderly lanes on the right: guesswork becoming a system. */
export function HeroFlow({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let time = 0;
    let marks: Mark[] = [];

    const draw = (delta: number) => {
      time += delta;
      context.clearRect(0, 0, width, height);
      for (const mark of marks) {
        // Automated leads move faster than scattered ones.
        const order = smooth(0.3, 0.62, mark.x);
        mark.x += mark.speed * (0.35 + order * 1.5) * delta;
        if (mark.x > 1.06) mark.x = -0.06;

        const wander =
          0.5 + 0.46 * Math.sin(mark.phase + time * mark.drift) * Math.cos(mark.phase * 2.3 + mark.x * 5 + time * 0.2);
        const lane = 0.14 + (mark.lane / (LANES - 1)) * 0.72;
        const y = (wander + (lane - wander) * order) * height;
        const length = mark.size * (0.7 + order * 3.4);
        const angle = (1 - order) * Math.sin(mark.phase * 3 + time * mark.drift * 2) * 1.6;

        context.save();
        context.translate(mark.x * width, y);
        context.rotate(angle);
        context.transform(1, 0, -0.45, 1, 0, 0); // the slant of the SEOFAT logo
        context.globalAlpha = (0.35 + order * 0.6) * smooth(-0.05, 0.05, mark.x) * (1 - smooth(0.96, 1.05, mark.x));
        context.fillStyle = order > 0.5 ? '#b8fb3c' : '#bcc4b4';
        context.fillRect(-length / 2, -mark.size / 2, length, mark.size);
        context.restore();
      }
    };

    const loop = (now: number) => {
      draw(Math.min(0.05, (now - last) / 1000));
      last = now;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => cancelAnimationFrame(frame);
    const start = () => {
      stop();
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(240, Math.max(80, width / 6)));
      if (marks.length !== count) {
        marks = Array.from({ length: count }, (_, i) => ({
          x: Math.random() * 1.1 - 0.05,
          lane: i % LANES,
          speed: 0.05 + Math.random() * 0.05,
          drift: 0.25 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          size: 5 + Math.random() * 5,
        }));
      }
      draw(0);
    });
    resize.observe(canvas);

    // Only run while it is on screen.
    const visible = new IntersectionObserver(([entry]) => (entry.isIntersecting && !still ? start() : stop()));
    visible.observe(canvas);

    return () => {
      stop();
      resize.disconnect();
      visible.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
