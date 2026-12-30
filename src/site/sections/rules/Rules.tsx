'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { type RulesContent, rules as homeRules } from '@/site/content/rules';
import { RevealHeadline } from '@/site/ui/RevealHeadline';

gsap.registerPlugin(ScrollTrigger);

/** Height of each photo on large screens. The first two leave room above them for the headline. */
const heights = ['lg:h-[11vw]', 'lg:h-[17vw]', 'lg:h-[34vw]'];

/** Three cards from thin to fat. The photos grow up from their lower edge, and what we leave out is crossed out. */
export function Rules({ rules = homeRules }: { rules?: RulesContent }) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ move: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 64rem)' }, ({ conditions }) => {
        const { move, wide } = conditions as { move: boolean; wide: boolean };
        if (!move) return;
        gsap.utils.toArray<HTMLElement>('[data-rule]', root.current).forEach((rule, index) => {
          const find = gsap.utils.selector(rule);
          gsap
            .timeline({ delay: wide ? index * 0.18 : 0, scrollTrigger: { trigger: wide ? '[data-rules]' : rule, start: wide ? 'top 45%' : 'top 80%' } })
            .fromTo(find('[data-photo]'), { clipPath: 'inset(100% 0% 0% 0% round 1.5rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', duration: 1.1, ease: 'power3.inOut' }, 0)
            .from(find('img'), { scale: 1.25, duration: 1.5, ease: 'power3.out' }, 0.1)
            .from(find('[data-text] > *'), { y: 32, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, 0.5)
            .from(find('[data-cross]'), { scaleX: 0, duration: 0.6, ease: 'power3.inOut' }, 1.1);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-x-clip bg-ink px-5 py-24 text-white md:px-12 lg:py-36">
      <RevealHeadline size="title" lines={rules.title} className="relative z-10 lg:absolute" />
      <ul data-rules className="mt-14 grid gap-16 lg:mt-0 lg:grid-cols-[1fr_1.25fr_1.6fr] lg:grid-rows-[auto_auto] lg:gap-x-[2vw] lg:gap-y-8">
        {rules.list.map(({ not, title, text, image }, index) => (
          <li key={title} data-rule className="lg:row-span-2 lg:grid lg:grid-rows-subgrid">
            <div data-photo className={`aspect-4/3 self-end overflow-hidden rounded-3xl lg:aspect-auto ${heights[index]}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <div data-text className="mt-6 lg:mt-0">
              <p aria-hidden className="relative w-fit text-body text-white/60">
                {not}
                <span data-cross className="absolute inset-x-[-0.25rem] top-1/2 h-0.5 origin-left bg-lime" />
              </p>
              <h3 className="mt-1 text-subhead font-semibold">
                {title} <span className="sr-only">over {not.toLowerCase()}</span>
              </h3>
              <p className="mt-3 max-w-[46ch] text-body text-white/75">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
