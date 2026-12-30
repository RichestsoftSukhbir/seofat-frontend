'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import type { CleanOf } from '../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The way of every flying thing: `from` and `to` in % of the screen (its middle), size in % of the width, turns, and how far away it is (0 far, 1 near).
 * The first three are in the picture from the start. Together they end as a big arc over the empty wall.
 */
const flight = [
  { from: [47, 88], to: [40, 17], size: 6.5, turn: [-20, 340, 24], near: 0.5 },
  { from: [58, 93], to: [51, 26], size: 5, turn: [30, -300, -18], near: 0.3 },
  { from: [39, 97], to: [27, 14], size: 7.5, turn: [15, 380, -12], near: 0.6 },
  { from: [30, 118], to: [14, 24], size: 8, turn: [-35, -350, 30], near: 0.65 },
  { from: [44, 122], to: [7, 48], size: 9, turn: [25, 330, -26], near: 0.75 },
  { from: [22, 125], to: [20, 45], size: 6, turn: [40, -390, 16], near: 0.4 },
  { from: [52, 128], to: [34, 38], size: 4.5, turn: [-25, 420, 40], near: 0.2 },
  { from: [35, 135], to: [13, 74], size: 11, turn: [20, -340, -20], near: 0.9 },
  { from: [60, 130], to: [29, 66], size: 7, turn: [-30, 300, 14], near: 0.55 },
  { from: [70, 135], to: [44, 58], size: 5.5, turn: [35, -320, -34], near: 0.35 },
  { from: [48, 145], to: [38, 87], size: 12, turn: [-15, 360, 18], near: 1 },
  { from: [92, 140], to: [95, 80], size: 10, turn: [20, -330, 28], near: 0.85 },
] as const;

/** The first screen: one photo, one headline, one button. While scrolling, cut-out things (`fly`) rise in front of the photo and turn in space. */
export function Hero({ before, title, more, image, color, fly, action, middle = 0.8 }: CleanOf<'hero'>) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 };
        if (!fly) {
          gsap.to('[data-words]', { yPercent: -18, ease: 'none', scrollTrigger: { ...scrollTrigger, end: 'bottom top' } });
          return;
        }
        gsap.to('[data-words]', { autoAlpha: 0, y: -80, ease: 'power1.in', scrollTrigger: { ...scrollTrigger, end: '+=50%' } });
        const all = gsap.timeline({ scrollTrigger });
        gsap.utils.toArray<HTMLElement>('[data-fly]', root.current).forEach((piece, index) => {
          const { from, to } = flight[index];
          // Birds glide, things turn over.
          const turn = fly.includes('bird') ? [12, (index % 3) * 14 - 14, flight[index].turn[2] / 3] : flight[index].turn;
          const start = index < 3 ? 0 : 0.03 * index;
          const way = { duration: 1 - start };
          // Up and sideways have their own speed, so every piece flies a curve.
          all.fromTo(piece, { y: 0 }, { y: () => ((to[1] - from[1]) / 100) * innerHeight, ease: 'power2.out', ...way }, start);
          all.fromTo(piece, { x: 0 }, { x: () => ((to[0] - from[0]) / 100) * innerWidth, ease: 'power1.inOut', ...way }, start);
          all.fromTo(piece.firstElementChild, { rotationX: turn[0] * 2, rotationY: 0, rotationZ: turn[2] * -2 }, { rotationX: turn[0], rotationY: turn[1], rotationZ: turn[2], ease: 'power1.out', ...way }, start);
        });
      });
    },
    { scope: root },
  );

  const small = image.replace('.avif', '-small.avif');
  return (
    <section ref={root} className={`text-white ${fly ? 'motion-safe:h-[230svh]' : ''}`} style={{ background: color }}>
      <div className="relative isolate h-svh min-h-[34rem] overflow-hidden motion-safe:sticky motion-safe:top-0">
        {/* On phones the photo stands under the headline and flows into the color above it. */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[min(62%,calc(100svh-23rem))] max-lg:[mask-image:linear-gradient(transparent,#000_26%)] lg:h-full">
          <picture>
            <source media="(max-width: 767px)" srcSet={small} />
            <img src={image} alt="" fetchPriority="high" className="size-full object-cover" style={{ objectPosition: `${middle * 100}% 0%` }} />
          </picture>
        </div>
        {fly && (
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 motion-reduce:hidden">
            {flight.map(({ from, size, near }, index) => (
              <span key={index} data-fly className="absolute block w-(--size) max-lg:w-[calc(var(--size)*2.1)]" style={{ left: `${from[0] - size / 2}%`, top: `${from[1]}%`, '--size': `${size}vw`, zIndex: Math.round(near * 10), perspective: '60rem' } as React.CSSProperties}>
                <span className="block" style={{ transform: `rotate(${flight[index].turn[2] * -2}deg)` }}>
                  <img src={fly} alt="" fetchPriority="low" decoding="async" className="w-full" style={{ animation: `hover-in-air ${2.8 + (index % 4) * 0.5}s ease-in-out infinite alternate`, filter: `brightness(${0.62 + near * 0.4})${near > 0.95 ? ' blur(3px)' : ''} drop-shadow(0 1.2vw 1.4vw rgb(0 0 0 / 0.3))` }} />
                </span>
              </span>
            ))}
          </div>
        )}
        <div data-words className="flex h-full flex-col items-start px-5 pt-24 md:px-12 lg:justify-center lg:pt-20">
          <h1 className="rise font-display uppercase">
            {before?.map((line) => (
              <span key={line} className="mb-1 block text-[clamp(1.5rem,7vw,3.5rem)] leading-[1.08] lg:text-[min(3.5vw,7.4svh)] lg:whitespace-nowrap">
                {line}{' '}
              </span>
            ))}
            {title.map((line) => (
              <span key={line} className="block text-[clamp(2.9rem,14.2vw,7rem)] leading-[1.02] text-lime lg:text-[min(7.6vw,16svh)] lg:whitespace-nowrap">
                {line}{' '}
              </span>
            ))}
            {more.map((line) => (
              <span key={line} className="mt-1 block text-[clamp(1.5rem,7vw,3.5rem)] leading-[1.08] lg:text-[min(3.5vw,7.4svh)] lg:whitespace-nowrap">
                {line}{' '}
              </span>
            ))}
          </h1>
          <Button href={action.href} className="mt-5 max-w-full max-md:!px-4 max-md:!text-[clamp(0.75rem,3.4vw,1rem)] lg:mt-8">
            {action.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
