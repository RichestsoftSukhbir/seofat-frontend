'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { RollingNumber } from '@/site/ui/RollingNumber';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** What it costs: two rolling prices, and one object that hops in. */
export function Cost({ title, from, to, unit, texts, image, action }: CleanOf<'cost'>) {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useSectionMotion(
    () => {
      ScrollTrigger.create({ trigger: '[data-prices]', start: 'top 85%', once: true, onEnter: () => setSeen(true) });
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '[data-thing]', start: 'top 88%' } })
          .from('[data-thing]', { xPercent: 60, duration: 1.1, ease: 'power2.out' })
          .fromTo('[data-thing]', { yPercent: 0 }, { yPercent: -9, duration: 0.18, repeat: 5, yoyo: true, ease: 'power1.out' }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink px-3 py-3 md:px-12 lg:py-8">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[#ffb3cb] p-5 text-ink md:p-12 lg:pt-16 lg:pb-8 lg:min-h-[min(100svh-4rem,48rem)] lg:content-center">
        <img data-thing src={image} alt="" loading="lazy" decoding="async" className="pointer-events-none -z-10 aspect-[3/2] object-contain mix-blend-multiply max-lg:order-last max-lg:w-full lg:absolute lg:right-[-2vw] lg:bottom-[2vw] lg:w-[50vw]" />
        <div className="lg:w-[52%]">
          <RevealHeadline size="heading" accent="text-ink" lines={[title]} className="text-balance max-md:text-[clamp(2.1rem,9.2vw,4rem)] lg:text-[min(3.6vw,7.4svh)]" />
          <p data-prices className="mt-4 flex items-baseline gap-x-3 lg:gap-x-4 font-display text-[clamp(2.9rem,13.6vw,7rem)] leading-[1.1] lg:text-[min(7vw,14svh)]">
            <RollingNumber value={from} on={seen} />
            <span aria-hidden className="h-[0.09em] w-[0.5em] self-center bg-ink" />
            <span className="sr-only">to</span>
            <RollingNumber value={to} on={seen} />
          </p>
          <p className="mt-1 text-lead font-semibold">{unit}</p>
          {texts.map((text) => (
            <p key={text} className="mt-4 max-w-[60ch] leading-normal lg:text-body [&_a]:decoration-ink [&_a:hover]:text-inherit">
              <Rich text={text} />
            </p>
          ))}
          <Button href={action.href} tone="ink" className="mt-7">
            {action.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
