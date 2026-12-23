'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { Headline } from '@/site/ui/Headline';
import type { SceneProps } from './Start';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** The name of the place in letters as wide as the screen, cut out of a photo. The last line of the title is the name. The photo slides past behind the letters. */
export function LettersScene({ title, text, action, image }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const name = title[title.length - 1].replaceAll('*', '');

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-letter]', { yPercent: 105, duration: 1.1, stagger: 0.07, ease: 'power3.out' });
        gsap.fromTo('[data-letter]', { backgroundPositionY: '68%' }, { backgroundPositionY: '100%', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.4 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-light-start className="flex min-h-svh flex-col justify-center overflow-clip bg-cream px-3 pt-28 pb-10 text-ink md:px-12 lg:pt-24 lg:pb-8">
      <h1 aria-label={title.join(' ').replaceAll('*', '')}>
        <span aria-hidden className="block px-2 lg:px-0">
          <Headline as="p" size="heading" lines={title.slice(0, -1)} accent="text-suit" className="lg:text-[min(4.6vw,9svh)]" />
        </span>
        <span aria-hidden className="mt-2 flex justify-between font-display text-[min(27vw,70svh)] leading-[1.12] uppercase lg:text-[min(25.5vw,50svh)] lg:justify-start lg:gap-[0.02em]">
          {[...name].map((letter, index) => (
            <span key={index} className="overflow-clip">
              {/* Every letter shows its own part of the same photo. */}
              <span
                data-letter
                style={{ backgroundImage: `url(${image})`, backgroundPosition: `${(index / (name.length - 1)) * 100}% 68%`, backgroundSize: `${name.length * 100}% auto` }}
                className="block bg-suit bg-clip-text text-transparent"
              >
                {letter}
              </span>
            </span>
          ))}
        </span>
      </h1>
      <div className="mt-6 px-2 lg:mt-[3svh] lg:flex lg:items-center lg:justify-between lg:gap-[5vw] lg:px-0">
        <p className="max-w-[75ch]">{text}</p>
        <Button href={action.href} tone="ink" className="mt-7 shrink-0 lg:mt-0">
          {action.label}
        </Button>
      </div>
    </div>
  );
}
