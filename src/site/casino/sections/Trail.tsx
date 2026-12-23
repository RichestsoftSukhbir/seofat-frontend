'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Chip } from '../parts/Chip';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** A row for every point. A chip rolls along the line and stops at its name. */
export function Trail({ title, text, items, end }: Of<'trail'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-row]', root.current).forEach((row) => {
          const chip = row.querySelector<HTMLElement>('[data-chip]')!;
          gsap
            .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: row, start: 'top 98%', end: 'top 58%', scrub: 0.5 } })
            // It rolls without sliding: the turn fits the way it goes.
            .from(chip, { x: () => innerWidth * 0.9, rotation: () => (innerWidth * 0.9 * 360) / (Math.PI * chip.offsetWidth) }, 0)
            .from(row.querySelectorAll('h3, p'), { x: 90, autoAlpha: 0, stagger: 0.1 }, 0.25);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-cream px-5 py-20 text-ink md:px-12 lg:py-24">
      <div className={title.length > 32 ? '' : 'lg:flex lg:items-end lg:justify-between lg:gap-[5vw]'}>
        <RevealHeadline size="heading" accent="text-suit" lines={[title]} className="lg:shrink-0 lg:text-[clamp(2.75rem,4.2vw,5.5rem)]" />
        <p className={`mt-5 ${title.length > 32 ? 'max-w-[75ch]' : 'max-w-[52ch] lg:mt-0 lg:pb-1'}`}>{text}</p>
      </div>
      <ul className="mt-8 border-b-2 border-ink/15 lg:mt-10">
        {items.map((item) => (
          <li key={item.title} data-row className="grid grid-cols-[3.5rem_1fr] items-center gap-x-4 border-t-2 border-ink/15 py-4 lg:grid-cols-[4.5rem_1fr_1.25fr] lg:gap-x-8 lg:py-4">
            <span data-chip aria-hidden className="row-span-2 self-start lg:row-span-1 lg:self-center">
              <Chip className="size-14 lg:size-18" />
            </span>
            <h3 className="font-display text-2xl leading-tight uppercase lg:text-[clamp(1.5rem,2.5vw,3rem)]">{item.title}</h3>
            <p className="max-lg:mt-1.5">{item.text}</p>
          </li>
        ))}
      </ul>
      {end && <p className="mt-8 max-w-[75ch] text-lead">{end}</p>}
    </section>
  );
}
