'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** One picture in the middle, the points left and right of it. They come out from behind the picture, pair by pair. */
export function Around({ title, text, image, items, end, action }: CleanOf<'around'>) {
  const root = useRef<HTMLElement>(null);
  const half = Math.ceil(items.length / 2);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const scrollTrigger = { trigger: '[data-stage]', start: 'top 85%', end: 'top 25%', scrub: 0.6 };
        gsap.from('[data-picture]', { yPercent: 16, rotationY: -28, transformPerspective: 1200, ease: 'none', scrollTrigger });
        if (!conditions!.wide) return;
        gsap.utils.toArray<HTMLElement>('[data-side]', root.current).forEach((side, index) => {
          gsap.from(side.children, { x: index ? -260 : 260, opacity: 0, stagger: 0.25, ease: 'power1.out', scrollTrigger });
        });
      });
    },
    { scope: root },
  );

  const side = (from: number, to: number) => (
    <ul data-side className="grid gap-x-5 gap-y-5 sm:max-lg:grid-cols-2 lg:gap-y-[3.2svh]">
      {items.slice(from, to).map((item) => (
        <li key={item.title} className="border-t border-white/20 pt-3.5">
          <h3 className="text-[1.25rem] leading-tight font-bold lg:text-[clamp(1.2rem,1.55vw,1.9rem)]">{item.title}</h3>
          <p className="mt-1.5 leading-normal text-white/78">
            <Rich text={item.text} />
          </p>
        </li>
      ))}
    </ul>
  );

  return (
    <section ref={root} className="overflow-clip bg-ink px-5 py-16 text-white md:px-12 lg:py-20">
      <div className="mx-auto text-center">
        <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.4rem,10.6vw,4rem)] lg:text-[clamp(2.75rem,4.6vw,6rem)]" />
        {text && (<p className="mx-auto mt-3 max-w-[78ch] text-white/80 lg:text-body">
          <Rich text={text} />
        </p>)}
      </div>
      <div data-stage className="mt-6 grid gap-y-5 lg:mt-8 lg:grid-cols-[1fr_minmax(0,30vw)_1fr] lg:items-center lg:gap-[3vw]">
        {side(0, half)}
        <img data-picture src={image} alt="" loading="lazy" decoding="async" className="relative z-10 mx-auto aspect-[2/3] h-[56svh] max-h-[32rem] w-auto max-w-full [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent),linear-gradient(#000_80%,transparent)] [mask-composite:intersect] object-cover mix-blend-lighten max-lg:order-first lg:h-auto lg:max-h-[52rem] lg:w-full" />
        {side(half, items.length)}
      </div>
      {(end || action) && (
        <div className="mt-9 text-center">
          {end && (
            <p className="mx-auto max-w-[72ch] text-lead">
              <Rich text={end} />
            </p>
          )}
          {action && (
            <Button href={action.href} className="mt-5">
              {action.label}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
