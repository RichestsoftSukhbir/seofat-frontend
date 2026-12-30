'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { LivingPhoto } from '@/site/ui/LivingPhoto';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { scenes } from '../parts/scenes';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** A conversation behind frosted glass. The rules are written on glass panes that slide in front of it. */
export function Glass({ title, text, image, items }: Of<'glass'>) {
  const root = useRef<HTMLElement>(null);
  const still = useRef(0);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const panes = gsap.utils.toArray<HTMLElement>('[data-pane]', root.current);
        if (conditions!.wide) gsap.from(panes, { x: (index) => innerWidth * (0.28 + index * 0.16), stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '[data-panes]', start: 'top 98%', end: 'top 48%', scrub: 0.6 } });
        else panes.forEach((pane, index) => gsap.from(pane, { xPercent: index % 2 ? 60 : -60, ease: 'power1.out', scrollTrigger: { trigger: pane, start: 'top 100%', end: 'top 74%', scrub: 0.5 } }));
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate overflow-clip bg-[#151923] text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="sticky top-0 h-svh max-h-full">
          <LivingPhoto image={image} effect={scenes.frost} at={still} lazy />
          <div className="absolute inset-0 bg-[linear-gradient(#151923,rgb(5_7_12/0.5)_30%,rgb(5_7_12/0.05)_70%,#151923)]" />
        </div>
      </div>
      <div className="flex flex-col px-3 pt-20 pb-16 md:px-12 lg:min-h-svh lg:justify-between lg:pt-24 lg:pb-14">
        <div className="px-2 md:px-0 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-[4vw]">
          <RevealHeadline size="heading" lines={[title]} className="text-balance max-lg:text-[clamp(2.1rem,9vw,4rem)] lg:text-[min(4.1vw,9svh)]" />
          <p className="mt-5 leading-relaxed text-white/92 text-shadow-[0_1px_16px_#151923] lg:mt-1 lg:text-[min(1.3vw,2.6svh)] xl:leading-normal">
            <Rich text={text} />
          </p>
        </div>
        <ul data-panes className="mt-9 grid gap-3 md:grid-cols-2 lg:mt-12 lg:min-h-[min(21rem,42svh)] lg:grid-cols-4 lg:grid-rows-[1fr_auto] lg:gap-x-4 lg:gap-y-0">
          {items.map((item) => (
            <li key={item.title} data-pane className="rounded-2xl border border-white/25 bg-[linear-gradient(135deg,rgb(255_255_255/0.2),rgb(255_255_255/0.05)_45%,rgb(255_255_255/0.12))] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_1.5rem_3rem_rgb(0_0_0/0.3)] backdrop-blur-lg lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:p-6">
              <h3 className="font-display text-[clamp(1.6rem,6.6vw,2.25rem)] leading-tight uppercase lg:self-end lg:text-[min(2vw,4.4svh)]">{item.title}</h3>
              <p className="mt-2 leading-normal text-white/92 lg:text-[clamp(1rem,1.15vw,1.35rem)]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
