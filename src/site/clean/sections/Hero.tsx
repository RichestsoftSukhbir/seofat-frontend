'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { Button } from '@/site/ui/Button';
import type { HeroMotion } from '../heroes/shared';
import type { CleanOf, HeroMotionName } from '../types';

/** Every page has its own motion. Only the one of the page is loaded. */
const motions: Record<HeroMotionName, ComponentType<HeroMotion>> = {
  secret: dynamic(() => import('../heroes/Secret').then((file) => file.Secret)),
  flip: dynamic(() => import('../heroes/Flip').then((file) => file.Flip)),
  tiles: dynamic(() => import('../heroes/Tiles').then((file) => file.Tiles)),
  bands: dynamic(() => import('../heroes/Bands').then((file) => file.Bands)),
  rise: dynamic(() => import('../heroes/Rise').then((file) => file.Rise)),
  wind: dynamic(() => import('../heroes/Wind').then((file) => file.Wind)),
  cut: dynamic(() => import('../heroes/Cut').then((file) => file.Cut)),
  lid: dynamic(() => import('../heroes/Lid').then((file) => file.Lid)),
  print: dynamic(() => import('../heroes/Print').then((file) => file.Print)),
  censor: dynamic(() => import('../heroes/Censor').then((file) => file.Censor)),
  handset: dynamic(() => import('../heroes/Handset').then((file) => file.Handset)),
  spots: dynamic(() => import('../heroes/Spots').then((file) => file.Spots)),
  posters: dynamic(() => import('../heroes/Posters').then((file) => file.Posters)),
  focus: dynamic(() => import('../heroes/Focus').then((file) => file.Focus)),
  page: dynamic(() => import('../heroes/Page').then((file) => file.Page)),
  blinds: dynamic(() => import('../heroes/Blinds').then((file) => file.Blinds)),
  doors: dynamic(() => import('../heroes/Doors').then((file) => file.Doors)),
  columns: dynamic(() => import('../heroes/Columns').then((file) => file.Columns)),
};

/** The first screen: one photo, one headline, one button. Nothing is held: the page scrolls on at once, and the photo leaves with its own `motion`. */
export function Hero({ before, title, more, image, color, motion, action, middle = 0.8 }: CleanOf<'hero'>) {
  const Motion = motions[motion];

  return (
    <section className="text-white" style={{ background: color }}>
      <link rel="preload" as="image" type="image/avif" media="(max-width: 767px)" href={image.replace('.avif', '-small.avif')} fetchPriority="high" />
      <link rel="preload" as="image" type="image/avif" media="(min-width: 768px)" href={image} fetchPriority="high" />
      <div className="relative isolate h-svh min-h-[34rem] overflow-hidden">
        {/* On phones the photo stands under the headline and flows into the color above it. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: color }}>
          <div className="absolute inset-x-0 bottom-0 h-[min(62%,calc(100svh-23rem))] max-lg:[mask-image:linear-gradient(transparent,#000_26%)] lg:h-full">
            <picture>
              <source media="(max-width: 767px)" srcSet={image.replace('.avif', '-small.avif')} />
              <img src={image} alt="" fetchPriority="high" decoding="sync" className="size-full object-cover" style={{ objectPosition: `${middle * 100}% 0%` }} />
            </picture>
          </div>
          {/* In the same layer as the photo, so its light and shadow mix with it. */}
          <Motion image={image} color={color} middle={middle} />
        </div>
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
