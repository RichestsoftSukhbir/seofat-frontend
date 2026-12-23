'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { PlayingCard } from '../parts/PlayingCard';
import { suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Cards lie face down and turn around one by one, until they spell the word. */
export function Word({ title, texts, cards, next }: Of<'word'>) {
  const root = useRef<HTMLElement>(null);
  const [lead, ...others] = texts;

  useSectionMotion(
    () => {
      const media = gsap.matchMedia();
      media.add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', phone: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, (context) => {
        const { wide } = context.conditions!;
        const timeline = gsap.timeline({
          defaults: { ease: 'power1.inOut' },
          scrollTrigger: wide ? { trigger: '[data-hold]', start: 'top top', end: 'bottom bottom', scrub: 0.4 } : { trigger: '[data-cards]', start: 'top 85%', end: 'bottom 62%', scrub: 0.4 },
        });
        gsap.utils.toArray<HTMLElement>('[data-turn]', root.current).forEach((card, index) => {
          timeline.fromTo(card, { rotationY: 180 }, { rotationY: 0, duration: 1 }, 0.3 + index * 0.75).to(card.parentElement, { keyframes: { y: [0, -34, 0], scale: [1, 1.07, 1] }, duration: 1 }, 0.3 + index * 0.75);
        });
        timeline.to({}, { duration: 0.8 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-felt text-white">
      <div data-hold className="motion-safe:lg:h-[260svh]">
        <div className="overflow-hidden bg-[radial-gradient(75%_75%_at_50%_45%,#14604a,var(--color-felt)_60%,#0a3327)] px-3 pt-20 pb-10 md:px-12 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-24 motion-safe:lg:sticky motion-safe:lg:top-0">
          <div className="px-2 lg:flex lg:items-end lg:justify-between lg:gap-[5vw] lg:px-0">
            <RevealHeadline size="title" lines={[title]} className="lg:shrink-0 lg:text-[min(5vw,11svh)]" />
            <p className="mt-4 max-w-[52ch] lg:mt-0">{lead}</p>
          </div>
          <ol data-cards className="mt-8 grid grid-cols-3 gap-2.5 md:grid-cols-6 lg:mt-[4svh] lg:flex lg:justify-center lg:gap-[1.3vw]">
            {cards.map(({ letter, name }, index) => (
              <li key={letter + index} className="aspect-5/7 [perspective:60rem] lg:h-[min(44svh,20vw)]">
                <div data-turn className="relative size-full will-change-transform [transform-style:preserve-3d]">
                  <div className="absolute inset-0 backface-hidden">
                    <PlayingCard letter={letter} suit={suitNames[index % 4]}>
                      <h3 className="px-[8cqw] text-[max(9.5cqw,0.75rem)] leading-[1.15] font-bold text-ink">{name}</h3>
                    </PlayingCard>
                  </div>
                  <div aria-hidden className="absolute inset-0 rounded-[clamp(0.75rem,1.2vw,1.25rem)] border-[0.4rem] border-cream bg-suit bg-[repeating-linear-gradient(45deg,rgb(255_255_255/0.22)_0_1px,transparent_1px_0.7rem),repeating-linear-gradient(-45deg,rgb(255_255_255/0.22)_0_1px,transparent_1px_0.7rem)] shadow-[0_0.6rem_1.6rem_rgb(0_0_0/0.4)] backface-hidden [transform:rotateY(180deg)] motion-reduce:hidden" />
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-4 px-2 lg:mt-[4svh] lg:grid-cols-2 lg:gap-[5vw] lg:px-0 short:text-base">
            {others.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </div>
      {next && (
        <div className="grid gap-5 bg-[#0a3327] px-5 py-12 md:px-12 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center lg:gap-[4vw]">
          <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.75rem)] leading-tight uppercase">{next.title}</h3>
          <p>{next.text}</p>
          <Button href={next.action.href} tone="lime" className="justify-self-start">
            {next.action.label}
          </Button>
        </div>
      )}
    </section>
  );
}
