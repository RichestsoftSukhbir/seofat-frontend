'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import type { CleanOf } from '../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** The first screen: one photo, one headline, one button. Nothing is held: the page scrolls on at once. The photo stays whole, follows a little slower than the words and flows into the color of the next section. */
export function Hero({ before, title, more, image, color, action, middle = 0.8, low }: CleanOf<'hero'>) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-back]', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="text-white" style={{ background: color }}>
      <link rel="preload" as="image" type="image/avif" media="(max-width: 767px)" href={image.replace('.avif', '-small.avif')} fetchPriority="high" />
      <link rel="preload" as="image" type="image/avif" media="(min-width: 768px)" href={image} fetchPriority="high" />
      <div className="relative isolate h-svh min-h-[34rem] overflow-hidden">
        {/* On phones the photo stands under the headline and flows into the color above it. */}
        <div data-back aria-hidden className="pointer-events-none absolute inset-0 -z-20" style={{ background: color }}>
          <div className="absolute inset-x-0 bottom-0 h-[min(62%,calc(100svh-23rem))] max-lg:[mask-image:linear-gradient(transparent,#000_26%)] lg:h-full">
            <picture>
              <source media="(max-width: 767px)" srcSet={image.replace('.avif', '-small.avif')} />
              <img src={image} alt="" fetchPriority="high" decoding="sync" className="size-full object-cover" style={{ objectPosition: `${middle * 100}% 0%` }} />
            </picture>
          </div>
        </div>
        <div aria-hidden className={`pointer-events-none absolute inset-x-0 -bottom-px -z-10 ${low ? 'h-[7%]' : 'h-[16%] lg:h-[26%]'}`} style={{ background: `linear-gradient(transparent, ${color})` }} />
        <div className="flex h-full flex-col items-start px-5 pt-24 md:px-12 lg:justify-center lg:pt-20">
          <h1 className="rise font-display uppercase">
            {before?.map((line) => (
              <span key={line} className="mb-1 block text-[clamp(1.5rem,7vw,3.5rem)] leading-[1.08] lg:text-[min(3.5vw,7.4svh)] lg:whitespace-nowrap">
                {line}{' '}
              </span>
            ))}
            {title.map((line) => (
              <span key={line} className="block text-[clamp(2.9rem,14.2vw,7rem)] leading-[1.02] text-lime lg:text-[min(7.6vw,16svh)] lg:whitespace-nowrap">
                {line}{' '}
              </span>
            ))}
            {more.map((line) => (
              <span key={line} className="mt-1 block text-[clamp(1.5rem,7vw,3.5rem)] leading-[1.08] lg:text-[min(3.5vw,7.4svh)] lg:whitespace-nowrap">
                {line}{' '}
              </span>
            ))}
          </h1>
          <Button href={action.href} className="mt-5 max-w-full max-md:!px-4 max-md:!text-[clamp(0.75rem,3.4vw,1rem)] lg:mt-8">
            {action.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
