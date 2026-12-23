'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Icon } from '@/site/ui/Icon';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { ChipEdge } from '../parts/ChipEdge';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Every point stands under a stack that is higher than the one before. The top chip is lime. */
export function Stacks({ title, text, points, time }: Of<'stacks'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-stack]', root.current).forEach((stack, index) => {
          // From the bottom up, stack after stack.
          gsap
            .timeline({ delay: innerWidth < 1024 ? 0 : index * 0.12, scrollTrigger: { trigger: stack, start: 'top 82%' } })
            .from([...stack.querySelectorAll('[data-edge]')].reverse(), { y: -220, autoAlpha: 0, duration: 0.55, stagger: 0.045, ease: 'power2.in' })
            .from(stack.querySelector('p'), { y: 20, autoAlpha: 0, duration: 0.6, ease: 'power3.out' }, 0.2);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-[linear-gradient(var(--color-ink),var(--color-felt)_55%)] px-5 pt-16 pb-20 text-white md:px-12 lg:pb-28">
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-[5vw]">
        <RevealHeadline size="heading" lines={[title]} className="lg:max-w-[18ch] lg:shrink-0" />
        {text && <p className="mt-5 max-w-[60ch] text-white/85 lg:mt-0">{text}</p>}
      </div>
      <ul className="mt-10 grid gap-5 lg:mt-6 lg:auto-cols-fr lg:grid-flow-col lg:items-end lg:gap-[1.6vw]">
        {points.map((point, index) => (
          <li key={point} data-stack className="grid grid-cols-[4.5rem_1fr] items-end gap-5 lg:block">
            <span aria-hidden className="grid gap-px drop-shadow-[0_0.8rem_0.8rem_rgb(0_0_0/0.35)]">
              {Array.from({ length: index * 2 + 3 }, (_, level) => (
                <ChipEdge key={level} kind={level ? (index + level) % 3 : -1} />
              ))}
            </span>
            <p className="self-center leading-snug lg:mt-5 lg:min-h-[8.5rem] lg:text-base xl:text-body xl:leading-snug">{point}</p>
          </li>
        ))}
      </ul>
      {time && (
        <div className="mt-12 grid gap-6 rounded-3xl bg-cream p-6 text-ink md:p-10 lg:mt-10 lg:grid-cols-[1fr_1.2fr] lg:gap-[5vw]">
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
