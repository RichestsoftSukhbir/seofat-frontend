'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Suit } from '../parts/Suit';
import { isRed, suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Four giant playing cards. Each one is laid on the one before, a little askew. */
export function Suits({ title, text, items }: Of<'suits'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', root.current);
        cards.forEach((card, index) => {
          if (index) gsap.from(card, { rotation: index % 2 ? 7 : -7, ease: 'none', scrollTrigger: { trigger: card.parentElement, start: 'top bottom', end: 'top 20%', scrub: 0.4 } });
          gsap.from(card.querySelector('[data-suit]'), { scale: 0.5, rotation: -40, ease: 'none', scrollTrigger: { trigger: card.parentElement, start: 'top 90%', end: 'top 15%', scrub: 0.6 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink px-3 py-20 text-white md:px-12 lg:py-28">
      <div className="px-2 lg:flex lg:items-end lg:justify-between lg:gap-[5vw] lg:px-0">
        <RevealHeadline size="heading" lines={[title]} className="lg:max-w-[20ch] lg:shrink-0" />
        <p className="mt-5 max-w-[58ch] text-white/85 lg:mt-0">{text}</p>
      </div>
      <ol className="mt-10 grid gap-5 lg:mt-14">
        {items.map((item, index) => {
          const suit = suitNames[index % 4];
          return (
            <li key={item.title} style={{ '--n': index } as CSSProperties} className="motion-safe:sticky motion-safe:top-[calc(5.5rem+var(--n)*0.75rem)]">
              <div data-card className={`relative isolate overflow-hidden rounded-3xl bg-cream p-6 shadow-[0_-0.5rem_2.5rem_rgb(0_0_0/0.35)] md:p-12 lg:flex lg:min-h-[min(29rem,100svh-10rem)] lg:flex-col lg:justify-center ${isRed(suit) ? 'text-suit' : 'text-ink'}`}>
                <div data-suit aria-hidden className="absolute -right-16 -bottom-14 -z-10 size-64 opacity-15 md:opacity-100 lg:top-1/2 lg:right-[3vw] lg:bottom-auto lg:mt-[-14vw] lg:size-[28vw]">
                  <Suit name={suit} className="size-full" />
                </div>
                <h3 className="max-w-[16ch] font-display text-heading uppercase lg:text-[clamp(2.75rem,4.4vw,5.25rem)]">{item.title}</h3>
                <ul className="mt-5 grid gap-2.5 text-ink lg:mt-7 lg:max-w-[52%]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3.5 lg:text-lead">
                      <Suit name={suit} className={`mt-[0.35em] size-4 shrink-0 ${isRed(suit) ? 'text-suit' : ''}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
