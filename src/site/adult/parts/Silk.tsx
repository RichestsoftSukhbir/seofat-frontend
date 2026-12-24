'use client';

import { type RefObject, useEffect, useRef } from 'react';
import { fragment, vertex } from './silk-shader';

const tones = {
  pink: { dark: [0.09, 0.02, 0.09], mid: [0.72, 0.07, 0.34], shine: [1, 0.55, 0.72] },
  lime: { dark: [0.56, 0.82, 0.13], mid: [0.76, 1, 0.28], shine: [1, 1, 0.8] },
};

/** Middle and radius of the round part of the keyhole, in pixels. */
export type Hole = { x: number; y: number; size: number };

/**
 * Moving silk, drawn by the graphics card with one small shader (no 3D library). It gives way under the pointer and rests while it is off screen.
 * `onReady` tells that it is drawn; without WebGL that never happens, so put a calm color behind it.
 */
export function Silk({ tone = 'pink', hole, onReady, className = '' }: { tone?: keyof typeof tones; hole?: RefObject<Hole>; onReady?: () => void; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ready = useRef(onReady);

  useEffect(() => {
    const element = canvas.current!;
    const phone = matchMedia('(pointer: coarse)').matches;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let idle = 0;
    let later: ReturnType<typeof setTimeout> | undefined;
    let stop = () => {};

    const start = () => {
      const gl = element.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
      if (!gl) return;
      const program = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.bindAttribLocation(program, 0, 'at');
      gl.vertexAttribPointer(gl.getAttribLocation(program, 'at'), 2, gl.FLOAT, false, 0, 0);
      const at = (name: string) => gl.getUniformLocation(program, name);
      const places = { size: at('size'), time: at('time'), hole: at('hole'), touch: at('touch') };
      const { dark, mid, shine } = tones[tone];
      gl.uniform3fv(at('dark'), dark);
      gl.uniform3fv(at('mid'), mid);
      gl.uniform3fv(at('shine'), shine);

      let scale = 1;
      /** Keyhole size of the last picture. -1: draw again. */
      let drawn = -1;
      const touch = { x: -9999, y: -9999, toX: -9999, toY: -9999 };
      const resize = () => {
        scale = (phone ? 1 : Math.min(devicePixelRatio, 1.5)) * (hole ? 1 : 0.6);
        element.width = Math.round(element.clientWidth * scale);
        element.height = Math.round(element.clientHeight * scale);
        gl.viewport(0, 0, element.width, element.height);
        drawn = -1;
        if (still) draw(9000);
      };
      const draw = (now: number) => {
        touch.x += (touch.toX - touch.x) * 0.08;
        touch.y += (touch.toY - touch.y) * 0.08;
        const { x, y, size } = hole?.current ?? { x: 0, y: 0, size: 0 };
        gl.uniform2f(places.size, element.width, element.height);
        gl.uniform1f(places.time, now / 1000 + 20);
        gl.uniform2f(places.touch, touch.x * scale, touch.y * scale);
        gl.uniform3f(places.hole, x * scale, y * scale, still ? 0 : size * scale);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      // Phones: 30 pictures a second are enough while only the silk moves. Where even that is too much, the silk rests and only the keyhole moves.
      let last = 0;
      let slow = 0;
      const loop = (now: number) => {
        frame = requestAnimationFrame(loop);
        const grown = (hole?.current.size ?? 0) !== drawn;
        if (!grown && (slow > 3 || (phone && now - last < 30))) return;
        const before = performance.now();
        if (slow <= 3) last = now;
        draw(last);
        drawn = hole?.current.size ?? 0;
        slow = performance.now() - before > 14 ? slow + 1 : Math.max(0, slow - (slow > 3 ? 0 : 0.2));
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const box = element.getBoundingClientRect();
        touch.toX = event.clientX - box.left;
        touch.toY = event.clientY - box.top;
        if (touch.x < -999) Object.assign(touch, { x: touch.toX, y: touch.toY });
      };
      const sizes = new ResizeObserver(resize);
      sizes.observe(element);
      resize();
      draw(performance.now());
      ready.current?.();
      if (still) {
        stop = () => sizes.disconnect();
        return;
      }
      const view = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(loop);
      });
      view.observe(element);
      addEventListener('pointermove', move, { passive: true });
      stop = () => {
        sizes.disconnect();
        view.disconnect();
        removeEventListener('pointermove', move);
      };
    };

    // Only once somebody gets near it.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        // The page itself comes first. Safari has no requestIdleCallback.
        if ('requestIdleCallback' in window) idle = requestIdleCallback(start, { timeout: 1500 });
        else later = setTimeout(start, 300);
      },
      { rootMargin: '50%' },
    );
    near.observe(element);
    return () => {
      near.disconnect();
      if (idle) cancelIdleCallback(idle);
      clearTimeout(later);
      cancelAnimationFrame(frame);
      stop();
    };
  }, [hole, tone]);

  return <canvas ref={canvas} aria-hidden className={`absolute inset-0 size-full ${className}`} />;
}
