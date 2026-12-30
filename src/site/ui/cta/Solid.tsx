'use client';

import { type RefObject, useEffect, useRef } from 'react';
import { runShader } from '../shader';
import { objects, type SolidName } from './objects';
import { solidShader } from './solid-shader';

/** One 3D object on a clear background. `at` (0 to 1): how far its story is. `back`: the color around it, which it mirrors. */
export function Solid({ name, at: story, back, className = '' }: { name: SolidName; at: RefObject<number>; back: [number, number, number]; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [r, g, b] = back;

  useEffect(() => {
    const element = canvas.current!;
    return runShader(element, solidShader(objects[name]), ({ gl, at }) => {
      const places = { size: at('size'), time: at('time'), touch: at('touch'), at: at('at') };
      gl.uniform3f(at('back'), r, g, b);
      const phone = matchMedia('(pointer: coarse)').matches;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const touch = { x: 0, y: 0, toX: 0, toY: 0 };
      let now = still ? 1 : story.current;
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        touch.toX = (event.clientX / innerWidth) * 2 - 1;
        touch.toY = (event.clientY / innerHeight) * 2 - 1;
      };
      addEventListener('pointermove', move, { passive: true });
      return {
        // Enough for smooth edges on phones; big canvases are drawn a little smaller, so slow computers keep up.
        scale: () => (phone ? 1.25 : Math.min(devicePixelRatio * 1.25, 1.5, 900 / element.clientHeight)),
        changed: () => Math.abs(story.current - now) > 0.002,
        ready: () => (element.style.opacity = '1'),
        draw: (clock) => {
          touch.x += (touch.toX - touch.x) * 0.06;
          touch.y += (touch.toY - touch.y) * 0.06;
          if (!still) now += (story.current - now) * 0.12;
          gl.uniform2f(places.size, element.width, element.height);
          gl.uniform1f(places.time, (clock / 1000) % 1000);
          gl.uniform2f(places.touch, touch.x, touch.y);
          gl.uniform1f(places.at, now);
        },
        stop: () => removeEventListener('pointermove', move),
      };
    });
  }, [name, story, r, g, b]);

  return <canvas ref={canvas} aria-hidden className={`opacity-0 transition-opacity duration-700 ${className}`} />;
}
