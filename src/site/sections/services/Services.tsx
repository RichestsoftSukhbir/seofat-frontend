'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef, useState } from 'react';
import { services } from '@/site/content/services';
import { scrollToY } from '@/site/layout/SmoothScroll';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { ServiceCard } from './ServiceCard';

gsap.registerPlugin(ScrollTrigger);

const { list } = services;

/**
 * Held on screen while the row moves sideways, one pixel per pixel scrolled: the section is exactly as tall as the row is long.
 * With reduced motion it is a normal grid.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);
  /** How many photos are open, counted from the left. */
  const [open, setOpen] = useState(0);

  useSectionMotion(
    (_, contextSafe) => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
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
            setOpen(cards.filter((card) => card.offsetLeft - moved + card.offsetWidth / 3 < innerWidth).length);
          },
          onLeaveBack: () => setOpen(0),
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
      className="relative bg-ink text-white [--card:78vw] [--intro:92vw] motion-safe:h-[calc(100svh+var(--intro)+var(--cards)*var(--card)-100vw)] md:[--card:44vw] md:[--intro:76vw] lg:[--card:29vw] lg:[--intro:62vw]"
    >
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:overflow-clip">
        <div data-row className="motion-safe:relative motion-safe:flex motion-safe:h-full motion-safe:w-max motion-safe:will-change-transform">
          <div className="flex shrink-0 flex-col justify-between gap-10 px-5 pt-32 pb-24 motion-safe:w-(--intro) md:px-12">
            <RevealHeadline size="title" lines={services.title} />
            <p className="max-w-[44ch] text-lead text-white/80 lg:ml-[24%]">{services.lead}</p>
          </div>
          <ul className="motion-reduce:grid motion-reduce:sm:grid-cols-2 motion-reduce:lg:grid-cols-4 motion-safe:contents">
            {list.map((service, index) => (
              <ServiceCard key={service.name} service={service} open={index < open} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
