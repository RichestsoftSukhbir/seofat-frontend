'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Chip } from '../parts/Chip';
import { ChipEdge } from '../parts/ChipEdge';
import { PlayingCard } from '../parts/PlayingCard';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const letters = [
  { letter: 'S', suit: 'spade', place: 'left-[-1%] top-[19%] -rotate-18', float: 3.2 },
  { letter: 'E', suit: 'heart', place: 'left-[17%] top-[4%] -rotate-4', float: 2.7 },
  { letter: 'O', suit: 'club', place: 'left-[36%] top-[1%] rotate-12', float: 3.7 },
] as const;

const hover = (seconds: number) => ({ animation: `hover-in-air ${seconds}s ease-in-out infinite alternate` });

/** A dealer in red throws the cards S, E and O into the air. Sizes are parts of the photo. */
function Cards() {
  return (
    <div data-person className="absolute right-0 bottom-0 aspect-1257/1000 h-[min(19rem,72vw)] sm:h-[24rem] lg:h-[29rem] 2xl:h-[36rem]">
      <img src="/assets/images/casino/red-dealer.avif" alt="" width={1257} height={1000} loading="lazy" decoding="async" className="size-full" />
      {letters.map(({ letter, suit, place, float }) => (
        <div key={letter} className={`absolute aspect-5/7 w-[16.5%] ${place}`}>
          <div data-card className="size-full">
            <div style={hover(float)} className="size-full motion-reduce:animate-none!">
              <PlayingCard letter={letter} suit={suit} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** A player in a tuxedo flips the lime chip, in front of three stacks that grow. */
function ChipFlip() {
  return (
    <>
      <div className="absolute right-3 bottom-0 flex w-40 items-end gap-2 lg:right-[2vw] lg:w-[19vw] lg:gap-[1vw]">
        {[7, 12, 17].map((count, stack) => (
          <span key={count} data-stack className="grid flex-1 gap-px">
            {Array.from({ length: count }, (_, level) => (
              <ChipEdge key={level} kind={stack + level} />
            ))}
          </span>
        ))}
      </div>
      <div data-person className="absolute right-14 bottom-0 aspect-916/1000 h-[19rem] sm:h-[24rem] lg:right-[9vw] lg:h-[29rem] 2xl:h-[36rem]">
        <img src="/assets/images/casino/chip-flipper.avif" alt="" width={916} height={1000} loading="lazy" decoding="async" className="size-full" />
        <div className="absolute top-[2%] left-[-4%] w-[31%] [perspective:40rem]">
          <div data-chip className="[transform-style:preserve-3d]">
            <Chip className="w-full backface-hidden" />
            <Chip className="absolute inset-0 w-full backface-hidden [transform:rotateX(180deg)]" />
          </div>
        </div>
      </div>
    </>
  );
}

/** Call to action like the one of the homepage: one color, one person who comes out over the edge, and something in the air. */
export function Banner({ title, text, action, next, look }: Of<'banner'>) {
  const root = useRef<HTMLElement>(null);
  const cards = look === 'cards';

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = root.current!.querySelector('[data-stage]');
        gsap.from('[data-person]', { yPercent: 16, ease: 'none', scrollTrigger: { trigger, start: 'top 95%', end: 'top 35%', scrub: 0.5 } });
        const timeline = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger, start: 'top 70%', end: 'top 12%', scrub: 0.6 } });
        if (cards) {
          // All three leave the open hand.
          const from = [[40, 95], [-70, 175], [-190, 195]];
          gsap.utils.toArray<HTMLElement>('[data-card]', root.current).forEach((card, index) => {
            timeline.from(card, { xPercent: from[index][0], yPercent: from[index][1], rotation: -200 + index * 40, scale: 0.35, autoAlpha: 0, duration: 1 }, index * 0.28);
          });
        } else {
          timeline.from('[data-chip]', { yPercent: 92, rotationX: -1080, scale: 0.55, duration: 1.4 }, 0).from('[data-stack]', { yPercent: 100, duration: 0.8, stagger: 0.25 }, 0.1);
        }
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink px-3 pt-10 pb-6 md:px-12 lg:pt-28 lg:pb-10 2xl:pt-36">
      <div className={`relative isolate rounded-3xl p-6 pb-[20.5rem] sm:pb-[25.5rem] md:p-12 md:pb-[26rem] lg:flex lg:min-h-[27rem] lg:flex-col lg:justify-center lg:pr-[48%] lg:pb-12 2xl:min-h-[31rem] ${cards ? 'bg-suit text-white' : 'bg-lime text-ink'}`}>
        <RevealHeadline size="heading" lines={[title]} accent="text-white" className="lg:text-[clamp(2.75rem,4.3vw,5.5rem)]" />
        {text && <p className="mt-5 max-w-[48ch] text-lead lg:max-w-[40ch] 2xl:max-w-[48ch] [&_a]:decoration-current [&_a:hover]:text-inherit"><Rich text={text} /></p>}
        <Button href={action.href} tone={cards ? 'white' : 'ink'} className="mt-7 self-start">
          {action.label}
        </Button>
        {next && (
          <a href={next.href} className="mt-5 self-start font-semibold underline decoration-2 underline-offset-4">
            {next.label}
          </a>
        )}
        {/* Open at the top, so the person can stand out over the edge. */}
        <div data-stage aria-hidden className="pointer-events-none absolute inset-x-0 -top-44 bottom-0 -z-10 overflow-hidden rounded-b-3xl max-lg:top-0">
          {cards ? <Cards /> : <ChipFlip />}
        </div>
      </div>
    </section>
  );
}
