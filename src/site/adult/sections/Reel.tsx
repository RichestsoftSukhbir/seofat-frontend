'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** A film as wide as the screen. The scroll pulls it on, frame by frame, and every frame rests for a moment. */
export function Reel({ title, text, items }: Of<'reel'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const film = root.current!.querySelector<HTMLElement>('[data-film]')!;
        const words = gsap.utils.toArray<HTMLElement>('[data-words]', film);
        const place = { at: -0.3 };
        const pull = () => {
          const frame = Math.round(place.at);
          const off = (place.at - frame) * 2;
          const at = gsap.utils.clamp(0, items.length - 1, frame + off ** 5 / 2);
          film.style.transform = `translateX(${-at * 100}%)`;
          // The words come a little later than their photo.
          words.forEach((word, index) => (word.style.transform = `translateX(${(index - at) * 38}%)`));
        };
        gsap.to(place, { at: items.length - 0.7, ease: 'none', onUpdate: pull, scrollTrigger: { trigger: '[data-hold]', start: 'top top', end: 'bottom bottom', scrub: 0.4 } });
        pull();
      });
    },
    { scope: root },
  );

  const holes = 'h-7 shrink-0 bg-[radial-gradient(closest-side,#0e0711_98%,transparent)] [background:repeating-linear-gradient(90deg,transparent_0_1.1rem,#f7dfe4_1.1rem_2.5rem,transparent_2.5rem_3.6rem)] [mask:linear-gradient(transparent_25%,#000_25%_75%,transparent_75%)] lg:h-11';
  return (
    <section ref={root} className="bg-[#0e0711] text-white">
      {title && (
        <div className="px-5 pt-16 pb-9 md:px-12 lg:pt-24 lg:pb-12">
          <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance max-md:text-[clamp(2.4rem,11vw,4rem)] lg:text-[clamp(3rem,5.4vw,6.5rem)]" />
          {text && <p className="mt-4 max-w-[84ch] text-lead text-white/80">{text}</p>}
        </div>
      )}
      <div data-hold className="motion-safe:h-(--track)" style={{ '--track': `${items.length * 75 + 70}svh` } as React.CSSProperties}>
        <div className="overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-20 motion-safe:pb-3 lg:motion-safe:pb-6">
          <ul data-film className="h-full motion-safe:flex motion-safe:will-change-transform">
            {items.map((item) => (
              <li key={item.title} className="flex h-full w-full shrink-0 flex-col bg-[#050206] motion-reduce:mb-6">
                <span aria-hidden className={holes} />
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl motion-safe:mx-2 motion-reduce:min-h-[24rem] lg:rounded-3xl lg:motion-safe:mx-4">
                  <img src={item.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_35%,rgb(5_2_6/0.94)_82%)] lg:bg-[linear-gradient(transparent_30%,rgb(5_2_6/0.92)_90%)]" />
                  <div data-words className="absolute inset-x-0 bottom-0 p-5 pb-8 md:p-10 lg:p-12">
                    <h3 className="font-display text-[clamp(2.3rem,10.6vw,4.2rem)] leading-[1.04] text-balance uppercase lg:text-[min(6vw,12svh)]">{item.title}</h3>
                    <p className="mt-3 max-w-[60ch] text-lead lg:text-subhead short:text-lead">{item.text}</p>
                  </div>
                </div>
                <span aria-hidden className={holes} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
