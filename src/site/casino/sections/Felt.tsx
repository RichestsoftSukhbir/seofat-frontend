'use client';

import { gsap } from 'gsap';
import { useEffect, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { Chip } from '../parts/Chip';
import { useSteps } from '../parts/useProgress';
import type { Of } from '../types';

/** A betting table. The chip moves to the next field as the page scrolls, and to any field that is clicked. */
export function Felt({ title, text, items }: Of<'felt'>) {
  const root = useRef<HTMLElement>(null);
  const chip = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(root, items.length, true);

  useEffect(() => {
    const field = root.current!.querySelectorAll<HTMLElement>('[data-field]')[active];
    const place = () => {
      const size = chip.current!.offsetWidth;
      return { x: field.offsetLeft + field.offsetWidth - size * 1.12, y: field.offsetTop + size * 0.14 };
    };
    const { x, y } = place();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const move = gsap.timeline({ defaults: { duration: still ? 0 : 0.75, ease: 'power3.inOut' } });
    move.to(chip.current, { x, y, rotation: `+=${still ? 0 : 200}` }, 0);
    if (!still) move.to(chip.current!.firstElementChild, { keyframes: { scale: [1, 1.45, 1] }, ease: 'none' }, 0);
    const again = () => gsap.set(chip.current, place());
    addEventListener('resize', again);
    return () => {
      removeEventListener('resize', again);
      move.kill();
    };
  }, [active]);

  return (
    <section ref={root} className="bg-felt text-white motion-safe:lg:h-[270svh]">
      <div className="flex flex-col justify-center overflow-hidden lg:min-h-svh bg-[radial-gradient(75%_75%_at_50%_45%,#14604a,var(--color-felt)_60%,#062219)] px-3 pt-16 pb-16 short:pt-21 short:pb-6 motion-safe:lg:sticky motion-safe:lg:top-0 md:px-12 lg:pt-24">
        <RevealHeadline size="heading" lines={[title]} className="px-2 max-md:text-[clamp(1.9rem,8.6vw,3rem)] lg:px-0" />
        {text && <p className="mt-3 max-w-[70ch] px-2 lg:px-0">{text}</p>}
        <div className="relative mt-5 lg:mt-8 short:mt-4">
          <ul className="grid overflow-hidden rounded-3xl border-2 border-cream/70 bg-cream/70 gap-0.5 lg:grid-cols-3">
            {items.map(({ title: name, text: words }, index) => (
              <li
                key={name}
                data-field
                onClick={() => go(index)}
                className={`cursor-pointer px-4 py-2.5 transition-colors duration-500 lg:min-h-[min(15rem,29svh)] lg:p-6 short:min-h-0 short:p-4.5 ${index === active ? 'bg-[#1b7158]' : 'bg-[#0f4b39]'}`}
              >
                <h3 className="pr-12 font-display text-xl leading-tight uppercase lg:pr-20 lg:text-[clamp(1.4rem,2vw,2.2rem)]">{name}</h3>
                <p className="mt-1 pr-10 text-[0.9375rem] leading-snug text-white/90 lg:mt-3 lg:pr-0 lg:text-body lg:leading-normal short:mt-2 short:text-base short:leading-snug">
                  <Rich text={words} />
                </p>
              </li>
            ))}
          </ul>
          <div ref={chip} aria-hidden className="pointer-events-none absolute top-0 left-0 size-11 lg:size-18">
            <div className="size-full drop-shadow-[0_6px_8px_rgb(0_0_0/0.5)]">
              <Chip className="size-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
