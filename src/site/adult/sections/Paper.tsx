'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const tilts = ['-rotate-4', 'rotate-3', '-rotate-2', 'rotate-5'];

/** A contract on the table. Its words are blacked out; the bars slide away while you scroll, then the points are stamped on it. */
export function Paper({ title, texts, points, action }: Of<'paper'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-sheet]', { y: 90, rotation: 5, ease: 'none', scrollTrigger: { trigger: '[data-sheet]', start: 'top bottom', end: 'top 35%', scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>('[data-hidden]', root.current).forEach((text) => {
          // The text is as dark as the bars behind it, so it can be read where they have gone.
          gsap.fromTo(text, { backgroundSize: '100% 100%' }, { backgroundSize: '0% 100%', ease: 'none', scrollTrigger: { trigger: text, start: 'top 78%', end: 'bottom 60%', scrub: 0.4 } });
        });
        if (points) gsap.from('[data-stamp]', { scale: 2.4, autoAlpha: 0, rotation: '+=24', duration: 0.38, ease: 'power4.in', stagger: 0.16, scrollTrigger: { trigger: '[data-stamps]', start: 'top 82%' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-[linear-gradient(var(--color-plum),#3a0f2c)] px-3 pt-14 pb-20 text-white md:px-12 lg:pt-20 lg:pb-28">
      <RevealHeadline size="title" accent="text-rose" lines={[title]} className="px-2 text-center text-balance md:px-0 lg:mx-auto lg:max-w-[24ch] lg:text-[clamp(3rem,5.4vw,6.5rem)]" />
      <div data-sheet className="relative mx-auto mt-9 max-w-[68rem] -rotate-1 rounded-sm bg-[linear-gradient(170deg,#fffdfb,#f7ebec)] px-5 pt-10 pb-9 text-ink shadow-[0_3rem_6rem_rgb(0_0_0/0.5)] md:px-16 md:pt-14 md:pb-12 lg:mt-12">
        {/* A paper clip */}
        <span aria-hidden className="absolute -top-5 left-10 h-16 w-6 rounded-full border-4 border-[#c9c3cc] shadow-[0_2px_3px_rgb(0_0_0/0.3)] md:left-16" />
        {texts.map((text) => (
          <p key={text} className="mb-6 text-lead leading-[1.75] font-semibold md:text-[clamp(1.25rem,1.65vw,1.75rem)] md:leading-[1.65]">
            <span data-hidden className="bg-[linear-gradient(var(--color-ink),var(--color-ink))] bg-right bg-no-repeat box-decoration-slice py-[0.12em] [background-size:0%_100%]">
              <Rich text={text} />
            </span>
          </p>
        ))}
        {points && (
        <ul data-stamps className="mt-9 grid gap-4 sm:grid-cols-2 md:gap-x-8 md:gap-y-6 lg:grid-cols-4">
          {points.map((point, index) => (
            <li key={point} className={tilts[index % tilts.length]}>
              <span data-stamp className="grid min-h-18 place-items-center rounded-lg border-[3px] border-[#d81b60] px-3 py-2 text-center font-display text-xl leading-tight text-balance text-[#d81b60] uppercase outline-[1.5px] outline-offset-3 outline-[#d81b60] lg:min-h-24">
                <Rich text={point} />
              </span>
            </li>
          ))}
        </ul>
        )}
      </div>
      {action && (
        <div className="mt-10 text-center lg:mt-12">
          <Button href={action.href} tone="lime">
            {action.label}
          </Button>
        </div>
      )}
    </section>
  );
}
