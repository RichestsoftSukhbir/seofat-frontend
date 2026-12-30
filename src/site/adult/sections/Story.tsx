'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { LitText, lightUp } from '@/site/ui/LitText';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Point } from '@/site/ui/Point';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** A wide photo that opens and fades into the night. The headline stands on the fade, below it the texts light up while you read. */
export function Story({ title, texts, image, points, end, action }: Of<'story'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('[data-photo]', { clipPath: 'inset(24% 22% 24% 22% round 2rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0rem)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 92%', end: 'top 12%', scrub: 0.4 } });
        gsap.utils.toArray<HTMLElement>('[data-read]', root.current).forEach((text) => void lightUp(text));
        gsap.utils.toArray<HTMLElement>('[data-point]', root.current).forEach((point) => {
          gsap.from(point, { x: -50, autoAlpha: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: point, start: 'top 90%' } });
          gsap.from(point.querySelector('i'), { scaleX: 0, duration: 0.9, ease: 'power3.inOut', scrollTrigger: { trigger: point, start: 'top 90%' } });
        });
      });
    },
    { scope: root },
  );

  const read = 'text-[1.2rem] leading-[1.5] font-medium lg:text-[clamp(1.375rem,1.85vw,2.5rem)] lg:leading-[1.45]';
  return (
    <section ref={root} className="overflow-clip bg-[#151923] pb-16 text-white lg:pb-24">
      <div data-photo className="relative h-[52svh] overflow-hidden md:h-[62svh] lg:h-[74svh]">
        <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_30%,#151923_98%)]" />
      </div>
      <div className="relative -mt-[13svh] px-5 md:px-12 lg:-mt-[24svh]">
        <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance max-md:text-[clamp(2.5rem,11.6vw,4rem)] lg:text-[clamp(3rem,5.4vw,6.5rem)]" />
        <div className="mt-8 grid gap-6 lg:mt-12 lg:gap-8">
          {texts.map((text) => (
            <p key={text} data-read className={read}>
              <LitText text={text} />
            </p>
          ))}
          {points && (
            <ul className="mt-2 grid gap-x-12 md:grid-cols-2">
              {points.map((point) => (
                <li key={point} data-point className="relative py-4 text-lead lg:py-5 [&_strong]:text-lime">
                  <Point text={point} />
                  <i aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-rose/60" />
                </li>
              ))}
            </ul>
          )}
          {end && (
            <p data-read className={read}>
              <LitText text={end} />
            </p>
          )}
          {action && (
            <Button href={action.href} tone="lime" className="mt-2 justify-self-start">
              {action.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
