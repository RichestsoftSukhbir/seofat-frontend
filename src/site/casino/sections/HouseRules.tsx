'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { useSeen } from '@/site/ui/useSeen';
import { Suit } from '../parts/Suit';
import { suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Calm and serious: a neon 18+ that flickers on, and the rules as a list whose lines are drawn. */
export function HouseRules({ title, text, items = [], points = [], end }: Of<'house-rules'>) {
  const root = useRef<HTMLElement>(null);
  const sign = useRef<HTMLDivElement>(null);
  useSeen(sign, 0.5);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-rule]', root.current).forEach((rule) => {
          gsap
            .timeline({ defaults: { ease: 'power3.out', duration: 0.9 }, scrollTrigger: { trigger: rule, start: 'top 88%' } })
            .from(rule.querySelector('[data-line]'), { scaleX: 0 }, 0)
            .from(rule.querySelector('svg'), { rotationY: 180, scale: 0.4, autoAlpha: 0 }, 0.05)
            .from(rule.querySelectorAll('h3, p'), { y: 28, autoAlpha: 0, stagger: 0.08 }, 0.1);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink px-5 py-20 text-white md:px-12 lg:py-28">
      <div className="lg:flex lg:items-center lg:justify-between lg:gap-[5vw]">
        <div>
          <RevealHeadline size="heading" lines={[title]} />
          <p className="mt-5 max-w-[60ch] text-lead text-white/85">{text}</p>
        </div>
        <div ref={sign} aria-hidden className="sign mt-8 shrink-0 lg:mt-0 lg:mr-[3vw]">
          <p className="sign-light font-display text-[clamp(6rem,15vw,17rem)] leading-none text-white [-webkit-text-stroke:2px_#fff] [text-shadow:0_0_0.06em_#ff3b57,0_0_0.16em_#ff1f41,0_0_0.4em_#c4102b]">18+</p>
        </div>
      </div>
      <ul className="mt-10 grid gap-x-[5vw] md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {items.map((item, index) => {
          const suit = suitNames[index % 4];
          return (
            <li key={item.title} data-rule className="relative py-6 lg:py-8">
              <span data-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-white/25" />
              <div className="flex items-center gap-3">
                <Suit name={suit} className={`size-7 shrink-0 ${index % 2 ? 'text-[#ff4a64]' : 'text-white'}`} />
                <h3 className="font-display text-2xl uppercase">{item.title}</h3>
              </div>
              <p className="mt-3 text-white/85">{item.text}</p>
            </li>
          );
        })}
        {points.map((point, index) => (
          <li key={point} data-rule className="relative flex gap-4 py-6 lg:py-8">
            <span data-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-white/25" />
            <Suit name={suitNames[index % 4]} className={`mt-1 size-7 shrink-0 ${index % 2 ? 'text-[#ff4a64]' : 'text-white'}`} />
            <p className="font-semibold">{point}</p>
          </li>
        ))}
      </ul>
      {end && (
        <p className="mt-6 max-w-[80ch] text-white/85">
          <Rich text={end} />
        </p>
      )}
    </section>
  );
}
