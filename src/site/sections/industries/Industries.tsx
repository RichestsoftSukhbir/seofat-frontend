'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { industries } from '@/site/content/industries';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Cube, TURNS } from './Cube';
import { IndustryCard } from './IndustryCard';

gsap.registerPlugin(ScrollTrigger);

/** Height of one industry in % of the screen: [phone, desktop]. Same numbers as --step below. */
const STEPS = [140, 110];

/**
 * Only the cube is held on screen. The headline and the cards scroll past it like normal content,
 * and the cube turns to a new side between two cards. With reduced motion there is no cube, and the photos are in the cards.
 */
export function Industries() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ move: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 64rem)' }, ({ conditions }) => {
        const { move, wide } = conditions as { move: boolean; wide: boolean };
        if (!move) return;
        const step = STEPS[wide ? 1 : 0];
        const [turnX, turnY] = ['[data-turn-x]', '[data-turn-y]'].map((name) => root.current!.querySelector(name)!);
        // One unit of time is 1% of the screen height scrolled.
        const timeline = gsap.timeline({
          defaults: { ease: 'sine.inOut' },
          scrollTrigger: { trigger: root.current!.querySelector('[data-track]'), start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
        });

        // The cube tumbles in from below, right behind the headline.
        timeline.fromTo('[data-cube]', { y: () => innerHeight, scale: 0.75 }, { y: 0, scale: 1, duration: 85, ease: 'none' }, 0);
        timeline.fromTo(turnX, { rotationX: 120 }, { rotationX: TURNS[0].x, duration: 90, ease: 'power1.out' }, 0);
        timeline.fromTo(turnY, { rotationY: 100 }, { rotationY: TURNS[0].y, duration: 90, ease: 'power1.out' }, 0);

        TURNS.slice(1).forEach(({ x, y }, index) => {
          const between = 50 + step * (index + 1);
          timeline.to(turnX, { rotationX: x, duration: 70 }, between - 35);
          timeline.to(turnY, { rotationY: y, duration: 70 }, between - 35);
        });
        timeline.set({}, {}, step * TURNS.length);

        // The search bars drift at their own speeds and are typed when they come up.
        gsap.utils.toArray<HTMLElement>('[data-search]', root.current).forEach((bar, index) => {
          const row = index % 3;
          const drift = [70, 200, 120][row];
          const industry = bar.closest('li[data-industry]');
          gsap.fromTo(bar, { y: drift }, { y: -drift, ease: 'none', scrollTrigger: { trigger: industry, start: 'top bottom', end: 'bottom top', scrub: true } });
          // Measured from the card, not from the drifting bar, so all three are typed before the card is centred on any screen.
          ScrollTrigger.create({ trigger: industry, start: `top ${50 - 18 * row}%`, onEnter: () => bar.setAttribute('data-seen', '') });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-x-clip bg-ink text-white [--cube:min(74vw,42svh)] [--step:140svh] lg:[--cube:min(38vw,70svh)] lg:[--step:110svh]">
      <div data-track className="relative">
        <div className="sticky top-0 h-svh overflow-clip motion-reduce:hidden">
          <div className="absolute inset-x-0 top-[13svh] flex justify-center lg:top-[calc(50%-var(--cube)/2+1.5rem)]">
            <div data-cube className="translate-y-[100svh]">
              <Cube images={industries.cube.map(({ image }) => image)} />
            </div>
          </div>
        </div>

        {/* Lies over the cube, and lets the mouse through to it. */}
        <div className="pointer-events-none relative motion-safe:-mt-[100svh]">
          <div className="flex flex-col items-center justify-center px-5 text-center motion-reduce:py-24 motion-safe:h-svh">
            <RevealHeadline size="mega" lines={industries.title} />
            <p className="mt-6 max-w-[58ch] text-lead text-white/80">{industries.lead}</p>
          </div>
          <ul className="motion-reduce:grid motion-reduce:gap-5 motion-reduce:lg:grid-cols-3">
            {industries.cube.map((industry, index) => (
              <IndustryCard key={industry.href} industry={industry} side={index % 2 ? 'right' : 'left'} />
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pt-16 pb-28 md:px-12 md:pb-40">
        <h3 className="text-subhead font-medium">{industries.moreTitle}</h3>
        <p className="mt-2 max-w-[58ch] text-body text-white/70">{industries.moreText}</p>
        <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
          {industries.more.map(([name, href]) => (
            <li key={href}>
              <a href={href} className="font-display text-heading uppercase transition-colors duration-300 hover:text-lime">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
