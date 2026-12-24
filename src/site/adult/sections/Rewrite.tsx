'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Problems in big lines that the scroll crosses out with lipstick; then the answers light up below them. */
export function Rewrite({ title, text, problems, answers }: Of<'rewrite'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-strike]', root.current).forEach((line) => {
          gsap.fromTo(line, { backgroundSize: '0% 0.16em' }, { backgroundSize: '100% 0.16em', ease: 'none', scrollTrigger: { trigger: line, start: 'top 68%', end: 'bottom 48%', scrub: 0.4 } });
          gsap.fromTo(line, { color: '#ffffff' }, { color: 'rgb(255 255 255 / 0.62)', ease: 'none', scrollTrigger: { trigger: line, start: 'top 60%', end: 'bottom 45%', scrub: 0.4 } });
        });
        gsap.utils.toArray<HTMLElement>('[data-answer]', root.current).forEach((line) => {
          gsap.fromTo(line, { clipPath: 'inset(0 100% 0 0)', x: -30 }, { clipPath: 'inset(0 0% 0 0)', x: 0, ease: 'power1.out', scrollTrigger: { trigger: line, start: 'top 94%', end: 'top 66%', scrub: 0.4 } });
        });
      });
    },
    { scope: root },
  );

  const big = 'font-display text-[clamp(1.6rem,7.3vw,2.6rem)] leading-[1.25] uppercase lg:text-[min(3.15vw,3.9rem)]';
  return (
    <section ref={root} className="overflow-clip bg-[radial-gradient(90%_60%_at_80%_10%,#5d143d,var(--color-plum)_70%)] px-5 py-16 text-white md:px-12 lg:py-24">
      <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance max-md:text-[clamp(2.5rem,11.6vw,4rem)] lg:text-[clamp(3rem,5.6vw,7rem)]" />
      <p className="mt-5 max-w-[84ch] text-lead text-white/85">{text}</p>
      <h3 className="mt-12 text-lead font-semibold text-rose lg:mt-16">{problems.title}</h3>
      <ul className="mt-3">
        {problems.items.map((problem) => (
          <li key={problem} className={`border-b border-white/15 py-3 lg:py-4 ${big}`}>
            <span data-strike className="bg-[linear-gradient(var(--color-rose),var(--color-rose))] bg-[position:0_52%] bg-no-repeat box-decoration-slice [background-size:0%_0.16em]">
              {problem}
            </span>
          </li>
        ))}
      </ul>
      <h3 className="mt-12 text-lead font-semibold text-lime lg:mt-16">{answers.title}</h3>
      <ul className="mt-3">
        {answers.items.map((answer) => (
          <li key={answer} data-answer className={`border-b border-lime/30 py-3 text-lime lg:py-4 ${big}`}>
            {answer}
          </li>
        ))}
      </ul>
    </section>
  );
}
