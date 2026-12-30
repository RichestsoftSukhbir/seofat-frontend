'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { Headline } from '@/site/ui/Headline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** A headline over the whole width whose lines slide in from both sides; the figure rises in front of it. */
export function Giant({ title, texts, points, image, action }: CleanOf<'giant'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: root.current, start: 'top 85%', end: 'top 5%', scrub: 0.5 };
        gsap.utils.toArray<HTMLElement>('h2 > span', root.current).forEach((line, index) => gsap.from(line, { xPercent: index % 2 ? 26 : -26, opacity: 0.45, ease: 'power1.out', scrollTrigger }));
        gsap.from('[data-figure]', { yPercent: 55, rotation: 5, ease: 'power1.out', scrollTrigger: { ...scrollTrigger, end: 'top -10%' } });
        if (points) gsap.from('[data-point]', { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '[data-points]', start: 'top 88%' } });
      });
    },
    { scope: root },
  );

  // `--fit`: the longest line ends about where the figure begins.
  return (
    <section ref={root} style={{ '--fit': `${130 / Math.max(...title.map((line) => line.length))}vw` } as React.CSSProperties} className="relative isolate overflow-clip bg-ink px-5 pt-20 pb-20 text-white md:px-12 lg:pt-28 lg:pb-28">
      <Headline lines={title} className="text-[clamp(2.7rem,13.2vw,7rem)] leading-[1.04] lg:text-[min(9.4vw,21svh,var(--fit))] lg:whitespace-nowrap" />
      <img data-figure src={image} alt="" loading="lazy" decoding="async" className="pointer-events-none ml-auto aspect-[881/1400] object-contain object-bottom w-[74%] max-w-md max-lg:-mt-6 max-lg:-mb-24 max-lg:[mask-image:linear-gradient(#000_62%,transparent)] lg:absolute lg:top-24 lg:right-[1vw] lg:h-[min(118svh,58vw)] lg:w-auto lg:max-w-none lg:[mask-image:linear-gradient(#000_72%,transparent)]" />
      <div className="relative mt-8 lg:mt-14 lg:max-w-[52vw]">
        {texts.map((text, index) => (
          <p key={text} className={`mb-5 ${index ? 'text-lead text-white/80' : 'text-subhead font-semibold'}`}>
            <Rich text={text} />
          </p>
        ))}
        {points && <ul data-points className="mt-8 grid gap-x-8 sm:grid-cols-2">
          {points?.map((point) => (
            <li key={point} data-point className="border-t border-white/25 py-4 text-lead font-semibold">
              {point}
            </li>
          ))}
        </ul>}
        {action && (
          <Button href={action.href} tone="lime" className="mt-6">
            {action.label}
          </Button>
        )}
      </div>
    </section>
  );
}
