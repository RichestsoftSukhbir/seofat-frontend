'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Reviews on white appointment cards. A row to swipe, scroll or move through with the keyboard; on big screens it also follows the page a little. */
export function Voices({ title, text, items }: Of<'voices'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-card]', { x: 260, rotation: (index) => 9 + index * 3, duration: 1.2, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 78%' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Reviews" className="overflow-hidden bg-ink py-8 text-ink lg:py-12">
      {title && (
        <div className="px-5 pt-8 text-white md:px-12 lg:pt-12">
          <RevealHeadline size="heading" lines={[title]} className="max-w-[20ch] text-balance text-[clamp(2.1rem,9.2vw,4rem)] lg:text-[min(4.1vw,8.6svh)]" />
          <p className="mt-3 text-lead text-white/80">{text}</p>
        </div>
      )}
      <ul tabIndex={0} className="flex snap-x snap-mandatory scroll-px-3 gap-4 overflow-x-auto px-3 py-6 [scrollbar-width:none] md:scroll-px-12 md:px-12 lg:gap-6">
        {items.map(({ quote, name, role }) => (
          <li key={name} data-card className="flex w-[84vw] max-w-[36rem] shrink-0 snap-start flex-col justify-between rounded-[1.25rem] bg-white p-6 md:w-[34rem] lg:min-h-[25rem] lg:p-9">
            <blockquote className={`text-[1.3125rem] leading-snug font-semibold lg:text-[1.75rem]`}>{quote}</blockquote>
            <p className="mt-8 border-t-2 border-dashed border-ink/20 pt-4">
              <strong className="block text-lead">{name}</strong>
              <span className="text-ink/75">{role}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
