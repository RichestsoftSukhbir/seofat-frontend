'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { Headline } from '@/site/ui/Headline';
import type { Of } from '../../types';
import { SeatsCanvas } from './SeatsCanvas';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** The opening. Words light up one after the other while the scene (scene.ts) tells the story: chaos, table, ten stacks. */
export function TenSeats({ title, texts, action }: Of<'ten-seats'>) {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const select = gsap.utils.selector(root);
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (self) => (progress.current = self.progress) },
        });
        timeline.to(select('[data-copy]'), { yPercent: -30, autoAlpha: 0, duration: 0.1, ease: 'power1.in' }, 0.04);
        timeline.to(select('[data-dark]'), { opacity: 1, duration: 0.08 }, 0.16);
        // When each text is there: [first word, last word, gone]
        const times = [[0.23, 0.37, 0.44], [0.62, 0.86, 1.2]];
        select('[data-text]').forEach((text, index) => {
          const words = text.querySelectorAll('span');
          const [from, to, end] = times[Math.min(index, 1)];
          timeline.fromTo(text, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03 }, from - 0.02);
          timeline.fromTo(words, { opacity: 0.22 }, { opacity: 1, duration: 0.02, stagger: { amount: to - from } }, from);
          if (end < 1) timeline.to(text, { autoAlpha: 0, y: -40, duration: 0.04 }, end);
        });
        timeline.to({}, { duration: 0.01 }, 0.99);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-[#0b1119] text-white motion-safe:h-[320svh] motion-safe:md:h-[430svh]">
      <div className="overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className="relative h-svh">
          <picture>
            <source media="(max-width: 767px), (orientation: portrait)" srcSet="/assets/images/casino/chips-small.avif" />
            <img src="/assets/images/casino/falling-chips.avif" alt="" width={1920} height={1008} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          </picture>
          <SeatsCanvas progress={progress} />
          {/* Calm, dark air behind the texts. */}
          <div data-dark aria-hidden className="absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-[#0b1119] from-30% to-transparent motion-safe:opacity-0 md:h-2/5" />
          <div data-copy className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0b1119] from-55% to-transparent px-5 pt-32 pb-10 md:inset-y-0 md:right-auto md:flex md:w-3/5 md:flex-col md:justify-end md:bg-none md:px-12 md:pb-14">
            <Headline as="h1" size="hero" lines={title} className="rise md:whitespace-nowrap" />
            <Button href={action.href} tone="lime" className="mt-7 self-start max-md:px-5 max-md:text-[clamp(0.875rem,4vw,1rem)]">
              {action.label}
            </Button>
          </div>
        </div>
        <div className="grid gap-6 px-5 py-16 motion-safe:pointer-events-none motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 motion-safe:pt-24 motion-safe:pb-0 md:px-12 md:motion-safe:pt-[15svh] md:motion-safe:short:pt-24">
          {texts.map((text) => (
            <p key={text} data-text className="mx-auto max-w-[62ch] text-center text-lead max-md:[@media(max-height:46rem)]:text-[0.9375rem] font-semibold text-balance text-shadow-[0_2px_18px_rgb(5_10_16/0.9)] motion-safe:col-start-1 motion-safe:row-start-1 md:text-[clamp(1.25rem,1.75vw,2rem)] md:leading-snug">
              {text.split(' ').map((word, index) => (
                <span key={index}>{word} </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
