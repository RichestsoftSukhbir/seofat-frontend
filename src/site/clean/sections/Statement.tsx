'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { LitText, lightUp } from '@/site/ui/LitText';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Big calm text on the color of the hero. The words light up while they are read. */
export function Statement({ title, texts, points, color, action }: CleanOf<'statement'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-line]', { scaleX: 0, transformOrigin: '0 0', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top 30%', scrub: 0.4 } });
        if (points) gsap.from('[data-point]', { y: 50, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '[data-point]', start: 'top 90%' } });
        gsap.utils.toArray<HTMLElement>('[data-part]', root.current).forEach((part) => lightUp(part));
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-5 pt-10 pb-20 text-white md:px-12 lg:pt-16 lg:pb-32" style={{ background: `linear-gradient(${color} 55%, var(--color-ink))` }}>
      <span data-line aria-hidden className="block h-px bg-white/45" />
      <div className={`mt-8 lg:mt-12 ${title ? 'lg:grid lg:grid-cols-[1fr_1.55fr] lg:gap-[5vw]' : 'lg:ml-auto lg:w-[72%]'}`}>
        {title && <p className="font-display text-[clamp(1.9rem,8.4vw,3rem)] leading-[1.05] text-balance uppercase lg:text-[min(3.4vw,4rem)]">{title}</p>}
        <div className="grid gap-7 max-lg:mt-6 lg:gap-10">
          {texts.map((text) => (
            <p key={text} data-part className="text-[clamp(1.2rem,5.1vw,1.5rem)] leading-[1.42] font-semibold lg:text-[min(1.95vw,2.4rem)] lg:leading-[1.36]">
              <LitText text={text} />
            </p>
          ))}
          {points && (
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {points.map((point) => {
                const [name, text] = point.split(/: (.*)/);
                return (
                  <li key={point} data-point className="border-t border-white/30 py-4">
                    <strong className="block text-lead font-bold">{name}{text && ':'}</strong>
                    {text && <span className="mt-1 block leading-normal text-white/85">{text}</span>}
                  </li>
                );
              })}
            </ul>
          )}
          {action && (
            <Button href={action.href} className="justify-self-start">
              {action.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
