'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Us and the other two ways to get leads. Our column is a lime card that grows out of the table; on phones every topic is a card of its own. */
export function Compare({ title, text, ways, rows }: Of<'compare'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const lines = gsap.utils.toArray<HTMLElement>('tbody tr', root.current);
        if (!conditions!.wide) {
          lines.forEach((line) => gsap.from(line, { y: 60, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: line, start: 'top 90%' } }));
          return;
        }
        gsap
          .timeline({ scrollTrigger: { trigger: '[data-table]', start: 'top 65%' } })
          .from('[data-ours]', { clipPath: 'inset(100% 0% 0% 0% round 1.5rem)', duration: 1.2, ease: 'power3.inOut' })
          .from(lines, { autoAlpha: 0, y: 36, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, 0.45);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink px-3 py-16 text-white md:px-12 lg:py-28">
      <div className="px-2 md:px-0 lg:grid lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-[5vw]">
        <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.6rem,11vw,4rem)] lg:text-[clamp(3rem,5.2vw,6.5rem)]" />
        <p className="mt-4 text-lead text-white/80">{text}</p>
      </div>
      <div data-table className="relative isolate mt-9 lg:mt-14">
        <span data-ours aria-hidden className="absolute inset-y-0 left-[16%] -z-10 hidden w-[32%] rounded-3xl bg-lime [clip-path:inset(0%_0%_0%_0%_round_1.5rem)] lg:block" />
        <table className="w-full table-fixed text-left max-lg:block">
          <thead className="max-lg:sr-only">
            <tr>
              <td className="w-[16%]" />
              {ways.map((way, index) => (
                <th key={way} scope="col" className={`px-[1.6vw] pt-8 pb-5 font-display text-[min(2.3vw,2.5rem)] leading-tight font-normal uppercase ${index ? 'w-[26%] text-white/75' : 'w-[32%] text-ink'}`}>
                  {way}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-lg:grid max-lg:gap-4 md:max-lg:grid-cols-2">
            {rows.map(([topic, ...answers]) => (
              <tr key={topic} className="max-lg:grid max-lg:grid-cols-2 max-lg:overflow-hidden max-lg:rounded-3xl max-lg:bg-white/6">
                <th scope="row" className="border-t border-white/15 py-5 pr-4 align-top text-lead font-semibold max-lg:col-span-2 max-lg:border-0 max-lg:px-5 max-lg:pt-5 max-lg:pb-3 max-lg:font-display max-lg:text-[1.75rem] max-lg:leading-tight max-lg:font-normal max-lg:uppercase">
                  {topic}
                </th>
                {answers.map((answer, index) => (
                  <td key={ways[index]} className={`border-t px-[1.6vw] py-5 align-top leading-normal max-lg:border-0 max-lg:px-5 lg:text-body ${index ? 'border-white/15 text-white/78 max-lg:py-2 max-lg:pb-5 max-lg:last:pl-0' : 'border-ink/20 font-semibold text-ink max-lg:col-span-2 max-lg:mb-2 max-lg:bg-lime max-lg:py-4'}`}>
                    <span aria-hidden className={`block text-sm lg:hidden ${index ? 'text-white/60' : 'text-ink/75'}`}>
                      {ways[index]}
                    </span>
                    {answer}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
