'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { CardBack } from '../parts/CardBack';
import { Chip } from '../parts/Chip';
import { PlayingCard } from '../parts/PlayingCard';
import { Suit } from '../parts/Suit';
import { suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** "Title: text" gets a bold title. */
function Point({ text }: { text: string }) {
  const [, label, rest] = text.match(/^([^:.[\]]{3,60}:) (.+)$/s) ?? [];
  return label ? (
    <>
      <strong className="font-bold">{label}</strong> <Rich text={rest} />
    </>
  ) : (
    <Rich text={text} />
  );
}

/** The card beside the texts. It turns around once, and its new number is there when the front comes back. */
function NumberCard({ active }: { active: number }) {
  const card = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(active);

  useEffect(() => {
    if (active === shown) return;
    const turn = gsap
      .timeline()
      .to(card.current, { rotationY: 180, duration: 0.32, ease: 'power2.in' })
      .add(() => setShown(active));
    return () => void turn.kill();
  }, [active, shown]);
  useEffect(() => {
    const turn = gsap.to(card.current, { rotationY: 0, duration: 0.45, ease: 'power2.out' });
    return () => void turn.kill();
  }, [shown]);

  return (
    <div aria-hidden className="aspect-5/7 w-[min(20vw,38svh)] [perspective:70rem]">
      <div ref={card} className="relative size-full [transform-style:preserve-3d]">
        <div className="absolute inset-0 backface-hidden">
          <PlayingCard letter={String(shown + 1)} suit={suitNames[shown % 4]} />
        </div>
        <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)]">
          <CardBack />
        </div>
      </div>
    </div>
  );
}

/** For long content that people read: every chapter with its paragraphs and lists. Beside it a card turns to the number of the chapter, or a chip rolls down a line. */
export function Chapters({ look, title, texts = [], items }: Of<'chapters'>) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const dark = look === 'card';

  useSectionMotion(
    () => {
      const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter]', root.current);
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        chapters.forEach((chapter, index) => {
          ScrollTrigger.create({ trigger: chapter, start: 'top 50%', end: 'bottom 50%', onToggle: ({ isActive }) => isActive && setActive(index) });
          gsap.from(chapter.querySelectorAll('[data-point]'), { x: 46, autoAlpha: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: chapter.querySelector('ul') ?? chapter, start: 'top 86%' } });
        });
        const chip = root.current!.querySelector<HTMLElement>('[data-chip]');
        if (!chip) return;
        const rail = chip.parentElement!;
        const way = () => rail.offsetHeight - chip.offsetHeight;
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: rail, start: 'top 50%', end: 'bottom 50%', scrub: 0.3, invalidateOnRefresh: true } })
          .to(chip, { y: way, rotation: () => (way() * 360) / (Math.PI * chip.offsetWidth) }, 0)
          .fromTo(rail.querySelector('[data-trace]'), { scaleY: 0 }, { scaleY: 1 }, 0);
      });
    },
    { scope: root },
  );

  const line = dark ? 'border-white/20' : 'border-ink/15';
  return (
    <section ref={root} className={`overflow-x-clip px-5 py-20 md:px-12 lg:py-28 ${dark ? 'bg-ink text-white' : 'bg-cream text-ink'}`}>
      <RevealHeadline size="title" accent={dark ? 'text-lime' : 'text-suit'} lines={[title]} className="lg:max-w-[22ch]" />
      {texts.map((text) => (
        <p key={text} className="mt-5 max-w-[75ch]">
          <Rich text={text} />
        </p>
      ))}
      <div className={`relative mt-10 lg:mt-14 lg:grid ${dark ? 'lg:grid-cols-[26vw_1fr] lg:gap-[4vw]' : 'pl-14 lg:grid-cols-1 lg:pl-[11vw]'}`}>
        {dark ? (
          <div className="max-lg:hidden motion-reduce:invisible">
            <div className="sticky top-[calc(50svh-min(14vw,26svh))]">
              <NumberCard active={active} />
            </div>
          </div>
        ) : (
          <div aria-hidden className="absolute inset-y-0 left-0 w-10 lg:left-[2vw] lg:w-[5vw]">
            <i className="absolute inset-y-0 left-1/2 w-0.5 bg-ink/20" />
            <i data-trace className="absolute inset-y-0 left-1/2 w-0.5 origin-top bg-suit motion-reduce:hidden" />
            <div data-chip className="relative drop-shadow-[0_0.4rem_0.6rem_rgb(0_0_0/0.35)]">
              <Chip className="w-full" />
            </div>
          </div>
        )}
        <ol>
          {items.map((item, index) => (
            <li key={item.title} data-chapter className={`border-t-2 py-8 lg:py-[3.2vw] ${line}`}>
              <h3 className="flex items-start gap-4 font-display text-[clamp(1.8rem,7.4vw,3rem)] leading-[1.12] uppercase lg:max-w-[24ch] lg:text-[min(3.6vw,5rem)]">
                {dark && (
                  <span aria-hidden className="shrink-0 rounded-lg bg-cream px-2.5 text-ink lg:hidden">
                    {index + 1}
                  </span>
                )}
                {item.title}
              </h3>
              <div className="mt-4 grid max-w-[78ch] gap-4 lg:mt-6 lg:text-[clamp(1.1rem,1.35vw,1.45rem)] lg:leading-normal">
                {item.blocks.map((block, place) =>
                  typeof block === 'string' ? (
                    <p key={place}>
                      <Point text={block} />
                    </p>
                  ) : (
                    <ul key={place} className={`my-1 grid gap-x-8 gap-y-3 ${block.length > 3 ? 'md:grid-cols-2' : ''}`}>
                      {block.map((point, count) => (
                        <li key={point} data-point className={`flex gap-3 border-t pt-3 ${line}`}>
                          <Suit name={suitNames[count % 4]} className={`mt-1 size-5 shrink-0 ${count % 2 ? (dark ? 'text-[#ff4a64]' : 'text-suit') : ''}`} />
                          <span>
                            <Point text={point} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
