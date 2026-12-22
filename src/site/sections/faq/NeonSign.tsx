'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { faq } from '@/site/content/faq';

gsap.registerPlugin(ScrollTrigger);

/** Photo of a neon question mark. It is off at first and lights up, with one short flicker, when it comes into view. */
export function NeonSign() {
  const root = useRef<HTMLDivElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 55%' } })
          .fromTo('[data-off]', { opacity: 0.88 }, { opacity: 0.3, duration: 0.12, ease: 'none' })
          .to('[data-off]', { opacity: 0.8, duration: 0.18, ease: 'none' })
          .to('[data-off]', { opacity: 0, duration: 0.9, ease: 'power2.out' }, '+=0.25');
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={faq.image} alt="" loading="lazy" decoding="async" className="size-full object-cover object-[50%_60%]" />
      <span data-off className="absolute inset-0 bg-ink opacity-0" />
    </div>
  );
}
