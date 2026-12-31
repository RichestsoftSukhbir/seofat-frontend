'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Photo cards in a calm grid. They tumble up from below, each from a different side. */
export function Cards({ title, text, items }: CleanOf<'cards'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        gsap.utils.toArray<HTMLElement>('[data-card]', root.current).forEach((card, index) => {
          const side = index % 4 < 2 ? -1 : 1;
          const from = conditions!.wide ? { y: 220 + (index % 4 === 1 || index % 4 === 2 ? 90 : 0), rotationX: -48, rotationY: 22 * side, rotationZ: 6 * side } : { y: 80, rotationX: -30 };
          gsap.from(card, { ...from, transformPerspective: 1200, transformOrigin: '50% 0', ease: 'power1.out', scrollTrigger: { trigger: card.parentElement, start: 'top 105%', end: 'top 62%', scrub: 0.6 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-ink px-3 py-16 text-white md:px-12 lg:py-24">
      <div className="px-2 md:px-0 lg:grid lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-[5vw]">
        <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.4rem,10.6vw,4rem)] lg:text-[clamp(3rem,5.2vw,6.5rem)]" />
        {text && <p className="mt-4 text-white/80 lg:text-body">{text}</p>}
      </div>
      <ul className="mt-9 grid gap-3 max-sm:-mx-3 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-3 max-sm:[scrollbar-width:none] max-sm:*:w-[82%] max-sm:*:shrink-0 max-sm:*:snap-center sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
        {items.map((item) => (
          <li key={item.title}>
            <article data-card className="group h-full overflow-hidden rounded-3xl bg-white/6">
              <div className="aspect-[16/11] overflow-hidden [mask-image:linear-gradient(#000_55%,transparent)]">
                <img src={item.image} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-[filter] duration-500 group-hover:brightness-125" />
              </div>
              <div className="p-5 pt-1 lg:p-6 lg:pt-1">
                <h3 className="text-[1.375rem] leading-tight font-bold transition-colors duration-300 group-hover:text-lime lg:text-[clamp(1.25rem,1.6vw,1.9rem)]">{item.title}</h3>
                <p className="mt-2.5 leading-normal text-white/78">{item.text}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
