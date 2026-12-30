'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Call to action: a room in one color. The photo (3:2) is always shown in its full height, nothing of it is cut off; its empty wall flows into the card, so words and picture are one. The window light moves with the scroll. */
export function Scene({ title, texts, image, color, dark, action }: CleanOf<'scene'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: '[data-room]', start: 'top 95%', end: 'top 25%', scrub: 0.6 };
        gsap.from('[data-room]', { clipPath: 'inset(14% 9% 14% 9% round 3rem)', ease: 'none', scrollTrigger: { ...scrollTrigger, trigger: root.current } });
        gsap.from('[data-photo]', { xPercent: 12, ease: 'none', scrollTrigger: { ...scrollTrigger, trigger: root.current } });
        gsap.fromTo('[data-light]', { xPercent: -70 }, { xPercent: 90, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink px-3 py-10 md:px-12 lg:py-20">
      <div data-room className={`relative isolate flex flex-col overflow-hidden rounded-3xl lg:min-h-[29rem] lg:justify-center 2xl:min-h-[36rem] ${dark ? 'text-white' : 'text-ink'}`} style={{ background: color }}>
        <img data-photo src={image} alt="" loading="lazy" decoding="async" className="order-last -z-10 -mt-8 aspect-[3/2] w-full object-cover object-right [mask-image:linear-gradient(transparent,#000_30%)] lg:absolute lg:top-0 lg:right-0 lg:mt-0 lg:h-full lg:w-auto lg:max-w-none lg:[mask-image:linear-gradient(90deg,transparent,#000_42%)]" />
        <span data-light aria-hidden className="pointer-events-none absolute inset-y-[-20%] left-0 -z-10 w-1/2 rotate-12 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.16)_30%,transparent_34%,transparent_38%,rgb(255_255_255/0.16)_42%,rgb(255_255_255/0.1)_70%,transparent)]" />
        <div className="p-6 pb-0 md:p-12 lg:w-[56%] lg:pb-12">
          <RevealHeadline size="heading" accent="text-white" lines={[title]} className="text-balance max-md:text-[clamp(2.1rem,9.4vw,4rem)] lg:text-[clamp(2.5rem,3.9vw,5.25rem)]" />
          {texts.map((text) => (
            <p key={text} className="mt-4 max-w-[54ch] text-lead font-medium [&_a]:decoration-current [&_a:hover]:text-inherit">
              <Rich text={text} />
            </p>
          ))}
          <Button href={action.href} tone={dark ? 'white' : 'ink'} className="mt-7">
            {action.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
