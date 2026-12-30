'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** A row of logos; the tiles turn over one after the other. */
export function Logos({ tone, title, text, logos }: Of<'logos'>) {
  const root = useRef<HTMLElement>(null);
  const dark = tone === 'dark';

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-tile]', { rotationX: -88, opacity: 0, transformPerspective: 900, transformOrigin: '50% 0%', duration: 0.9, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: '[data-tiles]', start: 'top 86%' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink px-3 py-14 text-white md:px-12 lg:py-20">
      <div className="px-2 md:px-0 lg:flex lg:items-end lg:justify-between lg:gap-12">
        <RevealHeadline size="heading" lines={[title]} className="text-balance" />
        {text && <p className="mt-3 max-w-[44ch] text-lead text-white/80">{text}</p>}
      </div>
      <ul data-tiles className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-10 lg:flex-nowrap lg:gap-4">
        {logos.map(({ name, image }) => (
          <li key={name} data-tile className={`h-28 w-[calc(50%-0.375rem)] rounded-2xl p-5 md:w-[calc(33.3%-0.5rem)] lg:h-40 lg:w-full ${dark ? 'bg-white/6 ring-1 ring-white/12' : 'bg-white'}`}>
            <img src={image} alt={name} loading="lazy" decoding="async" className={`size-full ${image.endsWith('.svg') ? 'object-contain lg:px-4 lg:py-5' : 'object-scale-down'}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
