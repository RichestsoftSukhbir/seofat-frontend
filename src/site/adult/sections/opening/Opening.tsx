'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type RefObject, useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { Headline } from '@/site/ui/Headline';
import { Rich } from '@/site/ui/Rich';
import { LivingPhoto } from '../../parts/LivingPhoto';
import { Point } from '../../parts/Point';
import type { Of } from '../../types';
import { Apps } from './Apps';
import { Finder } from './Finder';
import { Layers } from './Layers';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const left = 'bg-[linear-gradient(90deg,rgb(14_7_17/0.88),rgb(14_7_17/0.35)_55%,transparent_75%)] max-lg:bg-[linear-gradient(transparent_25%,rgb(14_7_17/0.9)_68%)]';
const middle = 'bg-[radial-gradient(70%_70%_at_50%_55%,rgb(14_7_17/0.72),rgb(14_7_17/0.3))] max-lg:bg-[linear-gradient(rgb(14_7_17/0.2)_30%,rgb(14_7_17/0.88)_72%)]';

/** Where the words stand (`narrow`: on the left half only), and what lies between them and the picture. */
const looks = {
  rain: { shade: left, words: '' },
  harbour: { shade: 'bg-[linear-gradient(rgb(14_7_17/0.75),transparent_55%)] max-lg:bg-[linear-gradient(transparent_25%,rgb(14_7_17/0.9)_68%)]', words: 'lg:justify-start lg:pt-32 lg:max-w-none short:pt-24' },
  mosaic: { shade: left, words: '' },
  torch: { shade: 'bg-[linear-gradient(90deg,rgb(14_7_17/0.9),rgb(14_7_17/0.6)_45%,transparent_78%)] max-lg:bg-[linear-gradient(transparent_35%,rgb(14_7_17/0.85)_70%)]', words: 'lg:justify-center lg:pt-16', narrow: true },
  focus: { shade: left, words: 'lg:pb-28 short:pb-22' },
  stage: { shade: middle, words: 'items-center text-center lg:mx-auto lg:justify-center lg:pt-16' },
  sand: { shade: left, words: 'lg:pb-20' },
  smoke: { shade: left, words: 'lg:justify-center lg:pt-16' },
  glitter: { shade: 'bg-[linear-gradient(90deg,rgb(14_7_17/0.8),rgb(14_7_17/0.35)_50%,transparent_72%)] max-lg:bg-[linear-gradient(transparent_30%,rgb(14_7_17/0.88)_68%)]', words: '' },
  layers: { shade: '', words: 'lg:justify-center lg:pt-16', narrow: true },
  apps: { shade: middle, words: 'items-center text-center lg:mx-auto lg:justify-center lg:pt-16' },
};

type Props = Of<'opening'>;

function Scene({ scene, image, middle: focus, at }: Pick<Props, 'scene' | 'image' | 'middle'> & { at: RefObject<number> }) {
  if (scene === 'apps') return <Apps at={at} />;
  if (scene === 'layers') return <Layers at={at} />;
  return (
    <>
      <LivingPhoto image={image!} effect={scene} at={at} middle={focus} />
      {scene === 'focus' && <Finder />}
    </>
  );
}

/** The first screen: a picture that changes with the scroll. The headline makes room for one text after the other, then the points appear. */
export function Opening({ scene, title, texts, action, points, image, middle: focus }: Props) {
  const root = useRef<HTMLElement>(null);
  const at = useRef(0);
  const { shade, words } = looks[scene];
  const steps = texts.length + (points ? 1 : 0);
  const narrow = 'narrow' in looks[scene];
  const centered = words.includes('text-center');

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const select = gsap.utils.selector(root);
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.3, onUpdate: ({ progress }) => (at.current = Math.min(1, progress * 1.12)) },
        });
        timeline.to(select('[data-copy]'), { yPercent: -16, autoAlpha: 0, duration: 0.1, ease: 'power1.in' }, 0.04);
        const parts = select('[data-text]');
        const step = 0.84 / parts.length;
        parts.forEach((part, index) => {
          const from = 0.15 + index * step;
          const lines = part.querySelectorAll('[data-point]');
          timeline.fromTo(part, { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.07, ease: 'power2.out' }, from);
          if (lines.length) timeline.fromTo(lines, { x: -60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.06, stagger: 0.022, ease: 'power2.out' }, from + 0.02);
          if (index < parts.length - 1) timeline.to(part, { autoAlpha: 0, y: -46, duration: 0.06, ease: 'power1.in' }, from + step - 0.06);
        });
        timeline.to({}, { duration: 0.01 }, 0.99);
      });
    },
    { scope: root },
  );

  const place = `absolute inset-x-0 bottom-0 z-10 flex flex-col px-5 pb-10 md:px-12 md:pb-14 lg:inset-y-0 lg:justify-end ${words}`;
  return (
    <section ref={root} className="bg-[#0e0711] text-white motion-safe:h-(--track)" style={{ '--track': `${130 + steps * 75}svh` } as React.CSSProperties}>
      <div className="relative h-svh overflow-hidden motion-safe:sticky motion-safe:top-0">
        <Scene scene={scene} image={image} middle={focus} at={at} />
        <div aria-hidden className={`pointer-events-none absolute inset-0 ${shade}`} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#0e0711]/80 to-transparent" />
        <div data-copy className={`${place} pointer-events-none *:pointer-events-auto ${centered ? 'lg:max-w-[84vw]' : 'items-start lg:max-w-[72vw]'}`}>
          <Headline as="h1" size="hero" lines={title} accent="text-rose" className="rise max-lg:text-[clamp(2.1rem,10.4vw,5.5rem)] max-lg:text-balance lg:text-[min(5.9vw,12.5svh)]" />
          <Button href={action.href} tone="lime" className="mt-7 max-md:px-5 max-md:text-[clamp(0.8125rem,3.5vw,1rem)]">
            {action.label}
          </Button>
        </div>
        <div className={`${place} motion-reduce:hidden max-lg:top-[34svh] max-lg:pb-20 max-lg:justify-end ${centered ? 'lg:max-w-[72vw]' : narrow ? 'lg:max-w-[52vw]' : 'lg:max-w-[62vw]'}`}>
          <div className="grid items-end">
            {texts.map((text) => (
              <p key={text} data-text className="invisible col-start-1 row-start-1 text-[1.0625rem] leading-normal font-semibold text-shadow-[0_2px_24px_rgb(14_7_17/0.95)] max-md:[@media(max-height:46rem)]:text-[0.9375rem] md:text-[clamp(1.25rem,1.9vw,2.125rem)] md:leading-snug">
                <Rich text={text} />
              </p>
            ))}
            {points && (
              <ul data-text className={`invisible col-start-1 row-start-1 ${points[0].includes(': ') ? 'grid gap-4 text-lead font-semibold lg:gap-6 lg:text-[clamp(1.25rem,1.7vw,2rem)] lg:leading-snug [&_strong]:block [&_strong]:text-lime' : 'font-display text-[clamp(1.75rem,8.4vw,3rem)] leading-[1.18] uppercase lg:text-[min(4.2vw,9svh)]'}`}>
                {points.map((point, index) => (
                  <li key={point} data-point className={index % 2 && !point.includes(': ') ? 'text-lime' : ''}>
                    <Point text={point} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      {/* Without motion the texts stand below the first screen. */}
      <div className="mx-auto hidden max-w-[78ch] px-5 py-14 text-lead motion-reduce:block">
        {[...texts, ...(points ?? [])].map((text) => (
          <p key={text} className="mb-5">
            <Rich text={text} />
          </p>
        ))}
      </div>
    </section>
  );
}
