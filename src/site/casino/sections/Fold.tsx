'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Suit } from '../parts/Suit';
import { suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

type Point = Of<'fold'>['items'][number];

const side = 'overflow-hidden motion-safe:absolute';
/** Where a page lies before it turns: right half on computers, upper half on phones. */
const closed = 'motion-safe:inset-x-0 motion-safe:top-0 motion-safe:h-1/2 motion-safe:lg:inset-y-0 motion-safe:lg:right-0 motion-safe:lg:left-1/2 motion-safe:lg:h-full';
const opened = 'motion-safe:inset-x-0 motion-safe:bottom-0 motion-safe:h-1/2 motion-safe:lg:inset-y-0 motion-safe:lg:right-1/2 motion-safe:lg:left-0 motion-safe:lg:h-full';

function Words({ item, index }: { item: Point; index: number }) {
  const mark = (
    <span className={`flex flex-col items-center gap-1 font-display text-3xl leading-none lg:text-[clamp(2.25rem,3vw,3.75rem)] ${index % 2 ? 'text-suit' : ''}`}>
      {'A23456789'[index]}
      <Suit name={suitNames[index % 4]} className="size-6 lg:size-[clamp(1.75rem,2.2vw,2.75rem)]" />
    </span>
  );
  return (
    <div className="flex size-full items-center bg-cream p-6 text-ink max-lg:gap-5 lg:p-[2.6vw]">
      <span aria-hidden className="self-start lg:absolute lg:top-[2vw] lg:left-[2vw]">
        {mark}
      </span>
      <p className="font-display text-[clamp(1.45rem,6.6vw,2.6rem)] leading-[1.12] text-balance uppercase max-lg:max-w-[18ch] lg:px-[2.8vw] lg:pt-[2vw] lg:text-[min(3vw,6.4svh)]"><Rich text={item.text} /></p>
      <span aria-hidden className="absolute right-[2vw] bottom-[2vw] hidden rotate-180 lg:block">
        {mark}
      </span>
    </div>
  );
}

const Photo = ({ item }: { item: Point }) => <img src={item.image} alt="" width={1000} height={700} loading="lazy" decoding="async" className="size-full object-cover" />;

/**
 * One very big card that opens in the middle. Scrolling turns its pages: a photo in front, the next point behind it.
 * Phones: it turns from top to bottom, like a wall calendar.
 */
export function Fold({ title, items }: Of<'fold'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', narrow: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const wide = conditions!.wide;
        const leaves = gsap.utils.toArray<HTMLElement>('[data-leaf]', root.current);
        const timeline = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
        leaves.forEach((leaf, index) => {
          const [front, back] = [...leaf.querySelectorAll('[data-shade]')];
          const at = 0.35 + index * 1.35;
          // The page nearest to the reader is on top: the first one before turning, the last one after it.
          const stack = () => (leaf.style.zIndex = String(Math.abs(Number(gsap.getProperty(leaf, wide ? 'rotationY' : 'rotationX'))) < 90 ? leaves.length - index : index + 1));
          stack();
          timeline
            .to(leaf, { [wide ? 'rotationY' : 'rotationX']: -180, duration: 1, ease: 'sine.inOut', onUpdate: stack }, at)
            .fromTo(front, { opacity: 0 }, { opacity: 0.6, duration: 0.5, ease: 'none' }, at)
            .fromTo(back, { opacity: 0.45 }, { opacity: 0, duration: 0.5, ease: 'none' }, at + 0.5);
        });
        timeline.to({}, { duration: 0.35 });
        gsap.from('[data-book]', { yPercent: 14, scale: 0.9, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top top', scrub: 0.4 } });
      });
    },
    { scope: root },
  );

  const shade = <span data-shade aria-hidden className="absolute inset-0 bg-ink opacity-0 motion-reduce:hidden" />;

  return (
    <section ref={root} style={{ '--turns': items.length - 1 } as CSSProperties} className="bg-ink text-white motion-safe:h-[calc(100svh+var(--turns)*48svh)] motion-safe:lg:h-[calc(100svh+var(--turns)*62svh)]">
      <div className="flex flex-col overflow-clip bg-ink bg-[radial-gradient(70%_70%_at_50%_70%,#5d0a1b,transparent)] px-4 pt-20 pb-6 md:px-12 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh lg:pt-[max(5.5rem,11svh)] lg:pb-[5svh]">
        <RevealHeadline size="heading" lines={[title]} className="text-center lg:text-[min(4.4vw,9svh)]" />
        <div className="mt-6 min-h-0 flex-1 lg:mt-[4svh]">
          <ul data-book className="relative mx-auto h-full max-w-[100rem] [perspective:90rem] motion-reduce:[perspective:none] overflow-visible motion-reduce:grid motion-reduce:h-auto motion-reduce:gap-3 motion-reduce:lg:grid-cols-2">
            <li className={`${side} ${opened} rounded-b-3xl motion-reduce:relative motion-reduce:rounded-3xl lg:rounded-b-none lg:rounded-l-3xl`}>
              <Words item={items[0]} index={0} />
            </li>
            {items.slice(1).map((item, index) => (
              <li key={item.text} data-leaf className={`${closed} origin-bottom motion-reduce:contents motion-safe:absolute motion-safe:[transform-style:preserve-3d] lg:origin-left`}>
                <div className="overflow-hidden rounded-t-3xl motion-reduce:rounded-3xl motion-safe:absolute motion-safe:inset-0 motion-safe:backface-hidden lg:rounded-t-none lg:rounded-r-3xl">
                  <Photo item={items[index]} />
                  {shade}
                </div>
                <div className="relative overflow-hidden rounded-b-3xl motion-reduce:rounded-3xl motion-safe:absolute motion-safe:inset-0 motion-safe:backface-hidden motion-safe:max-lg:[transform:rotateX(180deg)] lg:rounded-b-none lg:rounded-l-3xl motion-safe:lg:[transform:rotateY(180deg)]">
                  <Words item={item} index={index + 1} />
                  {shade}
                </div>
              </li>
            ))}
            <li aria-hidden className={`${side} ${closed} rounded-t-3xl motion-reduce:rounded-3xl lg:rounded-t-none lg:rounded-r-3xl`}>
              <Photo item={items[items.length - 1]} />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
