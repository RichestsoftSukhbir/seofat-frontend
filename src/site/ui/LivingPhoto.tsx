'use client';

import { type RefObject, useEffect, useRef } from 'react';
import { photoShader } from './photo-shader';
import { runShader } from './shader';

/**
 * A photo over the whole screen with an effect on it. The photo itself is a normal picture, so it is there at once and stays when there is no WebGL.
 * Phones get the file with `-small` in its name.
 * `at` (0 to 1) is how far the scroll is; `middle` is the part of the photo that must stay visible on narrow screens.
 */
export function LivingPhoto({ image, effect, at: scroll, middle = [0.5, 0.5], lazy = false }: { image: string; /** Shader code, see photo-shader.ts. */ effect: string; at: RefObject<number>; middle?: [number, number]; /** For a photo below the first screen. */ lazy?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const [x, y] = middle;

  useEffect(() => {
    const element = canvas.current!;
    return runShader(element, photoShader(effect), ({ gl, at }) => {
      const places = { size: at('size'), time: at('time'), touch: at('touch'), at: at('at') };
      const phone = matchMedia('(pointer: coarse)').matches;
      const scale = () => (phone ? 0.8 : Math.min(devicePixelRatio, 1.25));
      const touch = { x: -1, y: -1, toX: -1, toY: -1 };
      let drawn = -1;
      let loaded = false;
      let ended = false;

      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      const load = async () => {
        await photo.current!.decode().catch(() => {});
        if (ended || !photo.current?.naturalWidth) return;
        // Blurred copies (mipmaps) need sides that are powers of two.
        const copy = document.createElement('canvas');
        [copy.width, copy.height] = phone ? [1024, 512] : [2048, 1024];
        copy.getContext('2d')!.drawImage(photo.current, 0, 0, copy.width, copy.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, copy);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.uniform2f(at('photo'), photo.current.naturalWidth, photo.current.naturalHeight);
        gl.uniform2f(at('middle'), x, y);
        loaded = true;
        drawn = -1;
        // With reduced motion the photo itself is enough.
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) element.style.opacity = '1';
      };
      void load();

      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const box = element.getBoundingClientRect();
        touch.toX = Math.max(0, (event.clientX - box.left) / box.width);
        touch.toY = (event.clientY - box.top) / box.height;
        if (touch.x < 0) Object.assign(touch, { x: touch.toX, y: touch.toY });
      };
      addEventListener('pointermove', move, { passive: true });
      return {
        scale,
        changed: () => loaded && scroll.current !== drawn,
        draw: (now) => {
          touch.x += (touch.toX - touch.x) * 0.07;
          touch.y += (touch.toY - touch.y) * 0.07;
          if (loaded) drawn = scroll.current;
          gl.uniform2f(places.size, element.width, element.height);
          gl.uniform1f(places.time, (now / 1000) % 1000);
          gl.uniform2f(places.touch, touch.x, touch.y);
          gl.uniform1f(places.at, scroll.current);
        },
        stop: () => {
          ended = true;
          removeEventListener('pointermove', move);
        },
      };
    });
  }, [effect, scroll, x, y]);

  return (
    <div aria-hidden className="absolute inset-0">
      <picture>
        <source media="(max-width: 767px)" srcSet={image.replace('.avif', '-small.avif')} />
        <img ref={photo} src={image} alt="" {...(lazy ? { loading: 'lazy', decoding: 'async' } : { fetchPriority: 'high' })} className="absolute inset-0 size-full object-cover" style={{ objectPosition: `${x * 100}% ${y * 100}%` }} />
      </picture>
      <canvas ref={canvas} className="absolute inset-0 size-full opacity-0 transition-opacity duration-700" />
    </div>
  );
}
