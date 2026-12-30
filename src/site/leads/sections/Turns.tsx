'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Three cards of the same size. Each one shows what you will not get, crosses it out, then turns around and shows what you get instead. */
export function Turns({ title, items }: Of<'turns'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const { wide } = conditions as { wide: boolean };
        gsap.utils.toArray<HTMLElement>('[data-turn]', root.current).forEach((card, index) => {
          const find = gsap.utils.selector(card);
          gsap
            .timeline({ delay: wide ? index * 0.22 : 0, scrollTrigger: { trigger: wide ? '[data-turns]' : card, start: wide ? 'top 62%' : 'top 68%' } })
            .from(find('[data-strike]'), { scaleX: 0, duration: 0.4, ease: 'power3.inOut', stagger: 0.12 }, 0.15)
            .fromTo(find('[data-both]'), { rotationY: -180 }, { rotationY: 0, duration: 0.95, ease: 'power3.inOut' }, 0.7)
            .fromTo(card, { z: 0 }, { z: 60, duration: 0.47, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.7)
            .from(find('[data-words] > *'), { y: 26, autoAlpha: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07 }, 1.2);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink px-3 py-16 text-white md:px-12 lg:py-24">
      <RevealHeadline size="title" lines={[title]} className="px-2 text-balance max-md:text-[clamp(2.6rem,11.4vw,4.5rem)] md:px-0 lg:text-center lg:text-[min(5.6vw,11svh)]" />
      <ul data-turns className="mt-8 grid gap-3 [perspective:1400px] md:max-lg:grid-cols-2 lg:mt-[5svh] lg:grid-cols-3 lg:gap-[1.4vw]">
        {items.map(({ not, title: name, text, image, color }) => (
          <li key={name} data-turn style={{ '--wall': color } as CSSProperties} className="[transform-style:preserve-3d] md:max-lg:last:col-span-2 max-lg:[perspective:1100px]">
            <div data-both className="relative h-[min(31rem,125vw)] [transform-style:preserve-3d] lg:h-[min(66svh,40vw)]">
              {/* What you get: this side also shows without motion. */}
              <div className="absolute inset-0 isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-(--wall) p-6 [backface-visibility:hidden] lg:p-[1.8vw]">
                <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-x-0 top-0 -z-10 h-[88%] w-full object-cover object-top" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-[linear-gradient(transparent,var(--wall)_52%)]" />
                <div data-words>
                  <p className="w-fit text-lead text-white/85 line-through decoration-lime decoration-2">
                    <span className="sr-only">Not: </span>
                    {not}
                  </p>
                  <h3 className="mt-1 font-display text-[clamp(1.9rem,8vw,2.6rem)] leading-[1.08] text-lime uppercase lg:text-[min(2.7vw,5.4svh)]">{name}</h3>
                  <p className="mt-2 leading-normal lg:text-[max(1rem,min(1.15vw,1.3rem))]">{text}</p>
                </div>
              </div>
              <div aria-hidden className="absolute inset-0 grid place-items-center rounded-3xl bg-[#262d3f] [backface-visibility:hidden] [transform:rotateY(180deg)] motion-reduce:hidden">
                <p className="text-center font-display text-[clamp(4rem,19vw,6rem)] leading-[1.12] text-white/90 uppercase lg:text-[min(6.6vw,14svh)]">
                  {not.split(' ').map((word) => (
                    <span key={word} className="relative mx-auto block w-fit">
                      {word}
                      <span data-strike className="absolute -inset-x-[0.12em] top-[52%] h-[0.09em] origin-left bg-lime" />
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
