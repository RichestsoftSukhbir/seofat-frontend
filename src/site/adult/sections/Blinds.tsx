'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Window blinds with pink light behind them. Every slat turns towards you and shows one point. */
export function Blinds({ title, text, items, action }: Of<'blinds'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-slat]', root.current).forEach((slat) => {
          gsap.fromTo(slat, { rotationX: -86 }, { rotationX: 0, ease: 'power1.out', scrollTrigger: { trigger: slat.parentElement, start: 'top 98%', end: 'top 66%', scrub: 0.4 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-blush px-3 pt-16 pb-16 text-ink md:px-12 lg:pt-24 lg:pb-24 short:pt-20">
      <div className="px-2 md:px-0">
        <RevealHeadline size="title" accent="text-[#d81b60]" lines={[title]} className="text-balance lg:text-[clamp(3rem,5vw,6rem)]" />
        {text && <p className="mt-4 max-w-[80ch] text-lead">{text}</p>}
      </div>
      <div className="relative mt-8 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_50%,#fff,#ff8db6_35%,var(--color-rose)_70%)] p-2 lg:mt-10 lg:p-3">
        <ul className="relative grid gap-1.5 lg:gap-2">
          {items.map((item) => (
            <li key={item.title} className="[perspective:60rem]">
              <div data-slat className="group rounded-md bg-[linear-gradient(#431433,#2b0c22_55%,#1b0c1c)] px-4 py-3.5 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.2)] will-change-transform lg:grid lg:min-h-[4.25rem] lg:grid-cols-[34%_1fr] lg:items-center lg:gap-8 lg:px-8 lg:py-2.5">
                <h3 className="font-display text-[1.45rem] leading-tight uppercase transition-[color,translate] duration-300 lg:text-[clamp(1.3rem,1.85vw,2.4rem)] lg:group-hover:translate-x-2 lg:group-hover:text-lime">{item.title}</h3>
                <p className="mt-1 text-base leading-normal text-white/85 lg:mt-0">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        {/* The two cords that hold the slats */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-[33.5%] w-0.5 bg-white/35 max-lg:hidden" />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-[1.6%] w-0.5 bg-white/35 max-lg:hidden" />
      </div>
      {action && (
        <Button href={action.href} tone="ink" className="mt-9 max-md:mx-2">
          {action.label}
        </Button>
      )}
    </section>
  );
}
