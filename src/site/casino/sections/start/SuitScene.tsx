'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { suits } from '../../parts/suits';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, useGSAP);

const order = [suits.heart, suits.club, suits.diamond, suits.spade];

/** One giant suit that melts into the next: spade, heart, club, diamond. It rests while it is off the screen. */
export function SuitScene({ title, text, action }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const change = gsap.timeline({ repeat: -1, delay: 1.1, scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' } });
        order.forEach((shape, index) => {
          change
            .to('[data-suit]', { morphSVG: { shape, shapeIndex: 'auto' }, duration: 0.9, ease: 'power3.inOut' })
            .to('[data-lean]', { rotation: index % 2 ? -7 : 7, duration: 0.9, ease: 'power3.inOut' }, '<')
            .to({}, { duration: 1 });
        });
        gsap.from('[data-lean]', { scale: 0, rotation: -120, duration: 1.2, ease: 'back.out(1.4)' });
        gsap.to('[data-move]', { yPercent: 22, rotation: 24, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative flex min-h-svh flex-col overflow-clip bg-[radial-gradient(60%_70%_at_78%_50%,#26304a,transparent)] px-5 pt-28 pb-12 md:px-12 lg:justify-center lg:pt-24">
      <Words title={title} text={text} action={action} className="lg:max-w-[56vw]" headline="lg:text-[min(5.2vw,11.5svh)]" />
      <div aria-hidden className="pointer-events-none mx-auto mt-8 size-[78vw] lg:absolute lg:top-1/2 lg:right-[1vw] lg:mt-0 lg:size-[min(43vw,86svh)] lg:-translate-y-1/2">
        <div data-move className="size-full">
          <svg data-lean viewBox="0 0 24 24" className="size-full overflow-visible">
            <path data-suit fill="#b8fb3c" d={suits.spade} />
          </svg>
        </div>
      </div>
    </div>
  );
}
