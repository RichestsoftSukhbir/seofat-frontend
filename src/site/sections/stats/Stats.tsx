'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { stats } from '@/site/content/stats';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { StatCard } from './StatCard';

gsap.registerPlugin(ScrollTrigger);

/**
 * The headline is held while the cards rise past it, each at its own speed. It blurs so the cards get the attention, and is sharp again at the end.
 * With reduced motion it is a normal grid.
 */
export function Stats() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add(
        { move: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 64rem)' },
        ({ conditions }) => {
          const { move, wide } = conditions as { move: boolean; wide: boolean };
          if (!move) return;
          const stage = root.current!.querySelector<HTMLElement>('[data-stage]')!;
          const size = wide ? 1 : 0;
          // Phones: shorter, and the cards set off while the section is still coming up.
          const held = { trigger: root.current, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true };

          gsap.utils.toArray<HTMLElement>('[data-card]', root.current).forEach((card, index) => {
            const stat = stats.list[index];
            const start = stat.start[size];
            const travel = stat.travel[size];
            const y = (percent: number) => () => (percent / 100) * stage.offsetHeight;
            gsap
              .timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { ...held, start: wide ? 'top top' : 'top 15%', scrub: stat.delay } })
              .fromTo(card, { y: y(start) }, { y: y(start - travel) }, 0)
              .fromTo(card.querySelector('[data-photo]'), { yPercent: -7 }, { yPercent: 7 }, 0)
              // First the photo, then the number, then the label.
              .fromTo(
                card.querySelectorAll('[data-late]'),
                { y: 70, opacity: 0 },
                { y: 0, opacity: 1, duration: 28 / travel, stagger: 8 / travel, ease: 'power2.out' },
                (start - 62) / travel,
              );
          });

          gsap
            .timeline({ defaults: { ease: 'none' }, scrollTrigger: { ...held, scrub: true } })
            .fromTo('[data-title]', { opacity: 1, filter: 'blur(0px)' }, { opacity: 0.35, filter: 'blur(14px)', duration: 0.14 }, 0.06)
            .to('[data-title]', { opacity: 1, filter: 'blur(0px)', duration: 0.15 }, 0.82)
            .set({}, {}, 1);
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ink text-white motion-safe:h-[240svh] motion-safe:lg:h-[340svh]">
      <div data-stage className="motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:overflow-clip">
        <div
          data-title
          className="flex flex-col items-center px-5 pt-[17svh] text-center motion-reduce:py-24 motion-safe:absolute motion-safe:inset-0 motion-safe:will-change-transform lg:justify-center lg:pt-0"
        >
          <RevealHeadline size="title" lines={stats.title} />
          <p className="mt-5 max-w-[46ch] text-lead text-white/80">{stats.lead}</p>
        </div>
        <ul className="motion-reduce:grid motion-reduce:grid-cols-2 motion-reduce:gap-8 motion-reduce:px-5 motion-reduce:pb-24 motion-reduce:lg:grid-cols-3 motion-reduce:lg:px-12">
          {stats.list.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </ul>
      </div>
    </section>
  );
}
