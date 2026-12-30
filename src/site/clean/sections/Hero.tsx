'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';
import { useRef, type ComponentType } from 'react';
import { Button } from '@/site/ui/Button';
import type { HeroMotion } from '../heroes/shared';
import type { CleanOf, HeroMotionName } from '../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Every page has its own motion. Only the one of the page is loaded. */
const motions: Record<HeroMotionName, ComponentType<HeroMotion>> = {
  secret: dynamic(() => import('../heroes/Secret').then((file) => file.Secret)),
  flip: dynamic(() => import('../heroes/Flip').then((file) => file.Flip)),
  calendar: dynamic(() => import('../heroes/Calendar').then((file) => file.Calendar)),
  traffic: dynamic(() => import('../heroes/Traffic').then((file) => file.Traffic)),
  sea: dynamic(() => import('../heroes/Sea').then((file) => file.Sea)),
  sand: dynamic(() => import('../heroes/Sand').then((file) => file.Sand)),
  resize: dynamic(() => import('../heroes/Resize').then((file) => file.Resize)),
  ribbon: dynamic(() => import('../heroes/Ribbon').then((file) => file.Ribbon)),
  shutter: dynamic(() => import('../heroes/Shutter').then((file) => file.Shutter)),
  censor: dynamic(() => import('../heroes/Censor').then((file) => file.Censor)),
  install: dynamic(() => import('../heroes/Install').then((file) => file.Install)),
  beams: dynamic(() => import('../heroes/Beams').then((file) => file.Beams)),
  posters: dynamic(() => import('../heroes/Posters').then((file) => file.Posters)),
  pick: dynamic(() => import('../heroes/Pick').then((file) => file.Pick)),
  chalk: dynamic(() => import('../heroes/Chalk').then((file) => file.Chalk)),
  noir: dynamic(() => import('../heroes/Noir').then((file) => file.Noir)),
  dusk: dynamic(() => import('../heroes/Dusk').then((file) => file.Dusk)),
  boxes: dynamic(() => import('../heroes/Boxes').then((file) => file.Boxes)),
};

/** The first screen: one photo, one headline, one button. While scrolling, the words make room for the `motion` that belongs to the photo. */
export function Hero({ before, title, more, image, color, motion, action, middle = 0.8 }: CleanOf<'hero'>) {
  const root = useRef<HTMLElement>(null);
  const Motion = motions[motion];

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-words]', { autoAlpha: 0, y: -80, ease: 'power1.in', scrollTrigger: { trigger: root.current, start: 'top top', end: '+=50%', scrub: 0.6 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="text-white motion-safe:h-[240svh]" style={{ background: color }}>
      <div className="relative isolate h-svh min-h-[34rem] overflow-hidden motion-safe:sticky motion-safe:top-0">
        {/* On phones the photo stands under the headline and flows into the color above it. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: color }}>
          <div className="absolute inset-x-0 bottom-0 h-[min(62%,calc(100svh-23rem))] max-lg:[mask-image:linear-gradient(transparent,#000_26%)] lg:h-full">
            <picture>
              <source media="(max-width: 767px)" srcSet={image.replace('.avif', '-small.avif')} />
              <img src={image} alt="" fetchPriority="high" className="size-full object-cover" style={{ objectPosition: `${middle * 100}% 0%` }} />
            </picture>
          </div>
          {/* In the same layer as the photo, so its light and shadow mix with it. */}
          <Motion image={image} color={color} middle={middle} />
        </div>
        <div data-words className="flex h-full flex-col items-start px-5 pt-24 md:px-12 lg:justify-center lg:pt-20">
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
