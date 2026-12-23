'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** All names of the list as big lines. A lime bar goes from one to the next, like on a board where the turn moves on. */
export function NamesScene({ title, text, action, words }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const names = gsap.utils.toArray<HTMLElement>('[data-name]');
        gsap.from(names.map((name) => name.firstElementChild!), { yPercent: 110, duration: 0.9, stagger: 0.09, delay: 0.15, ease: 'power3.out' });
        const turn = gsap.timeline({ repeat: -1, delay: 1.2, scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' } });
        names.forEach((name, index) => {
          const bar = name.querySelector('[data-bar]');
          const word = name.querySelector('[data-word]');
          turn
            .fromTo(bar, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.55, ease: 'power3.inOut' }, index * 1.5)
            .to(word, { color: '#151923', x: '0.35em', duration: 0.45, ease: 'power3.inOut' }, '<')
            .set(bar, { transformOrigin: '100% 50%' }, index * 1.5 + 1.45)
            .to(bar, { scaleX: 0, duration: 0.55, ease: 'power3.inOut' }, index * 1.5 + 1.5)
            .to(word, { color: '#ffffff', x: 0, duration: 0.45, ease: 'power3.inOut' }, '<');
        });
        gsap.to('[data-list]', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.4 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex min-h-svh flex-col gap-12 overflow-clip bg-felt bg-[radial-gradient(70%_80%_at_80%_50%,#14604a,var(--color-felt)_60%,#062219)] px-5 pt-28 pb-12 md:px-12 lg:grid lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-[4vw] lg:pt-24 lg:pb-8">
      <Words title={title} text={text} action={action} headline="lg:text-[min(4.6vw,10.5svh)]" />
      <ul data-list aria-hidden>
        {words.map((word) => (
          <li key={word} data-name className="relative overflow-clip border-b-2 border-white/20 font-display text-[clamp(1.6rem,8vw,3.2rem)] leading-[1.45] whitespace-nowrap uppercase lg:text-[min(3.7vw,8svh)]">
            <div>
              <i data-bar className="absolute inset-0 origin-left scale-x-0 bg-lime" />
              <span data-word className="relative inline-block">
                {word}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
