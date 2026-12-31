'use client';

import { gsap } from 'gsap';
import { RoughEase } from 'gsap/EasePack';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { Point } from '@/site/ui/Point';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger, RoughEase);

/** Capsules in the air around a jar: place in %, size, turn, and how near they are (px towards you). The bigger the package, the more there are. */
const capsules = [
  { x: 14, y: 46, size: 1, turn: 38, near: 90, float: 3.4 },
  { x: 82, y: 30, size: 0.75, turn: -52, near: 50, float: 2.9 },
  { x: 78, y: 58, size: 1.35, turn: 20, near: 130, float: 3.9 },
  { x: 20, y: 20, size: 0.6, turn: -24, near: 30, float: 3.1 },
  { x: 8, y: 68, size: 1.6, turn: -65, near: 160, float: 4.2 },
  { x: 90, y: 12, size: 0.9, turn: 70, near: 80, float: 3.6 },
  { x: 32, y: 8, size: 0.5, turn: 48, near: 20, float: 2.7 },
];
const amounts = [1, 4, 7];

/** Places of the things above a plan: one big, then three, then a whole flock. Middle in %, width in %, turn. */
const flocks = [
  [[50, 46, 44, -8]],
  [[27, 56, 33, -16], [73, 60, 31, 14], [51, 30, 36, 4]],
  [[18, 24, 20, 18], [80, 20, 22, -20], [50, 18, 24, 6], [22, 58, 30, -14], [79, 56, 28, 16], [51, 50, 34, -4]],
];

