'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf } from '../types';

gsap.registerPlugin(ScrollTrigger);

const swipe = 'max-md:-mx-3 max-md:flex max-md:min-w-0 max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:px-3 max-md:[scrollbar-width:none] max-md:*:w-[86%] max-md:*:shrink-0 max-md:*:snap-center';

/** Two halves: a picture with the headline, which stays while you read, and white cards that come up one after the other. */
export function Split({ title, text, image, color, flip, high = 0, items, texts, action }: CleanOf<'split'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-picture]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 20%', scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>('[data-item]', root.current).forEach((item) => {
          gsap.from(item, { y: 90, rotationX: -32, transformPerspective: 1100, transformOrigin: '50% 0', opacity: 0, ease: 'power1.out', scrollTrigger: { trigger: item, start: 'top 100%', end: 'top 80%', scrub: 0.5 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink px-3 py-3 text-white md:px-12 lg:py-10">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-6">
        <div className={flip ? 'lg:order-last' : ''}>
          <div className="relative isolate flex aspect-[4/5] max-h-[92svh] w-full flex-col justify-end overflow-hidden rounded-3xl p-5 md:p-10 lg:sticky lg:top-6 lg:aspect-auto lg:h-[calc(100svh-3rem)] lg:max-h-none lg:p-12" style={{ background: color }}>
            <img data-picture src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-10 size-full object-cover" style={{ objectPosition: `50% ${high}%` }} />
            <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-3/5" style={{ background: `linear-gradient(transparent, color-mix(in srgb, ${color} 80%, transparent) 55%, ${color})` }} />
            <RevealHeadline size="heading" lines={[title]} className={'text-balance text-[clamp(2.1rem,9.2vw,4rem)] ' + (title.length > 45 ? 'lg:text-[min(3.1vw,6.6svh)]' : 'lg:text-[min(4.1vw,8.6svh)]')} />
            {text && (
              <p className="mt-3 max-w-[52ch] leading-normal text-white/90 lg:text-lead">
                <Rich text={text} />
              </p>
            )}
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-center rounded-3xl bg-[#f8f4f1] p-3 text-ink md:p-8 lg:min-h-[calc(100svh-3rem)] lg:p-10 xl:p-14">
          {/* Long lists are a row to swipe on phones. */}
          <ol className={`grid gap-3 ${items.length > 4 ? swipe : ''}`}>
            {items.map((item, index) => (
              <li key={item.title} data-item className="rounded-2xl bg-white p-5 lg:p-7">
                <h3 className="flex items-baseline gap-5 text-[1.3125rem] leading-tight font-bold lg:text-[clamp(1.375rem,1.65vw,2rem)]">
                  <span aria-hidden className="text-sm font-semibold tracking-widest text-ink/60 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.title}
                </h3>
                {item.text && <p className="mt-3 leading-normal text-ink/75 lg:text-body"><Rich text={item.text} /></p>}
                {item.parts?.map(([label, part], place) => (
                  <p key={label} className={`mt-3 leading-normal lg:text-body ${place ? 'text-ink' : 'text-ink/75'}`}>
                    <strong className={`mr-1.5 ${place ? 'rounded-full bg-lime px-2.5 py-0.5' : ''}`}>{label}</strong> <Rich text={part} />
                  </p>
                ))}
              </li>
            ))}
          </ol>
          {texts?.map((part) => (
            <p key={part} className="mx-2 mt-6 leading-normal text-ink/80 lg:text-body">
              <Rich text={part} />
            </p>
          ))}
          {action && (
            <Button href={action.href} tone="ink" className="mx-2 mt-7 mb-3 self-start">
              {action.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
