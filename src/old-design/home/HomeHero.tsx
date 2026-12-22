'use client';

import { useEffect, useRef } from 'react';
import { Button } from '../Button';
import { segment, useProgress } from '../useProgress';

const THIN = 'Thin traffic';

/**
 * Hairline letters that fatten near the pointer, then gain weight with scroll until the line fills the screen.
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const wake = useRef(() => {});

  useProgress(root, (p) => {
    scroll.current = segment(p, 0.02, 0.8);
    const out = segment(p, 0, 0.3);
    Object.assign(intro.current!.style, { opacity: 1 - out, transform: `translateX(${out * 120}px)` });
    intro.current!.style.visibility = out === 1 ? 'hidden' : 'visible';
    wake.current();
  });

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = [...line.current!.children] as HTMLElement[];
    const weights = letters.map(() => 190);
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const draw = () => {
      let moving = false;
      const boxes = letters.map((letter) => letter.getBoundingClientRect());
      letters.forEach((letter, i) => {
        const box = boxes[i];
        let near = 0;
        if (pointer) {
          const dx = pointer.x - (box.left + box.width / 2);
          const dy = Math.max(0, Math.abs(pointer.y - (box.top + box.height / 2)) - box.height / 2);
          near = Math.max(0, 1 - Math.hypot(dx, dy) / 200);
        }
        const target = Math.max(190 + 660 * scroll.current, 190 + 560 * near * near);
        const step = (target - weights[i]) * 0.14;
        if (Math.abs(step) > 0.4) {
          moving = true;
          weights[i] += step;
          letter.style.fontWeight = weights[i].toFixed(0);
        }
      });
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    wake.current = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer = { x: event.clientX, y: event.clientY };
      wake.current();
    };
    const node = root.current!;
    node.addEventListener('pointermove', move);
    wake.current();
    return () => {
      node.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
      wake.current = () => {};
    };
  }, []);

  return (
    <section ref={root} className="bg-lime text-ink motion-safe:h-[210svh]">
      <div className="relative flex min-h-svh flex-col justify-end gap-[2svh] overflow-hidden px-4 pt-28 pb-6 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-8">
        <h1 aria-label="Thin traffic ends here" className="flex flex-col gap-[2.5svh] uppercase [font-family:var(--font-anybody)]">
          <span ref={line} className="flex text-[min(27vw,86svh)] max-md:flex-wrap max-md:gap-y-[2svh] max-md:text-[min(45vw,28svh)] leading-[0.72] font-[190] [font-stretch:50%]">
            {[...THIN].map((letter, i) => (
              <span key={i} aria-hidden className={letter === ' ' ? 'max-md:h-0 max-md:basis-full' : undefined}>
                {letter === ' ' ? '\u00a0' : letter}
              </span>
            ))}
          </span>{' '}
          <span className="block text-[10.55vw] leading-[0.76] font-[900] whitespace-nowrap [font-stretch:150%]">Ends here</span>
        </h1>
        <div
          ref={intro}
          className="order-first max-w-md max-md:mb-3 md:absolute md:top-[30%] md:right-8 md:order-none lg:right-16 lg:max-w-lg"
        >
          <p className="text-lg font-medium md:text-xl lg:text-2xl lg:leading-snug">
            SEOFAT is an SEO and digital marketing agency. We put weight behind your pages, content and links, so your
            brand takes up more room in search.
          </p>
          <div className="mt-6">
            <Button tone="ink">Fatten my traffic</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
