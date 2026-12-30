'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Suit } from '../parts/Suit';
import { suitNames } from '../parts/suits';
import { Outside } from '../parts/Outside';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Paper with teeth at the lower edge, like a torn slip. */
const torn = { mask: 'conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 1.25rem 100%' };

/** Long printed slips, one per service. Computers: the row runs sideways with the scroll. Phones: a row to swipe. */
export function Slips({ title, text, items, end }: Of<'slips'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      const media = gsap.matchMedia();
      media.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
        const row = root.current!.querySelector<HTMLElement>('[data-row]')!;
        const run = gsap.fromTo(row, { x: 0 }, { x: () => innerWidth - row.scrollWidth, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } });
        gsap.utils.toArray<HTMLElement>('[data-slip]', row).forEach((slip) => {
          // It comes out of the printer at the top while it moves in, and is complete once the whole slip is on the screen.
          if (slip.offsetLeft > innerWidth * 0.9) gsap.fromTo(slip.firstElementChild, { yPercent: -101 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: slip, containerAnimation: run, start: 'left 100%', end: 'right 100%', scrub: true } });
          else gsap.from(slip.firstElementChild, { yPercent: -101, duration: 1.1, ease: 'steps(14)', scrollTrigger: { trigger: root.current, start: 'top 45%' } });
        });
      });
      media.add('(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-slip] > div', { yPercent: -101, duration: 1.2, stagger: 0.15, ease: 'steps(16)', scrollTrigger: { trigger: '[data-slips]', start: 'top 80%' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} style={{ '--slips': items.length } as CSSProperties} className="bg-suit text-white motion-safe:lg:h-[calc(100svh+var(--slips)*32svh)]">
      <div className="overflow-clip bg-[radial-gradient(80%_80%_at_40%_30%,#d81a38,var(--color-suit)_50%,#8d0a1e)] py-16 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:flex motion-safe:lg:h-svh motion-safe:lg:items-center motion-safe:lg:pt-24 motion-safe:lg:pb-8">
        <div data-row className="motion-safe:lg:flex motion-safe:lg:w-max motion-safe:lg:gap-6 motion-safe:lg:will-change-transform">
        <div className="px-5 md:px-12 motion-safe:lg:flex motion-safe:lg:w-[calc(38vw+3rem)] motion-safe:lg:shrink-0 motion-safe:lg:flex-col motion-safe:lg:justify-center motion-safe:lg:pr-[3vw]">
          <RevealHeadline size="title" accent="text-white" lines={[title]} className={title.length > 34 ? 'motion-safe:lg:text-[min(4.6vw,9svh)]' : 'motion-safe:lg:text-[min(6.6vw,14svh)]'} />
          {text && <p className="mt-4 max-w-[60ch] motion-safe:lg:mt-5 motion-safe:lg:max-w-[46ch] short:text-base">{text}</p>}
        </div>
        <ul data-slips className="flex snap-x snap-mandatory scroll-px-3 [scrollbar-width:none] gap-3 px-3 max-lg:mt-8 max-lg:overflow-x-auto md:max-lg:scroll-px-12 md:px-12 motion-reduce:lg:mt-10 motion-reduce:lg:flex-wrap lg:gap-6 motion-safe:lg:pl-0">
          {items.map((item, index) => (
            <li key={item.title} data-slip className="w-[82vw] max-w-[24rem] shrink-0 snap-start overflow-hidden drop-shadow-[0_1rem_1.4rem_rgb(60_0_10/0.4)] lg:w-[min(25rem,31vw)] lg:max-w-none">
              <div style={torn} className="flex h-full min-h-[27rem] flex-col bg-cream px-6 pt-6 pb-10 text-ink lg:min-h-[min(36rem,72svh)] lg:px-8 lg:pt-7">
                <div aria-hidden className="flex items-center justify-between border-b-2 border-dashed border-ink/25 pb-4">
                  <img src="/assets/images/seo-fat.svg" alt="" className="h-8 rounded-md bg-ink px-2 py-1.5" />
                  <Suit name={suitNames[index % 4]} className={`size-7 ${index % 2 ? 'text-suit' : ''}`} />
                </div>
                <h3 className="mt-5 font-display text-[1.7rem] leading-[1.1] uppercase lg:text-[clamp(1.6rem,2vw,2.5rem)]">
                  <Outside href={item.href}>{item.title}</Outside>
                </h3>
                <p className="mt-3 mb-6 text-base leading-normal 2xl:text-lg">
                  <Rich text={item.text} />
                </p>
                {item.note && <p className="mb-6 border-t-2 border-dashed border-ink/25 pt-4 font-semibold">{item.note}</p>}
                <div aria-hidden className="mt-auto h-10 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_2px,transparent_2px_5px,var(--color-ink)_5px_6px,transparent_6px_11px,var(--color-ink)_11px_15px,transparent_15px_17px)]" />
              </div>
            </li>
          ))}
          {end && <li className="flex w-[82vw] max-w-[24rem] shrink-0 snap-start items-center px-4 text-lead font-semibold lg:w-[30vw]">{end}</li>}
        </ul>
        </div>
      </div>
    </section>
  );
}
