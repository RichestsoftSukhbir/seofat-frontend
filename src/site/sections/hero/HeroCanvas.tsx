'use client';

import { gsap } from 'gsap';
import { type RefObject, useEffect, useRef } from 'react';
import type { HeroScene } from './scene';

type Props = {
  scroll: RefObject<{ progress: number; flight: number }>;
  /** The still photo. The scene copies its position and takes its place once it is ready. */
  picture: RefObject<HTMLImageElement | null>;
};

/** What a visitor does first. */
const signs = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll'] as const;

/**
 * Loads the living hero after the page is ready, and draws only while it can be seen.
 * Computers start it once they have nothing else to do, phones at the first touch: until then the photo is there.
 */
export function HeroCanvas({ scroll, picture }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current!;
    const photo = picture.current!;
    const pointer = { x: innerWidth / 2, y: innerHeight / 2, moved: 0 };
    let scene: HeroScene | undefined;
    let stopped = false;
    let started = false;
    let onScreen = true;
    let frames = 0;
    let slow = 0;
    let lightened = false;

    const size = new ResizeObserver(() => scene?.resize(canvas.clientWidth, canvas.clientHeight));
    const view = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting));
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.moved = gsap.ticker.time;
    };
    const showPhoto = () => {
      gsap.ticker.remove(draw);
      canvas.style.opacity = '0';
      photo.style.visibility = '';
    };
    const draw = (time: number, delta: number) => {
      if (!onScreen || !scene) return;
      const box = canvas.getBoundingClientRect();
      const at = photo.getBoundingClientRect();
      scene.render({ ...scroll.current, time, picture: new DOMRect(at.x - box.x, at.y - box.y, at.width, at.height), zoom: at.width / photo.offsetWidth, pointer });
      canvas.style.opacity = '1';

      // One check per second: if a third of the frames came late, draw less.
      if (lightened) return;
      frames++;
      if (delta > 24) slow++;
      if (frames < 60) return;
      if (slow > 20) {
        scene.lighten();
        lightened = true;
      }
      frames = slow = 0;
    };
    const hidePhoto = () => {
      if (canvas.style.opacity === '1') photo.style.visibility = 'hidden';
    };

    const start = () => {
      signs.forEach((sign) => removeEventListener(sign, start));
      if (stopped || started) return;
      started = true;
      import('./scene')
        .then(({ createHeroScene }) => createHeroScene(canvas, innerWidth < 768))
        .then((created) => {
          if (stopped) return created.dispose();
          scene = created;
          scene.resize(canvas.clientWidth, canvas.clientHeight);
          size.observe(canvas);
          view.observe(canvas);
          addEventListener('pointermove', move, { passive: true });
          canvas.addEventListener('transitionend', hidePhoto);
          canvas.addEventListener('webglcontextlost', showPhoto);
          gsap.ticker.add(draw);
        })
        .catch(() => {}); // No 3D on this device: the photo and the service cards still tell the story.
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
      showPhoto();
      removeEventListener('pointermove', move);
      canvas.removeEventListener('transitionend', hidePhoto);
      canvas.removeEventListener('webglcontextlost', showPhoto);
      size.disconnect();
      view.disconnect();
      scene?.dispose();
    };
  }, [scroll, picture]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-500 motion-reduce:hidden" />;
}
