'use client';

import { type RefObject, useEffect, useRef } from 'react';
import { runShader } from './shader';
import { silk } from './silk-shader';

const tones = {
  pink: { dark: [0.09, 0.02, 0.09], mid: [0.72, 0.07, 0.34], shine: [1, 0.55, 0.72] },
  lime: { dark: [0.56, 0.82, 0.13], mid: [0.76, 1, 0.28], shine: [1, 1, 0.8] },
};

/** Middle and radius of the round part of the keyhole, in pixels. */
export type Hole = { x: number; y: number; size: number };

/** Moving silk that gives way under the pointer. `onReady` tells that it is drawn; without WebGL that never happens, so put a calm color behind it. */
export function Silk({ tone = 'pink', hole, onReady, className = '' }: { tone?: keyof typeof tones; hole?: RefObject<Hole>; onReady?: () => void; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ready = useRef(onReady);

  useEffect(() => {
    const element = canvas.current!;
    return runShader(element, silk, ({ gl, at }) => {
      const places = { size: at('size'), time: at('time'), hole: at('hole'), touch: at('touch') };
      const { dark, mid, shine } = tones[tone];
      gl.uniform3fv(at('dark'), dark);
      gl.uniform3fv(at('mid'), mid);
      gl.uniform3fv(at('shine'), shine);

      const phone = matchMedia('(pointer: coarse)').matches;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scale = () => (phone ? 1 : Math.min(devicePixelRatio, 1.5)) * (hole ? 1 : 0.6);
      const touch = { x: -9999, y: -9999, toX: -9999, toY: -9999 };
      let drawn = -1;
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const box = element.getBoundingClientRect();
        touch.toX = event.clientX - box.left;
        touch.toY = event.clientY - box.top;
        if (touch.x < -999) Object.assign(touch, { x: touch.toX, y: touch.toY });
      };
      addEventListener('pointermove', move, { passive: true });
      return {
        scale,
        ready: () => ready.current?.(),
        changed: () => !!hole && hole.current.size !== drawn,
        draw: (now) => {
          touch.x += (touch.toX - touch.x) * 0.08;
          touch.y += (touch.toY - touch.y) * 0.08;
          const { x, y, size } = hole?.current ?? { x: 0, y: 0, size: 0 };
          drawn = size;
          gl.uniform2f(places.size, element.width, element.height);
          gl.uniform1f(places.time, now / 1000 + 20);
          gl.uniform2f(places.touch, touch.x * scale(), touch.y * scale());
          gl.uniform3f(places.hole, x * scale(), y * scale(), still ? 0 : size * scale());
        },
        stop: () => removeEventListener('pointermove', move),
      };
    });
  }, [hole, tone]);

  return <canvas ref={canvas} aria-hidden className={`absolute inset-0 size-full ${className}`} />;
}
