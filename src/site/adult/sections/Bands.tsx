'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Leaning up to the right, a band has room for its name on the right; leaning down, on the left. */
const looks = [
  { color: 'bg-rose text-ink', tilt: -1.1, at: '48%' },
  { color: 'bg-lime text-ink', tilt: 0.7, at: '8%' },
  { color: 'bg-blush text-ink', tilt: -0.6, at: '40%' },
  { color: 'bg-[#7d1040] text-white', tilt: 0.9, at: '14%' },
  { color: 'bg-white text-ink', tilt: -0.8, at: '52%' },
  { color: 'bg-rose text-ink', tilt: 0.6, at: '5%' },
  { color: 'bg-lime text-ink', tilt: -0.7, at: '30%' },
  { color: 'bg-blush text-ink', tilt: 2, at: '10%' },
];

/** Paper wristbands from a club, one for each name. They are pulled in from both sides and lie over each other. */
export function Bands({ title, text, names, action }: Of<'bands'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-band]', root.current).forEach((band, index) => {
          gsap.from(band, { xPercent: index % 2 ? 108 : -108, ease: 'power2.out', scrollTrigger: { trigger: band.parentElement, start: 'top 100%', end: 'top 58%', scrub: 0.5 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-plum pt-16 pb-16 text-white lg:pt-24 lg:pb-24 short:pt-20">
      <div className="px-5 text-center md:px-12">
        <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance lg:text-[clamp(3rem,5.4vw,6.5rem)]" />
        <p className="mx-auto mt-4 max-w-[70ch] text-lead text-white/80">{text}</p>
      </div>
      <ul className="mt-10 lg:mt-12">
        {names.map((name, index) => {
          const { color, tilt, at } = looks[index % looks.length];
          return (
            <li key={name} className="mt-1.5" style={{ rotate: `${tilt}deg` }}>
              <h3
                data-band
                style={{ '--at': at } as React.CSSProperties}
                className={`relative -mx-6 flex min-h-13 items-center py-2 pr-4 pl-10 shadow-[0_0.5rem_1.2rem_rgb(0_0_0/0.4)] lg:min-h-17 lg:pl-(--at) short:min-h-14 ${color}`}
              >
                {/* Holes of the strap, and the glued end */}
                <span aria-hidden className="absolute inset-y-0 right-8 w-24 bg-[radial-gradient(circle,var(--color-plum)_0.24rem,transparent_0.26rem)] bg-size-[1.5rem_100%] max-sm:hidden lg:w-60" />
                <span className="font-display text-[clamp(1.4rem,6.3vw,2.4rem)] leading-none uppercase lg:text-[min(3.1vw,3.6rem)]">{name}</span>
              </h3>
            </li>
          );
        })}
      </ul>
      <div className="mt-11 text-center lg:mt-14">
        <Button href={action.href}>{action.label}</Button>
      </div>
    </section>
  );
}