/** Three packages. Each photo fades into its card; the cards come up one after the other, the biggest one last. */
export function Plans({ title, text, plans, capsules: fly, object }: Of<'plans'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-plan]', root.current).forEach((plan, index) => {
          // The lamp over the jar flickers and goes on, then the capsules come up.
          const lamp = gsap
            .timeline({ delay: index * 0.18, scrollTrigger: { trigger: plan, start: 'top 72%' } })
            .fromTo(plan.querySelector('[data-jar]'), { opacity: 0.12 }, { opacity: 1, duration: 0.9, ease: 'rough({ strength: 2, points: 9, clamp: true })' });
          if (object) lamp.from(plan.querySelectorAll('[data-thing]'), { y: 260, scale: 0.2, autoAlpha: 0, rotationY: -260, rotationX: 60, duration: 1.5, stagger: 0.09, ease: 'back.out(1.2)' }, 0.15);
          if (fly) lamp.from(plan.querySelectorAll('[data-capsule]'), { yPercent: 260, scale: 0, rotation: '+=220', duration: 1.3, stagger: 0.07, ease: 'back.out(1.5)' }, 0.35);
        });
      });
      gsap.matchMedia().add('(hover: hover) and (min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
        const plans = gsap.utils.toArray<HTMLElement>('[data-tilt]', root.current);
        const ends = plans.map((plan) => {
          const [x, y] = ['rotationY', 'rotationX'].map((way) => gsap.quickTo(plan, way, { duration: 0.7, ease: 'power3.out' }));
          const move = (event: PointerEvent) => {
            const box = plan.parentElement!.getBoundingClientRect();
            x(((event.clientX - box.left) / box.width - 0.5) * 9);
            y(((event.clientY - box.top) / box.height - 0.5) * -6);
          };
          const leave = () => (x(0), y(0));
          plan.parentElement!.addEventListener('pointermove', move);
          plan.parentElement!.addEventListener('pointerleave', leave);
          return () => {
            plan.parentElement!.removeEventListener('pointermove', move);
            plan.parentElement!.removeEventListener('pointerleave', leave);
          };
        });
        return () => ends.forEach((end) => end());
      });
      gsap.matchMedia().add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-plan]', { y: (index) => 120 + index * 110, ease: 'none', scrollTrigger: { trigger: '[data-plans]', start: 'top 100%', end: 'top 34%', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-[linear-gradient(#151923,var(--color-ink)_30%)] px-3 pt-16 pb-16 text-white md:px-12 lg:pt-24 lg:pb-24">
      <div className="px-2 md:px-0">
        <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.4rem,10.6vw,4rem)] lg:text-[clamp(3rem,5.4vw,7rem)]" />
        {text && (
          <p className="mt-4 max-w-[84ch] text-lead text-white/80">
            <Rich text={text} />
          </p>
        )}
      </div>
      <ul data-plans className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <li key={plan.name} data-plan className="[perspective:75rem]">
            <div data-tilt className="relative isolate flex h-full flex-col rounded-3xl bg-[#0b1019] ring-1 ring-white/14 [transform-style:preserve-3d]">
            <div data-jar aria-hidden className="absolute inset-x-0 top-0 h-[24rem] overflow-hidden rounded-t-3xl [mask-image:linear-gradient(#000_52%,transparent)] lg:h-[30vw]">
              {object ? <div className="size-full bg-[radial-gradient(70%_60%_at_50%_30%,#3b4458,#0b1019)]" /> : <img src={plan.image} alt="" loading="lazy" decoding="async" className="size-full object-cover object-[50%_42%]" />}
            </div>
            {object && (
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[15rem] [transform-style:preserve-3d] lg:h-[20vw]">
                {flocks[index].map(([x, y, width, turn], place) => (
                  <span key={x + y} className="absolute -translate-1/2" style={{ left: `${x}%`, top: `${y}%`, width: `${width}%`, perspective: '50rem' }}>
                    <span data-thing className="block">
                      <img src={object} alt="" loading="lazy" decoding="async" className="w-full drop-shadow-[0_1rem_1rem_rgb(0_0_0/0.45)] motion-reduce:animate-none!" style={{ rotate: `${turn}deg`, animation: `hover-in-air ${2.8 + (place % 3) * 0.6}s ease-in-out infinite alternate` }} />
                    </span>
                  </span>
                ))}
              </div>
            )}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[17rem] [transform-style:preserve-3d] lg:h-[22vw]">
              {capsules.slice(0, fly ? (amounts[index] ?? 7) : 0).map(({ x, y, size, turn, near, float }) => (
                <span key={x} data-capsule className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: `${size * 1.15}rem`, transform: `translateZ(${near}px) rotate(${turn}deg)`, filter: size > 1.3 ? 'blur(1.5px)' : undefined }}>
                  <span className="block aspect-[1/2.5] rounded-full bg-[linear-gradient(90deg,#3f6a06,#a8ea2f_28%,#f1ffc9_40%,#b8fb3c_52%,#4d7d0a)] shadow-[inset_0_-0.1rem_0.3rem_rgb(20_40_0/0.6)] motion-reduce:animate-none!" style={{ animation: `hover-in-air ${float}s ease-in-out infinite alternate` }}>
                    <span className="absolute inset-x-0 top-1/2 h-px bg-black/45" />
                  </span>
                </span>
              ))}
            </div>
            <div className="relative mt-[14.5rem] flex flex-1 flex-col p-5 lg:mt-[19vw] lg:p-7">
              <h3 className="font-display text-[clamp(2.75rem,12vw,3.75rem)] leading-none uppercase text-shadow-[0_2px_24px_#0b1019] lg:text-[4.4vw]">{plan.name}</h3>
              {plan.for && <p className="mt-2 text-lead font-semibold text-lime">{plan.for}</p>}
              {plan.label && <p className="mt-3 font-semibold text-white/75">{plan.label}</p>}
              <ul className="mt-4 mb-7">
                {plan.points.map((point) => (
                  <li key={point} className="border-t border-white/15 py-2.5 text-[1.0625rem] leading-snug text-white/85 [&_strong]:text-white">
                    <Point text={point} />
                  </li>
                ))}
              </ul>
              <Button href={plan.action.href} tone="lime" className="mt-auto max-w-full self-start text-center whitespace-normal! py-3">
                {plan.action.label}
              </Button>
            </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
