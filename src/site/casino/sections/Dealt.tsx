'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Suit } from '../parts/Suit';
import { suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/**
 * Photo cards that lie on one pile, get dealt to their places and form a checkerboard: photo above, photo below, light, dark.
 * Phones: one row to swipe, so the section stays short.
 */
export function Dealt({ title, text, listTitle, items }: Of<'dealt'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      const media = gsap.matchMedia();
      media.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
        const table = root.current!.querySelector<HTMLElement>('[data-table]')!;
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', table);
        const timeline = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: table, start: 'top 88%', end: 'top 8%', scrub: 0.5, invalidateOnRefresh: true } });
        cards.forEach((card, index) => {
          // From the pile in the middle of the first row.
          timeline.from(
            card,
            {
              x: () => table.offsetWidth / 2 - card.offsetLeft - card.offsetWidth / 2,
              y: () => cards[1].offsetTop - card.offsetTop + 60 - index * 6,
              rotation: index % 2 ? 9 - index : index - 8,
              duration: 1,
            },
            0.25 + index * 0.22,
          );
        });
      });
      media.add('(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-card]', { x: 160, rotation: 10, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '[data-table]', start: 'top 80%' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink bg-[radial-gradient(60%_45%_at_50%_62%,#4a0a18,transparent)] py-20 text-white lg:px-12 lg:py-24">
      <div className="px-5 md:px-12 lg:px-0 lg:text-center">
        <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.4rem,11vw,4rem)] lg:mx-auto lg:max-w-[70vw] lg:text-[min(6vw,12svh)]" />
        <p className="mt-5 max-w-[68ch] text-white/85 lg:mx-auto">{text}</p>
      </div>
      <ul
        data-table
        className="relative mt-9 flex snap-x snap-mandatory scroll-px-3 [scrollbar-width:none] gap-3 overflow-x-auto px-3 pb-2 md:scroll-px-12 md:px-12 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {items.map((item, index) => {
          // Checkerboard over three columns.
          const odd = index % 2 === 1;
          return (
            <li
              key={item.title}
              data-card
              style={{ zIndex: items.length - index }}
              className={`group flex w-[82vw] max-w-[24rem] shrink-0 snap-start flex-col overflow-hidden rounded-3xl shadow-[0_1rem_2.5rem_rgb(0_0_0/0.35)] lg:w-auto lg:max-w-none ${odd ? 'bg-[#232733] text-white lg:flex-col-reverse' : 'bg-cream text-ink'}`}
            >
              <div className="relative h-40 shrink-0 overflow-hidden lg:h-auto lg:min-h-36 lg:flex-1 2xl:min-h-60">
                <img src={item.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-[scale,filter] duration-700 ease-out group-hover:scale-106 group-hover:brightness-115 motion-reduce:transition-none" />
              </div>
              <div className="p-5 md:p-6 xl:p-7 short:p-5.5">
                <h3 className="font-display text-[1.7rem] leading-[1.1] uppercase lg:text-[clamp(1.6rem,2.1vw,2.6rem)]">{item.title}</h3>
                <p className="mt-3 text-base leading-normal">
                  <Rich text={item.text} />
                </p>
                <h4 className={`mt-4 border-t pt-3.5 font-bold ${odd ? 'border-white/20 text-lime' : 'border-ink/20 text-suit'}`}>{listTitle}</h4>
                <ul className="mt-2 grid gap-1.5">
                  {item.points.map((point, place) => (
                    <li key={point} className="flex gap-2.5 text-base leading-snug">
                      <Suit
                        name={suitNames[index % 4]}
                        className={`mt-[0.2em] size-3.5 shrink-0 transition-[rotate,scale] duration-500 ease-out group-hover:scale-125 group-hover:rotate-360 motion-reduce:transition-none ${odd ? 'text-lime' : 'text-suit'} ${['', 'delay-50', 'delay-100', 'delay-150', 'delay-200'][place] ?? ''}`}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
