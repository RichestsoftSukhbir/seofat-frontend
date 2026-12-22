'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { pageOne } from '@/site/content/page-one';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';

gsap.registerPlugin(ScrollTrigger);

/**
 * Banner in the blue of its picture. The first search result comes out of the laptop like a print,
 * and moves up a little more while the button is pointed at.
 */
export function PageOne() {
  const root = useRef<HTMLElement>(null);

  const { contextSafe } = useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-sheet]', { yPercent: 100, duration: 1.9, ease: 'power2.inOut', scrollTrigger: { trigger: '[data-picture]', start: 'center 80%' } });
      });
    },
    { scope: root },
  );

  const feed = contextSafe((more: boolean) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // `y` is separate from yPercent, so pointing at the button never cuts off the print.
    gsap.to('[data-sheet]', { y: more ? '-1.1vw' : 0, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
  });

  return (
    // The gradient repeats the left edge of the picture, so the picture has no visible border.
    <section
      ref={root}
      className="relative overflow-hidden bg-[#011c61] text-white xl:min-h-(--height) xl:bg-[linear-gradient(#011550,#011a5c_13%,#011c62_40%,#011d65_52%,#011c63_64%,#072572_87%,#031f65)] xl:[--height:min(52rem,92svh,46vw)]"
    >
      <div className="relative z-10 flex flex-col items-start px-5 pt-20 md:px-12 xl:min-h-(--height) xl:max-w-[50vw] xl:justify-center xl:py-16">
        <RevealHeadline size="title" lines={pageOne.title} />
        <p className="mt-6 max-w-[42ch] text-lead text-white/90 xl:mt-8">{pageOne.text}</p>
        <div className="mt-9" onPointerEnter={() => feed(true)} onPointerLeave={() => feed(false)} onFocus={() => feed(true)} onBlur={() => feed(false)}>
          <Button href="/contact-us/">{pageOne.button}</Button>
        </div>
      </div>

      <div
        data-picture
        aria-hidden
        className="relative aspect-3/2 w-full xl:absolute xl:right-0 xl:bottom-0 xl:h-full xl:w-auto"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pageOne.laptop} alt="" loading="lazy" decoding="async" className="size-full mask-t-from-75% xl:mask-t-from-100% xl:mask-l-from-80%" />
        {/* Cut along the front edge of the slot in the lid. */}
        <div className="absolute inset-0 [clip-path:polygon(0_0,100%_0,100%_42.98%,0_40.75%)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-sheet src={pageOne.sheet} alt="" loading="lazy" decoding="async" className="absolute top-[2.344%] left-[21.484%] w-[47.786%]" />
        </div>
      </div>
    </section>
  );
}
