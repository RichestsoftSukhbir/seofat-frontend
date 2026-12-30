'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Long texts, one after the other. The big title of a chapter waits beside its text and fills with color while you read. */
export function Chapters({ title, texts, items, end }: Of<'chapters'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-chapter]', root.current).forEach((chapter) => {
          gsap.fromTo(chapter.querySelector('[data-fill]'), { backgroundSize: '100% 0%, 100% 100%' }, { backgroundSize: '100% 100%, 100% 100%', ease: 'none', scrollTrigger: { trigger: chapter, start: 'top 60%', end: 'bottom 62%', scrub: 0.4 } });
          gsap.from(chapter.querySelector('[data-line]'), { scaleX: 0, ease: 'none', scrollTrigger: { trigger: chapter, start: 'top 95%', end: 'top 45%', scrub: 0.4 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-[#f8f4f1] px-5 pt-16 pb-16 text-ink md:px-12 lg:pt-24 lg:pb-24">
      <RevealHeadline size="title" accent="text-[#d81b60]" lines={[title]} className="text-balance max-md:text-[clamp(2.5rem,11.6vw,4rem)] lg:text-[clamp(3rem,5.6vw,7rem)]" />
      {texts?.map((text) => (
        <p key={text} className="mt-5 max-w-[84ch] text-lead">
          {text}
        </p>
      ))}
      <div className="mt-10 lg:mt-14">
        {items.map((item) => (
          <article key={item.title} data-chapter className="relative py-9 lg:grid lg:grid-cols-[41%_1fr] lg:gap-[5vw] lg:py-14">
            <i data-line aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left bg-[#d81b60]" />
            <h3 className="font-display text-[clamp(2rem,9vw,3.4rem)] leading-[1.08] text-balance uppercase lg:sticky lg:top-28 lg:self-start lg:text-[min(3.7vw,4.6rem)]">
              <span data-fill className="bg-[linear-gradient(#d81b60,#d81b60),linear-gradient(var(--color-ink),var(--color-ink))] bg-clip-text bg-no-repeat text-transparent">
                {item.title}
              </span>
            </h3>
            <div className="mt-5 text-lead lg:mt-1 [&_a]:decoration-[#d81b60] [&_a:hover]:text-[#d81b60]">
              {item.blocks.map((block, index) =>
                typeof block === 'string' ? (
                  <p key={index} className="mb-4 last:mb-0">
                    <Rich text={block} />
                  </p>
                ) : (
                  <ul key={index} className="mb-5 last:mb-0">
                    {block.map((point) => (
                      <li key={point} className="border-t border-ink/15 py-2.5 font-semibold last:border-b">
                        <Rich text={point} />
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          </article>
        ))}
      </div>
      {end && (
        <div className="mt-4 rounded-3xl bg-plum p-6 text-white md:p-10 lg:mt-6 lg:p-14">
          <h3 className="font-display text-[clamp(2rem,9vw,3.4rem)] leading-[1.08] text-rose uppercase lg:text-[min(4vw,5rem)]">{end.title}</h3>
          {end.texts.map((text) => (
            <p key={text} className="mt-4 max-w-[84ch] text-lead">
              {text}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
