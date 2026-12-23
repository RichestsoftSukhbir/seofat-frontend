'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { RollingNumber } from '@/site/ui/RollingNumber';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** One project in the dark: the website opens from a thin line, the story stands beside it, and the numbers roll in on a light card. */
export function Proof({ title, name, text, note, numbers, action, image }: Of<'proof'>) {
  const root = useRef<HTMLElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setOn(true), { threshold: 0.5 });
    observer.observe(results.current!);
    return () => observer.disconnect();
  }, []);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('[data-photo]', { clipPath: 'inset(0% 46% 0% 46% round 1.5rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', ease: 'none', scrollTrigger: { trigger: '[data-photo]', start: 'top 92%', end: 'top 45%', scrub: 0.5 } });
        gsap.fromTo('[data-window]', { rotationY: -32, rotationX: 14, y: 60 }, { rotationY: -7, rotationX: 3, y: 0, ease: 'none', scrollTrigger: { trigger: '[data-photo]', start: 'top 92%', end: 'top 25%', scrub: 0.5 } });
        gsap
          .timeline({ defaults: { duration: 0.9, ease: 'power3.out' }, scrollTrigger: { trigger: '[data-story]', start: 'top 78%' } })
          .from('[data-story] > h3, [data-story] > p', { y: 36, autoAlpha: 0, stagger: 0.1 }, 0)
          .from(results.current, { y: 90, rotation: 4, autoAlpha: 0, duration: 1.1 }, 0.2)
          .from('[data-end]', { y: 24, autoAlpha: 0 }, 0.5);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-[#06070b] px-3 py-20 text-white md:px-12 lg:pt-24 lg:pb-20 short:pt-19 short:pb-10">
      <RevealHeadline size="title" lines={[title]} className="mx-auto px-2 text-center text-balance max-md:text-[clamp(2.4rem,11vw,4rem)] lg:max-w-[88vw] lg:px-0 lg:text-[min(6vw,12svh)] short:text-[min(5vw,9.6svh)]" />
      <div className="mt-8 grid gap-8 lg:mt-10 short:mt-6 lg:grid-cols-[1fr_1.15fr] lg:items-stretch lg:gap-[4vw]">
        <div data-photo className="relative grid place-items-center overflow-hidden rounded-3xl bg-[radial-gradient(90%_90%_at_30%_10%,#e3203c,#8f0e24_55%,#3d0610)] px-5 py-9 will-change-[clip-path] [perspective:70rem] md:px-10 lg:min-h-[20rem] lg:px-[2.2vw] lg:py-6">
          {/* The website of the project in a browser window that turns to the front. */}
          <div data-window className="w-full overflow-hidden rounded-xl bg-[#1b2029] shadow-[0_1.5rem_3.5rem_rgb(0_0_0/0.55)]">
            <div aria-hidden className="flex gap-1.5 px-3 py-2.5">
              <i className="size-2.5 rounded-full bg-[#ff5f57]" />
              <i className="size-2.5 rounded-full bg-[#febc2e]" />
              <i className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="h-auto w-full" />
          </div>
        </div>
        <div data-story className="px-2 lg:px-0 lg:py-2 short:py-0">
          <h3 className="font-display text-[clamp(1.6rem,2.3vw,2.75rem)] leading-tight uppercase">{name}</h3>
          <p className="mt-3 text-white/85 short:mt-2 short:text-base">{text}</p>
          <div ref={results} className="mt-6 rounded-3xl bg-cream px-3 py-5 text-ink md:px-6 lg:py-6 short:mt-4 short:py-3.5">
            <dl className="grid grid-cols-2 divide-x-2 divide-ink/15">
              {numbers.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse items-center justify-end gap-1 px-2 text-center">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="font-display text-[clamp(3rem,6vw,7.5rem)] leading-[1.1] text-suit">
                    <RollingNumber value={value} on={on} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-end className="mt-6 grid gap-6 short:mt-4 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-8">
            <p className="text-base leading-snug text-white/70 short:text-sm">{note}</p>
            <Button href={action.href} className="justify-self-start">
              {action.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
