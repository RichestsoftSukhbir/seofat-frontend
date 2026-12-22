'use client';

import { type RefObject, useEffect, useRef } from 'react';

/** Casino chips that fall into rising stacks. three.js loads after the text is on screen. */
export function Chips({ progress }: { progress: RefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stopped = false;
    let cleanup = () => {};

    const start = async () => {
      const { createChipScene } = await import('./chip-scene');
      if (stopped) return;
      let scene: ReturnType<typeof createChipScene>;
      try {
        scene = createChipScene(canvas);
      } catch {
        return; // No WebGL: the hero works without the picture.
      }
      let frame = 0;
      let visible = false;
      let eased = still ? 1 : progress.current;
      const draw = () => {
        eased += (progress.current - eased) * 0.12;
        scene.render(eased, performance.now() / 1000);
        frame = visible ? requestAnimationFrame(draw) : 0;
      };
      const resize = new ResizeObserver(() => {
        scene.resize(canvas.clientWidth, canvas.clientHeight);
        scene.render(eased, still ? 0 : performance.now() / 1000);
      });
      const view = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && !still;
        if (visible && !frame) frame = requestAnimationFrame(draw);
      });
      resize.observe(canvas);
      view.observe(canvas);
      canvas.style.opacity = '1';
      cleanup = () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        view.disconnect();
        scene.dispose();
      };
    };
    const timer = setTimeout(start, 60);
    return () => {
      stopped = true;
      clearTimeout(timer);
      cleanup();
    };
  }, [progress]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 ease-out-expo"
    />
  );
}
