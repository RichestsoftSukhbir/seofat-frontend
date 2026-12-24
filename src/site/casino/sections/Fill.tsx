'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Icon } from '@/site/ui/Icon';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { LitText, lightUp } from '@/site/ui/LitText';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Every point is one big line that fills with light, word by word, while it passes. */
export function Fill({ title, texts = [], points, end, time }: Of<'fill'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-point]', root.current).forEach((point) => {
          const scrollTrigger = { trigger: point, start: 'top 82%', end: 'bottom 52%', scrub: 0.4 };
          lightUp(point, scrollTrigger);
          gsap.fromTo(point.querySelector('[data-line]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-[linear-gradient(var(--color-ink),var(--color-felt)_55%)] px-5 pt-16 pb-20 text-white md:px-12 lg:pt-24 lg:pb-28">
      <RevealHeadline size="title" lines={[title]} className="lg:max-w-[22ch]" />
      {texts.map((text) => (
        <p key={text} className="mt-5 max-w-[75ch] text-white/85">
          <Rich text={text} />
        </p>
      ))}
      <ul className="mt-8 lg:mt-12">
        {points.map((point) => (
          <li key={point} data-point className="relative py-4 lg:py-[1.1vw]">
            <p className="font-display text-[clamp(1.4rem,6vw,2.2rem)] leading-[1.18] uppercase lg:text-[min(2.75vw,3.5rem)]">
              <LitText text={point} />
            </p>
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white/12" />
            <span aria-hidden data-line className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-lime" />
          </li>
        ))}
      </ul>
      {end && (
        <p className="mt-8 max-w-[75ch] text-lead text-white/85">
          <Rich text={end} />
        </p>
      )}
      {time && (
        <div className="mt-12 grid gap-6 rounded-3xl bg-cream p-6 text-ink md:p-10 lg:mt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-[5vw]">
          <RevealHeadline size="heading" accent="text-suit" lines={[time.title]} className="lg:text-[clamp(2.25rem,3.4vw,4rem)]" />
          <div>
            <p>{time.text}</p>
            <a href={time.action.href} className="group mt-5 flex items-center justify-between gap-5 border-t-2 border-ink/15 pt-5 text-lead font-bold">
              {time.action.label}
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:rotate-45">
                <Icon name="arrow-up-right-01" className="size-6" />
              </span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
