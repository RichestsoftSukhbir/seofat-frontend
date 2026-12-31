'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { DropPoint } from '@/site/ui/DropPoint';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** The steps of a process. The numbers are one connected shape: a drop runs down to every number that is reached, and its text comes in. The picture stays beside it. */
export function Steps({ title, text, image, items, end }: CleanOf<'steps'>) {
  const root = useRef<HTMLElement>(null);
  const [reached, setReached] = useState(0);

  useSectionMotion(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-step]', root.current).forEach((step, index) => {
        ScrollTrigger.create({ trigger: step, start: 'top 62%', onEnter: () => setReached(index + 1), onLeaveBack: () => setReached(index) });
      });
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-picture]', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 20%', scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>('[data-step]', root.current).forEach((step) => {
          const scrollTrigger = { trigger: step, start: 'top 72%', end: 'top 48%', scrub: 0.4 };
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
        <ol className="mt-9 grid gap-(--gap) [--gap:2.25rem] [--point:3.25rem] lg:mt-14 lg:[--gap:3.5rem] lg:[--point:min(5vw,10svh)]">
          {items.map((item, index) => (
            <li key={item.title} data-step className="relative isolate grid grid-cols-[auto_1fr] gap-x-5 lg:gap-x-9">
              <DropPoint number={index + 1} on={reached > index} next={reached > index + 1} last={index === items.length - 1} />
              <div data-words className="pt-2 lg:pt-3">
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
