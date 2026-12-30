'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** The steps of a process. A lime line is drawn down the page; every number that it reaches lights up and its text comes in. The picture stays beside it. */
export function Steps({ title, text, image, items, end }: CleanOf<'steps'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-line]', { scaleY: 0, transformOrigin: '50% 0', ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 62%', end: 'bottom 62%', scrub: 0.4 } });
        gsap.from('[data-picture]', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 20%', scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>('[data-step]', root.current).forEach((step) => {
          const scrollTrigger = { trigger: step, start: 'top 72%', end: 'top 48%', scrub: 0.4 };
          gsap.from(step.querySelector('[data-number]'), { color: 'rgb(255 255 255 / 0.45)', scale: 0.6, transformOrigin: '0 50%', ease: 'none', scrollTrigger });
          gsap.from(step.querySelector('[data-words]'), { x: 70, opacity: 0.35, ease: 'none', scrollTrigger });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink text-white lg:grid lg:grid-cols-[0.85fr_1fr] lg:gap-[5vw] lg:pr-12">
      <div>
        <div className="relative isolate h-[72vw] max-h-[60svh] overflow-hidden [mask-image:linear-gradient(#000_60%,transparent)] lg:sticky lg:top-0 lg:h-svh lg:max-h-none lg:[mask-image:linear-gradient(90deg,#000_62%,transparent)]">
          <img data-picture src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-top" />
        </div>
      </div>
      <div className="px-5 pt-4 pb-16 md:px-12 lg:px-0 lg:py-28">
        <RevealHeadline size="heading" lines={[title]} className="text-balance text-[clamp(2.1rem,9.2vw,4rem)] lg:text-[min(4.1vw,8.6svh)]" />
        {text && (
          <p className="mt-4 max-w-[62ch] text-lead text-white/85">
            <Rich text={text} />
          </p>
        )}
        <ol data-steps className="relative mt-9 grid gap-9 pl-8 lg:mt-14 lg:gap-14 lg:pl-14">
          <span aria-hidden className="absolute inset-y-2 left-0 w-1 rounded-full bg-white/15" />
          <span data-line aria-hidden className="absolute inset-y-2 left-0 w-1 rounded-full bg-lime" />
          {items.map((item, index) => (
            <li key={item.title} data-step className="grid grid-cols-[auto_1fr] gap-x-5 lg:gap-x-9">
              <span data-number aria-hidden className="font-display text-[clamp(3rem,14vw,4.5rem)] leading-none text-lime tabular-nums lg:text-[min(6.4vw,13svh)]">
                {index + 1}
              </span>
              <div data-words>
                <h3 className="text-[1.375rem] leading-tight font-bold lg:text-[clamp(1.5rem,1.9vw,2.4rem)]">{item.title}</h3>
                <p className="mt-2 leading-normal text-white/85 lg:text-body">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {end && (
          <p className="mt-9 max-w-[62ch] text-lead">
            <Rich text={end} />
          </p>
        )}
      </div>
    </section>
  );
}
