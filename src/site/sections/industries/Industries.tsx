'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { type IndustriesContent, industries as homeIndustries } from '@/site/content/industries';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Cube } from './Cube';
import { IndustryCard } from './IndustryCard';
import { createRoll, type Roll } from './roll';
import { stand } from './sides';

gsap.registerPlugin(ScrollTrigger);

/** Computers: height of one industry in % of the screen. Same number as --step below. */
const STEP = 90;

/**
 * Computers: only the cube is held on screen. The headline and the cards scroll past it like normal content, and the cube turns to a
 * new side between two cards. Phones and tablets: one compact block, the cards pass from left to right by themselves and the cube
 * rolls with them (roll.ts). With reduced motion there is no cube, the photos are in the cards, and phones swipe through them.
 */
export function Industries({ industries = homeIndustries }: { industries?: IndustriesContent }) {
  const root = useRef<HTMLElement>(null);
  const roll = useRef<Roll>(undefined);
  /** Which industry the cube shows. 2.5: halfway from the third to the fourth. */
  const place = useRef(0);
  const [paused, setPaused] = useState(false);
  /** Phones: which industry is in the middle. */
  const [front, setFront] = useState(0);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ move: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 64rem)' }, ({ conditions }) => {
        const { move, wide } = conditions as { move: boolean; wide: boolean };
        if (!move) return;
        if (!wide) {
          const running = createRoll(root.current!, (now) => void (place.current = now), setFront);
          roll.current = running;
          return () => {
            running.stop();
            roll.current = undefined;
            setPaused(false);
            setFront(0);
          };
        }
        const [turnX, turnY] = ['[data-turn-x]', '[data-turn-y]'].map((name) => root.current!.querySelector(name)!);
        // One unit of time is 1% of the screen height scrolled.
        const timeline = gsap.timeline({
          defaults: { ease: 'sine.inOut' },
          scrollTrigger: { trigger: root.current!.querySelector('[data-track]'), start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
        });

        // The cube tumbles in from below, right behind the headline.
        timeline.fromTo('[data-cube]', { y: () => innerHeight, scale: 0.75 }, { y: 0, scale: 1, duration: 85, ease: 'none' }, 0);
        timeline.fromTo(turnX, { rotationX: 120 }, { rotationX: 0, duration: 90, ease: 'power1.out' }, 0);
        timeline.fromTo(turnY, { rotationY: 100 }, { rotationY: 0, duration: 90, ease: 'power1.out' }, 0);

        industries.cube.slice(1).forEach((_, index) => {
          const between = 50 + STEP * (index + 1);
          const { rotationX, rotationY } = stand(index + 1);
          timeline.to(turnX, { rotationX, duration: 60 }, between - 30);
          timeline.to(turnY, { rotationY, duration: 60 }, between - 30);
          timeline.to(place, { current: index + 1, duration: 60 }, between - 30);
        });
        timeline.set({}, {}, STEP * industries.cube.length);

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
    <section ref={root} className="relative overflow-x-clip bg-ink text-white [--cube:min(42vw,22svh)] lg:[--cube:min(38vw,70svh)] lg:[--step:90svh]">
      <div data-track className="relative max-lg:flex max-lg:flex-col max-lg:pt-24">
        <div data-swipe className="touch-pan-y motion-reduce:hidden max-lg:order-2 max-lg:pt-14 max-lg:pb-[calc(var(--cube)*0.42)] lg:sticky lg:top-0 lg:h-svh lg:overflow-clip">
          <div className="flex justify-center lg:absolute lg:inset-x-0 lg:top-[calc(50%-var(--cube)/2+1.5rem)]">
            <div data-cube className="lg:translate-y-[100svh]">
              <Cube images={industries.cube.map(({ image }) => image)} place={place} />
            </div>
          </div>
        </div>

        {/* Lies over the cube, and lets the mouse through to it. */}
        <div className="max-lg:contents lg:pointer-events-none lg:relative lg:motion-safe:-mt-[100svh]">
          <div className="flex flex-col items-center justify-center px-5 text-center lg:motion-reduce:py-24 lg:motion-safe:h-svh">
            <RevealHeadline size="mega" lines={industries.title} />
            <p className="mt-6 max-w-[58ch] text-lead text-white/80">{industries.lead}</p>
          </div>
          <ul data-swipe className="max-lg:order-3 max-lg:touch-pan-y max-lg:motion-safe:grid max-lg:motion-safe:overflow-x-clip max-lg:motion-reduce:mt-10 max-lg:motion-reduce:flex max-lg:motion-reduce:touch-auto max-lg:motion-reduce:snap-x max-lg:motion-reduce:snap-mandatory max-lg:motion-reduce:overflow-x-auto lg:motion-reduce:grid lg:motion-reduce:grid-cols-3 lg:motion-reduce:gap-5">
            {industries.cube.map((industry, index) => (
              <IndustryCard key={industry.href} industry={industry} side={index % 2 ? 'right' : 'left'} />
            ))}
          </ul>
        </div>
        {/* Phones: all industries at a glance. */}
        <div className="order-4 mt-5 flex flex-wrap items-center justify-center gap-2 px-5 motion-reduce:hidden lg:hidden">
          {industries.cube.map(({ name, href }, index) => (
            <button
              key={href}
              type="button"
              aria-pressed={index === front}
              onClick={() => roll.current?.choose(index)}
              className={`min-h-11 cursor-pointer rounded-full px-4 font-semibold transition-colors duration-300 ${index === front ? 'bg-lime text-ink' : 'bg-white/10 text-white'}`}
            >
              {name.replace(' SEO', '')}
            </button>
          ))}
          <button
            type="button"
            aria-label={paused ? 'Move on' : 'Pause'}
            onClick={() => {
              roll.current?.hold(!paused);
              setPaused(!paused);
            }}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white"
          >
            <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-5">
              <path d={paused ? 'M8 5v14l11-7z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
            </svg>
          </button>
        </div>
      </div>

      <div className="px-5 pt-10 pb-20 lg:pt-16 md:px-12 md:pb-40">
        <h3 className="text-subhead font-medium">{industries.moreTitle}</h3>
        <p className="mt-2 max-w-[58ch] text-body text-white/70">{industries.moreText}</p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 md:gap-x-10 md:gap-y-3">
          {industries.more.map(([name, href]) => (
            <li key={href}>
              <a href={href} className="font-display text-[1.75rem] leading-tight uppercase transition-colors md:text-heading duration-300 hover:text-lime">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
