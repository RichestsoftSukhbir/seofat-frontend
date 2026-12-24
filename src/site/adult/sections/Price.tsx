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

/** A big price tag on a string. It swings in and moves with the scroll. */
export function Price({ title, from, to, unit, texts, action }: Of<'price'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: root.current, start: 'top 60%' };
        gsap.from('[data-tag]', { rotation: 26, duration: 3.2, ease: 'elastic.out(1.1,0.28)', scrollTrigger });
        const swing = gsap.quickTo('[data-swing]', 'rotation', { duration: 0.9, ease: 'power3.out' });
        ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: (self) => swing(gsap.utils.clamp(-7, 7, self.getVelocity() / 260)) });
        const calm = () => swing(0);
        ScrollTrigger.addEventListener('scrollEnd', calm);
        return () => ScrollTrigger.removeEventListener('scrollEnd', calm);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-rose px-5 text-ink md:px-12 lg:grid lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-[5vw]">
      <div data-swing className="origin-top">
        <div data-tag className="relative mx-auto w-[min(17rem,74vw)] origin-top pt-20 lg:w-[min(27vw,46svh)] lg:pt-[14svh]">
          <span aria-hidden className="absolute top-0 left-1/2 h-24 w-0.5 -translate-x-1/2 bg-ink lg:h-[calc(14svh+1.5rem)]" />
          <div className="bg-white px-5 pt-16 pb-8 text-center shadow-[0_2rem_4rem_rgb(90_0_40/0.35)] [clip-path:polygon(22%_0,78%_0,100%_17%,100%_100%,0_100%,0_17%)] lg:pt-20 lg:pb-10">
            <span aria-hidden className="absolute top-24 left-1/2 size-6 -translate-x-1/2 rounded-full bg-rose shadow-[inset_0_3px_4px_rgb(0_0_0/0.35)] lg:top-[calc(14svh+1.25rem)]" />
            <p className="font-display text-[4.5rem] leading-[1.05] lg:text-[min(7vw,12svh)]">{from}</p>
            <span aria-hidden className="mx-auto my-3 block h-1.5 w-14 rounded-full bg-rose" />
            <p className="font-display text-[4.5rem] leading-[1.05] lg:text-[min(7vw,12svh)]">{to}</p>
            <p className="mt-2 text-lead font-semibold">{unit}</p>
          </div>
        </div>
      </div>
      <div className="py-14 lg:py-20 lg:pr-[2vw]">
        <RevealHeadline size="heading" accent="text-white" lines={[title]} />
        {texts.map((text) => (
          <p key={text} className="mt-5 text-lead [&_a]:decoration-ink [&_a:hover]:text-inherit">
            <Rich text={text} />
          </p>
        ))}
        <Button href={action.href} tone="ink" className="mt-8">
          {action.label}
        </Button>
      </div>
    </section>
  );
}
