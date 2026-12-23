'use client';

import { gsap } from 'gsap';
import { type RefObject, useEffect, useRef } from 'react';
import type { SeatsScene } from './scene';

const signs = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll'] as const;

/** Loads the 3D table after the page itself is ready (phones: at the first touch) and draws only while it can be seen. Until then the poster is there. */
export function SeatsCanvas({ progress }: { progress: RefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current!;
    const pointer = { x: 0, y: 0 };
    const count = { frames: 0, slow: 0, done: false };
    let scene: SeatsScene | undefined;
    let [stopped, started, onScreen] = [false, false, true];
    const size = new ResizeObserver(() => scene?.resize(canvas.clientWidth, canvas.clientHeight));
    const view = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting));
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = (event.clientX / innerWidth) * 2 - 1;
      pointer.y = (event.clientY / innerHeight) * 2 - 1;
    };
    const lost = () => {
      gsap.ticker.remove(draw);
      canvas.style.opacity = '0';
    };
    let first: number | undefined;
    const draw = (time: number, delta: number) => {
      if (!onScreen || !scene) return;
      first ??= time;
      scene.render(progress.current, time - first, pointer);
      canvas.style.opacity = '1';
      // One check per second: if a third of the frames came late, draw less.
      if (count.done) return;
      count.frames++;
      if (delta > 24) count.slow++;
      if (count.frames < 60) return;
      if (count.slow > 20) {
        scene.lighten();
        count.done = true;
      }
      count.frames = count.slow = 0;
    };

    const start = () => {
      signs.forEach((sign) => removeEventListener(sign, start));
      if (stopped || started) return;
      started = true;
      // Only the first name: the stand-in fonts after it cannot be loaded.
      const font = getComputedStyle(canvas).fontFamily.split(',')[0];
      Promise.all([import('./scene'), document.fonts.load(`20px ${font}`)])
        .then(([{ createSeats }]) => createSeats(canvas, font, innerWidth < 768 || innerWidth < innerHeight))
        .then((created) => {
          if (stopped) return created.dispose();
          scene = created;
          size.observe(canvas);
          view.observe(canvas);
          addEventListener('pointermove', move, { passive: true });
          canvas.addEventListener('webglcontextlost', lost);
          gsap.ticker.add(draw);
        })
        .catch((reason) => {
          // No 3D on this device: the poster and the texts are still there.
          if (process.env.NODE_ENV === 'development') console.error(reason);
        });
    };
    signs.forEach((sign) => addEventListener(sign, start, { passive: true }));
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 500));
    const computer = matchMedia('(hover: hover) and (min-width: 768px)').matches;
    if (scrollY > 0) start();
    else if (computer && document.readyState === 'complete') idle();
    else if (computer) addEventListener('load', idle, { once: true });

    return () => {
      stopped = true;
      signs.forEach((sign) => removeEventListener(sign, start));
      removeEventListener('load', idle);
      removeEventListener('pointermove', move);
      canvas.removeEventListener('webglcontextlost', lost);
      lost();
      size.disconnect();
      view.disconnect();
      scene?.dispose();
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full font-display opacity-0 transition-opacity duration-500 motion-reduce:hidden" />;
}
