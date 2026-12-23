'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';
import type { RingScene } from './scene';
import type { RingCard } from './scene/cards';

type Props = { cards: RingCard[]; front: number; shape: number; turn: () => number; scene: RefObject<RingScene | null> };

/** Loads the 3D room before the section is reached, in a quiet moment, and draws it only while it can be seen. */
export function RingCanvas({ cards, front, shape, turn, scene }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wanted = useRef(shape);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    wanted.current = shape;
    scene.current?.show(shape);
  }, [shape, scene]);
  useEffect(() => scene.current?.refresh(), [front, scene]);

  useEffect(() => {
    let [gone, near, loading] = [false, false, false];
    const element = canvas.current!;
    const load = async () => {
      const { createRing } = await import('./scene');
      const family = (name: string) => getComputedStyle(element).getPropertyValue(name).trim();
      const fonts = { display: `${family('--font-anton')}, Impact, sans-serif`, text: `${family('--font-google-sans-flex')}, sans-serif` };
      await Promise.all([document.fonts.load(`96px ${fonts.display}`), document.fonts.load(`38px ${fonts.text}`)]).catch(() => {});
      if (gone) return;
      const ring = await createRing(element, { cards, first: wanted.current, turn, fonts, stopped: () => gone });
      if (!ring) return;
      if (gone) return ring.stop();
      scene.current = ring;
      ring.show(wanted.current);
      ring.run(near);
      element.style.opacity = '1';
    };
    const start = () => {
      if (loading) return;
      loading = true;
      removeEventListener('scroll', wait);
      load().catch(() => gone || setFailed(true));
    };
    // Starting 3D takes the browser a moment. Within three screens of the section it waits until the visitor stops scrolling,
    // and only when the section is almost there it starts anyway.
    let quiet: ReturnType<typeof setTimeout>;
    const wait = () => {
      clearTimeout(quiet);
      quiet = setTimeout(start, 200);
    };
    const far = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(quiet);
        removeEventListener('scroll', wait);
        if (loading || !entry.isIntersecting) return;
        addEventListener('scroll', wait, { passive: true });
        wait();
      },
      { rootMargin: '300% 0px' },
    );
    const close = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        scene.current?.run(near);
        if (near) start();
      },
      { rootMargin: '40% 0px' },
    );
    far.observe(element);
    close.observe(element);
    return () => {
      gone = true;
      clearTimeout(quiet);
      removeEventListener('scroll', wait);
      far.disconnect();
      close.disconnect();
      scene.current?.stop();
      scene.current = null;
    };
  }, [cards, turn, scene]);

  return (
    <>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full opacity-0 transition-opacity duration-700" />
      {/* Without 3D the picture of the chosen project is shown. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {failed && <img src={cards[front].image} alt="" draggable={false} className="absolute inset-0 m-auto h-4/5 rounded-3xl object-cover max-md:w-4/5" />}
    </>
  );
}
