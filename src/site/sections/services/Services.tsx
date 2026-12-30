'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef, useState } from 'react';
import { type ServicesContent, services as homeServices } from '@/site/content/services';
import { scrollToY } from '@/site/layout/SmoothScroll';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { ServiceCard } from './ServiceCard';

gsap.registerPlugin(ScrollTrigger);

/**
 * Computers and tablets: held on screen while the row moves sideways, one pixel per pixel scrolled, so the section is exactly as tall
 * as the row is long. Phones: the services stand in two rows that pass each other, which takes less than half the scrolling.
 * With reduced motion it is a normal grid.
 */
export function Services({ services = homeServices }: { services?: ServicesContent }) {
  const { list } = services;
  const root = useRef<HTMLElement>(null);
  /** Which photos are open. */
  const [open, setOpen] = useState<boolean[]>([]);

  useSectionMotion(
    (_, contextSafe) => {
      const media = gsap.matchMedia();
      /** Only tells React when a photo really opens or closes. */
      const update = (now: boolean[]) => setOpen((before) => (now.join() === before.join() ? before : now));

      media.add('(prefers-reduced-motion: no-preference) and (max-width: 47.99rem)', () => {
        const section = root.current!;
        const list = section.querySelector<HTMLElement>('[data-list]')!;
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', section);
        const rows = [cards.filter((_, index) => index % 2 === 0), cards.filter((_, index) => index % 2 === 1)];
        /** How far a row reaches past the screen. */
        const length = (row: number) => rows[row].length * cards[0].offsetWidth - innerWidth;
        const place = (progress: number, row: number) => (row ? (progress - 1) * length(1) : -progress * length(0));

        const move = gsap
          .timeline({
            defaults: { ease: 'none', duration: 1 },
            scrollTrigger: {
              trigger: section,
              start: () => `top+=${list.previousElementSibling!.clientHeight} top`,
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(rows[0], { x: 0 }, { x: () => place(1, 0) }, 0)
          .fromTo(rows[1], { x: () => place(0, 1) }, { x: 0 }, 0);

        // The upper row comes in from the right, the lower one from the left. A photo opens when a third of its card can be seen.
        ScrollTrigger.create({
          trigger: list,
          start: 'top 60%',
          endTrigger: section,
          end: 'bottom bottom',
          onUpdate: () => {
            const { progress } = move.scrollTrigger!;
            update(
              cards.map((card, index) => {
                const x = card.offsetLeft + place(progress, index % 2);
                return index % 2 ? x + (card.offsetWidth * 2) / 3 > 0 : x + card.offsetWidth / 3 < innerWidth;
              }),
            );
          },
          onLeaveBack: () => update([]),
        });

        // Keyboard: bring the focused card on screen.
        const show = contextSafe!((event: FocusEvent) => {
          const link = event.target as HTMLElement;
          const index = cards.findIndex((card) => card.contains(link));
          if (index < 0 || !link.matches(':focus-visible')) return;
          const middle = (innerWidth - cards[index].offsetWidth) / 2 - cards[index].offsetLeft;
          const progress = index % 2 ? 1 + middle / length(1) : -middle / length(0);
          const { start, end } = move.scrollTrigger!;
          scrollToY(start + gsap.utils.clamp(0, 1, progress) * (end - start));
        });
        section.addEventListener('focusin', show);
        return () => section.removeEventListener('focusin', show);
      });

      media.add('(prefers-reduced-motion: no-preference) and (min-width: 48rem)', () => {
        const section = root.current!;
        const row = section.querySelector<HTMLElement>('[data-row]')!;
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', section);
        const length = () => row.scrollWidth - document.documentElement.clientWidth;

        const move = gsap.to(row, {
          x: () => -length(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // A photo opens when a third of its card is on screen, and closes again on the way back.
        ScrollTrigger.create({
          trigger: section,
          start: 'top 35%',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const moved = Math.max(0, self.scroll() - move.scrollTrigger!.start);
            update(cards.map((card) => card.offsetLeft - moved + card.offsetWidth / 3 < innerWidth));
          },
          onLeaveBack: () => update([]),
        });

        // Keyboard: bring the focused card on screen.
        const show = contextSafe!((event: FocusEvent) => {
          const link = event.target as HTMLElement;
          const card = link.closest<HTMLElement>('[data-card]');
          if (!card || !link.matches(':focus-visible')) return;
          const x = gsap.utils.clamp(0, length(), card.offsetLeft - (innerWidth - card.offsetWidth) / 2);
          scrollToY(move.scrollTrigger!.start + x);
        });
        section.addEventListener('focusin', show);
        return () => section.removeEventListener('focusin', show);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      style={{ '--cards': list.length } as CSSProperties}
      className="relative bg-ink text-white [--card:82vw] motion-safe:md:h-[calc(100svh+var(--intro)+var(--cards)*var(--card)-100vw)] md:[--card:44vw] md:[--intro:76vw] lg:[--card:29vw] lg:[--intro:62vw]"
    >
      <div className="motion-safe:md:sticky motion-safe:md:top-0 motion-safe:md:h-svh motion-safe:md:overflow-clip">
        <div data-row className="motion-safe:md:relative motion-safe:md:flex motion-safe:md:h-full motion-safe:md:w-max motion-safe:md:will-change-transform">
          <div className="flex shrink-0 flex-col justify-between gap-6 px-5 pt-24 pb-6 motion-safe:md:w-(--intro) md:gap-10 md:px-12 md:pt-32 md:pb-24">
            <RevealHeadline size="title" lines={services.title} />
            <p className="max-w-[44ch] text-lead text-white/80 lg:ml-[24%]">{services.lead}</p>
          </div>
          <ul data-list className="motion-reduce:grid motion-reduce:sm:grid-cols-2 motion-reduce:lg:grid-cols-4 motion-safe:max-md:sticky motion-safe:max-md:top-0 motion-safe:max-md:grid motion-safe:max-md:h-svh motion-safe:max-md:auto-cols-max motion-safe:max-md:grid-flow-col motion-safe:max-md:grid-rows-2 motion-safe:max-md:overflow-clip motion-safe:max-md:pt-20 motion-safe:max-md:pb-14 motion-safe:md:contents">
            {list.map((service, index) => (
              <ServiceCard key={service.name} service={service} open={open[index] ?? false} />
            ))}
          </ul>
          {/* Phones: the way that is scrolled while the two rows pass. */}
          <div aria-hidden className="h-[230vw] motion-reduce:hidden md:hidden" />
        </div>
      </div>
    </section>
  );
}
