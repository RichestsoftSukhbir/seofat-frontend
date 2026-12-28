'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Wide photo cards that stop on top of each other. The name of every card stays in sight, so at the end they form a list. */
export function Stack({ title, text, items, end, action }: Of<'stack'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-picture]', root.current).forEach((picture) => {
          gsap.fromTo(picture, { clipPath: 'inset(0 0 0 70%)' }, { clipPath: 'inset(0 0 0 0%)', ease: 'none', scrollTrigger: { trigger: picture.closest('li'), start: 'top 95%', end: 'top 35%', scrub: 0.4 } });
        });
      });
    },
    { scope: root },
  );

  const short = items.every((item) => !item.text);
  return (
    <section ref={root} className="bg-ink px-3 pt-16 pb-16 text-white md:px-12 lg:pt-24 lg:pb-24">
      <div className="px-2 md:px-0">
        <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance max-md:text-[clamp(2.5rem,11.6vw,4rem)] lg:text-[clamp(3rem,5.6vw,7rem)]" />
        {text && (
          <p className="mt-4 max-w-[84ch] text-lead text-white/80">
            <Rich text={text} />
          </p>
        )}
      </div>
      <ul className="mt-9 lg:mt-12">
        {items.map((item, index) => (
          <li
            key={item.title}
            style={{ '--n': index } as React.CSSProperties}
            className={`relative isolate mb-4 flex flex-col overflow-hidden rounded-3xl bg-[#26122a] shadow-[0_-1rem_2.5rem_rgb(0_0_0/0.45)] ring-1 ring-white/12 motion-safe:sticky motion-safe:top-[calc(5rem+var(--n)*3.1rem)] lg:mb-[10svh] lg:last:mb-0 lg:motion-safe:top-[calc(5.6rem+var(--n)*min(4.4rem,8.4svh))] ${short ? 'min-h-[13rem] lg:min-h-[min(20rem,40svh)]' : 'min-h-[21rem] lg:min-h-[min(25rem,46svh)]'}`}
          >
            <div data-picture aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[74%]">
              <img src={item.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              <span className="absolute inset-0 bg-[linear-gradient(#26122a_2.6rem,rgb(38_18_42/0.1)_26%,rgb(38_18_42/0.88)_50%,#26122a_74%)] lg:bg-[linear-gradient(90deg,#26122a,rgb(38_18_42/0.88)_46%,transparent_82%)]" />
            </div>
            <h3 className={`px-5 pt-2.5 font-display leading-[1.15] uppercase max-md:whitespace-nowrap ${item.title.length > 39 ? 'text-[min(4.4vw,2.6rem)]' : item.title.length > 32 ? 'text-[min(5vw,2.6rem)]' : item.title.length > 24 ? 'text-[min(5.9vw,2.6rem)]' : 'text-[min(6.8vw,2.6rem)]'} lg:px-10 lg:pt-3 lg:text-[min(3.1vw,6.2svh)]`}>{item.title}</h3>
            {(item.text || item.points) && (
              <div className="mt-auto px-5 pt-24 pb-6 lg:max-w-[68%] lg:px-10 lg:pt-8 lg:pb-9">
                {item.text && (
                  <p className="text-shadow-[0_1px_14px_rgb(38_18_42/0.9)] lg:text-lead">
                    <Rich text={item.text} />
                  </p>
                )}
                {item.points && (
                  <ul className="grid gap-x-8 lg:grid-cols-2">
                    {item.points.map((point) => (
                      <li key={point} className="border-t border-white/25 py-2 leading-snug max-lg:text-base">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
      {(end || action) && (
        <div className="mt-10 px-2 md:px-0 lg:mt-14">
          {end && (
            <p className="max-w-[70ch] text-subhead">
              <Rich text={end} />
            </p>
          )}
          {action && (
            <Button href={action.href} tone="lime" className="mt-7">
              {action.label}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
