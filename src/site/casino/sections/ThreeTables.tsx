'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** How the three cards lie in the hand at the start. */
const fan = [
  { x: -0.62, y: 0.05, turn: -13 },
  { x: 0, y: 0, turn: -1 },
  { x: 0.62, y: 0.07, turn: 12 },
];

/** Opening. Three photo cards in a fan; with the scroll they are laid out side by side over the whole screen. */
export function ThreeTables({ title, texts, action, cards }: Of<'three-tables'>) {
  const root = useRef<HTMLElement>(null);
  const [first, ...others] = texts;

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-deal]', { yPercent: 140, rotation: 30, duration: 1.1, stagger: 0.13, ease: 'power3.out' });
      });
      media.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
        const all = gsap.utils.toArray<HTMLElement>('[data-card]');
        const timeline = gsap.timeline({ defaults: { ease: 'power1.inOut', duration: 1 }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
        all.forEach((card, index) => {
          const { x, y, turn } = fan[index];
          const row = card.parentElement!;
          const small = () => Math.min(innerWidth * 0.205, innerHeight * 0.42) / card.offsetWidth;
          timeline.fromTo(
            card,
            {
              x: () => innerWidth * 0.76 + x * card.offsetWidth * small() - (row.offsetLeft + card.offsetLeft + card.offsetWidth / 2),
              y: () => innerHeight * (0.54 + y) - (row.offsetTop + card.offsetTop + card.offsetHeight / 2),
              scale: small,
              rotation: turn,
            },
            { x: 0, y: 0, scale: 1, rotation: 0 },
            index * 0.12,
          );
        });
        timeline
          .fromTo('[data-first]', { x: 0 }, { x: () => -innerWidth * 0.75, ease: 'power1.in', duration: 0.75 }, 0)
          .fromTo('[data-second]', { x: () => innerWidth }, { x: 0, ease: 'power2.out', duration: 0.8 }, 0.5)
          .to({}, { duration: 0.35 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink text-white motion-safe:lg:h-[230svh]">
      <div className="relative overflow-clip bg-[radial-gradient(60%_70%_at_76%_55%,#7d0b1f,transparent)] motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh">
        <div data-first className="flex flex-col items-start px-5 pt-28 md:px-12 motion-safe:lg:absolute motion-safe:lg:inset-y-0 motion-safe:lg:left-0 motion-safe:lg:w-[56vw] motion-safe:lg:justify-center motion-safe:lg:pt-20">
          <RevealHeadline as="h1" size="title" lines={title} className="max-md:text-[clamp(2.6rem,12.4vw,4.4rem)] lg:text-[min(5.4vw,12svh)]" />
          <p className="mt-5 max-w-[58ch] text-white/90 lg:mt-[3svh]">{first}</p>
          <Button href={action.href} tone="lime" className="mt-7">
            {action.label}
          </Button>
        </div>
        <div data-second className="px-5 md:px-12 max-lg:mt-10 max-lg:order-last lg:pt-10 motion-safe:lg:absolute motion-safe:lg:inset-x-0 motion-safe:lg:top-24 motion-safe:lg:pt-0">
          {others.map((text) => (
            <p key={text} className="max-w-[92ch] lg:text-[min(1.35rem,2.9svh)] lg:leading-normal">
              {text}
            </p>
          ))}
        </div>
        <ul className="grid grid-cols-3 gap-2 overflow-clip px-3 pt-9 pb-12 md:px-12 lg:gap-4 motion-safe:lg:absolute motion-safe:lg:inset-x-0 motion-safe:lg:top-[calc(6rem+22svh)] motion-safe:lg:bottom-0 motion-safe:lg:overflow-visible motion-safe:lg:pt-0 motion-safe:lg:pb-8">
          {cards.map(({ name, image }) => (
            <li key={name} data-card className="relative aspect-5/8 lg:aspect-auto lg:min-h-[24rem] motion-safe:lg:min-h-0 motion-safe:lg:will-change-transform">
              <div data-deal className="absolute inset-0 overflow-hidden rounded-2xl border-[0.3rem] border-cream shadow-[0_1.2rem_3rem_rgb(0_0_0/0.5)] lg:rounded-3xl lg:border-[0.45rem]">
                <img src={image} alt="" decoding="async" className="size-full object-cover" />
                <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-2.5 pt-14 pb-2.5 font-display text-[4.6vw] leading-tight uppercase lg:px-6 lg:pt-24 lg:pb-4 lg:text-[min(3.6vw,8svh)]">{name}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
