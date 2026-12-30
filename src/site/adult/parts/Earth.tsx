'use client';

import { useEffect, useRef } from 'react';
import { earth } from './earth-shader';
import { runShader } from '@/site/ui/shader';

const radians = Math.PI / 180;

/** The earth at night, from a photo by NASA. It turns to `place` (latitude, longitude) and marks it; without a place it just keeps turning. It can be dragged. */
export function Earth({ place, className = '' }: { place?: [number, number]; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pin = useRef<HTMLSpanElement>(null);
  const target = useRef(place);

  useEffect(() => {
    target.current = place;
  }, [place]);

  useEffect(() => {
    const element = canvas.current!;
    return runShader(element, earth, ({ gl, at }) => {
      const places = { size: at('size'), turn: at('turn') };
      const now = { lng: (target.current?.[1] ?? 0) - 60, lat: target.current?.[0] ?? 20 };
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let loaded = false;
      let held = false;

      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([4, 4, 12]));
      const map = new Image();
      map.onload = () => {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, map);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        loaded = true;
        element.style.opacity = '1';
        if (still) {
          draw();
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      };
      map.src = '/assets/images/adult/night-earth.avif';

      const draw = () => {
        const goal = target.current;
        // The short way around the earth.
        const away = goal ? ((((goal[1] - now.lng) % 360) + 540) % 360) - 180 : 0;
        if (still && goal) Object.assign(now, { lng: goal[1], lat: goal[0] });
        else if (!held && goal) {
          now.lng += away * 0.055;
          now.lat += (goal[0] - now.lat) * 0.055;
        } else if (!held) {
          now.lng += 0.12;
          now.lat += (18 - now.lat) * 0.02;
        }
        pin.current!.dataset.there = String(loaded && !held && !!goal && (still || Math.abs(away) + Math.abs(goal[0] - now.lat) < 2.5));
        gl.uniform2f(places.size, element.width, element.height);
        gl.uniform2f(places.turn, now.lng * radians, now.lat * radians);
      };

      const down = (event: PointerEvent) => {
        held = event.pointerType === 'mouse';
      };
      const move = (event: PointerEvent) => {
        if (!held) return;
        now.lng -= event.movementX * 0.28;
        now.lat = Math.max(-70, Math.min(70, now.lat + event.movementY * 0.28));
      };
      const up = () => (held = false);
      element.addEventListener('pointerdown', down);
      addEventListener('pointermove', move, { passive: true });
      addEventListener('pointerup', up);
      return {
        draw,
        scale: () => Math.min(devicePixelRatio, 1.5),
        changed: () => {
          const goal = target.current;
          return !!goal && Math.abs(goal[0] - now.lat) + Math.abs(((((goal[1] - now.lng) % 360) + 540) % 360) - 180) > 0.3;
        },
        stop: () => {
          element.removeEventListener('pointerdown', down);
          removeEventListener('pointermove', move);
          removeEventListener('pointerup', up);
        },
      };
    });
  }, []);

  return (
    <div aria-hidden className={`relative ${className}`}>
      <canvas ref={canvas} className="size-full cursor-grab opacity-0 transition-opacity duration-1000 active:cursor-grabbing" />
      <span ref={pin} className="group pointer-events-none absolute top-1/2 left-1/2 grid size-5 -translate-1/2 place-items-center">
        <span className="absolute size-16 rounded-full border-2 border-lime opacity-0 transition-[opacity,scale] duration-500 scale-50 group-data-[there=true]:scale-100 group-data-[there=true]:opacity-70" />
        <span className="absolute size-16 rounded-full bg-lime/40 opacity-0 group-data-[there=true]:opacity-100 motion-safe:group-data-[there=true]:animate-ping" />
        <span className="size-4 scale-0 rounded-full bg-lime shadow-[0_0_1.5rem_var(--color-lime)] transition-transform duration-500 group-data-[there=true]:scale-100" />
      </span>
    </div>
  );
}
