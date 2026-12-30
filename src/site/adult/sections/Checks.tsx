'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Point } from '@/site/ui/Point';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** A list under black light, like the stamp of a club: the lamp follows the scroll, and what it has passed keeps glowing with a tick. */
export function Checks({ title, texts, label, points, end, action }: Of<'checks'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: '[data-list]', start: 'top 62%', end: 'bottom 58%', scrub: 0.4 };
        gsap.fromTo('[data-lamp]', { yPercent: -50, top: '0%' }, { top: '100%', ease: 'none', scrollTrigger });
        gsap.fromTo('[data-lamp]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, scrollTrigger: { trigger: '[data-list]', start: 'top 70%', end: 'bottom 50%', toggleActions: 'play reverse play reverse' } });
        gsap.utils.toArray<HTMLElement>('[data-check]', root.current).forEach((line) => {
          gsap
            .timeline({ scrollTrigger: { trigger: line, start: 'center 62%', toggleActions: 'play none none reverse' } })
            .fromTo(line, { color: 'rgb(255 255 255 / 0.62)' }, { color: '#ffffff', duration: 0.35 }, 0)
            .fromTo(line.querySelector('path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 0)
            .fromTo(line.querySelector('svg'), { scale: 0.7, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2.5)' }, 0);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-[linear-gradient(#151923,#1a0b33_30%,#1a0b33_75%,#151923)] px-5 py-16 text-white md:px-12 lg:py-24">
      <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance max-md:text-[clamp(2.5rem,11.6vw,4rem)] lg:text-[clamp(3rem,5.4vw,6.5rem)]" />
      {texts?.map((text) => (
        <p key={text} className="mt-5 max-w-[84ch] text-lead text-white/85">
          <Rich text={text} />
        </p>
      ))}
      {label && <h3 className="mt-8 text-lead font-semibold text-lime">{label}</h3>}
      <div data-list className="relative mt-8 lg:mt-10">
        <span data-lamp aria-hidden className="pointer-events-none invisible absolute -inset-x-12 top-0 h-56 bg-[radial-gradient(50%_50%_at_50%_50%,rgb(150_90_255/0.6),transparent)] motion-reduce:hidden lg:h-72">
          <i className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[linear-gradient(90deg,transparent,#c9a6ff_15%,#fff_50%,#c9a6ff_85%,transparent)] shadow-[0_0_2rem_0.4rem_rgb(160_100_255/0.7)]" />
        </span>
        <ul className="relative">
          {points.map((point) => (
            <li key={point} data-check className="flex gap-4 border-b border-white/15 py-4 text-lead lg:items-center lg:gap-8 lg:py-5 lg:text-[clamp(1.25rem,1.75vw,2rem)] lg:leading-snug">
              <svg aria-hidden viewBox="0 0 40 40" className="size-8 shrink-0 lg:size-11">
                <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
                <path d="M11 21l7 7 12-15" pathLength={1} strokeDasharray="1" fill="none" stroke="var(--color-lime)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <Point text={point} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      {end && (
        <p className="mt-9 max-w-[70ch] text-subhead">
          <Rich text={end} />
        </p>
      )}
      {action && (
        <Button href={action.href} tone="lime" className="mt-8">
          {action.label}
        </Button>
      )}
    </section>
  );
}
