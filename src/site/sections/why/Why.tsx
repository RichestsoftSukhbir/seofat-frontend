'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { why } from '@/site/content/why';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';

gsap.registerPlugin(ScrollTrigger);

/** Giant headline with the office photo opening up and sliding up beside it. */
export function Why() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // The place of the photo stands still, so it can be measured; only the photo inside it moves.
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '[data-place]', start: 'top bottom', end: 'center 45%', scrub: 0.4, invalidateOnRefresh: true } })
          .fromTo('[data-frame]', { y: () => innerWidth * 0.12, clipPath: 'inset(14% 20% 14% 20% round 1.5rem)' }, { y: 0, clipPath: 'inset(0% 0% 0% 0% round 1.5rem)' }, 0)
          .fromTo('[data-office]', { scale: 1.25 }, { scale: 1 }, 0);

        gsap.from('[data-lead] > *', { y: 48, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '[data-lead]', start: 'top 85%' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink px-5 py-24 text-white md:px-12 lg:py-40">
      <RevealHeadline size="giant" lines={why.title} />

      <div className="lg:grid lg:grid-cols-[1fr_45vw] lg:gap-x-[5vw]">
        {/* On large screens the photo reaches up into the free space beside the second line. */}
        <div data-place className="relative z-10 -mt-3 lg:order-2 lg:-mt-[13.5vw]">
          <div data-frame className="aspect-square overflow-hidden rounded-3xl md:aspect-3/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              data-office
              src={why.image.src}
              alt={why.image.alt}
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-[85%_50%]"
            />
          </div>
        </div>

        <div data-lead className="mt-12 lg:mt-14">
          <p className="max-w-[44ch] text-lead text-white/85">{why.lead}</p>
          <div className="mt-8">
            <Button href="/contact-us/">{why.button}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
